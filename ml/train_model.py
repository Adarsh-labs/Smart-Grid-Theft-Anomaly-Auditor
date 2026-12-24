"""Isolation Forest on SIMULATED daily meter readings. Run: python train_model.py"""
import json
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.ensemble import IsolationForest
from sklearn.metrics import precision_score, recall_score, f1_score

DAYS = 60
METERS = [f"MTR-{n}" for n in range(1001, 1046)]
# Meters where we secretly inject a drop: meter -> day it starts
INJECTED = {"MTR-1012": 45, "MTR-1005": 40, "MTR-1023": 50, "MTR-1031": 35, "MTR-1040": 48}
# Slow theft: usage slides down to 40% over about 20 days
GRADUAL = {"MTR-1008": 25, "MTR-1027": 22, "MTR-1042": 28}
# An honest customer on holiday. It looks like theft but is not.
HOLIDAY = {"MTR-1018": range(38, 46)}


def make_data(seed=42):
    rng = np.random.default_rng(seed)
    rows = []
    for meter in METERS:
        base = rng.uniform(6, 16)          # this home's normal kWh per day
        for day in range(DAYS):
            kwh = base * (1.15 if day % 7 >= 5 else 1.0) * rng.normal(1, 0.12)
            is_theft = meter in INJECTED and day >= INJECTED[meter]
            if is_theft:
                kwh *= rng.uniform(0.2, 0.5)
            if meter in GRADUAL and day >= GRADUAL[meter]:
                kwh *= max(1 - 0.6 * (day - GRADUAL[meter]) / 20, 0.4)
                is_theft = day >= GRADUAL[meter] + 5   # count it once the fall is visible
            if day in HOLIDAY.get(meter, []):
                kwh *= 0.15
            rows.append((meter, day, max(kwh, 0), int(is_theft)))
    return pd.DataFrame(rows, columns=["meter", "day", "kwh", "label"])


def add_features(df):
    """Compare each day with the SAME meter's own earlier usage."""
    by_meter = df.groupby("meter")["kwh"]
    # Baseline: median of 28 days, ending 7 days ago, so a new drop cannot hide itself quickly.
    baseline = by_meter.transform(lambda s: s.shift(7).rolling(28, min_periods=14).median())
    df["ratio_today"] = df["kwh"] / baseline
    df["ratio_week"] = by_meter.transform(lambda s: s.rolling(7).mean()) / baseline
    # Long-term view: compare with the first 21 days, so a slow fall is still visible.
    start = df[df["day"] < 21].groupby("meter")["kwh"].median()
    df["ratio_start"] = by_meter.transform(lambda s: s.rolling(7).mean()) / df["meter"].map(start)
    return df.dropna().copy()


def train(df):
    features = df[["ratio_today", "ratio_week", "ratio_start"]]
    # contamination = share of days we expect to be unusual (our assumption)
    model = IsolationForest(n_estimators=200, contamination=0.10, random_state=42)
    df["anomaly"] = (model.fit_predict(features) == -1).astype(int)
    # Isolation Forest also flags unusually HIGH use. For theft we keep only low use.
    df["flag"] = ((df["anomaly"] == 1) & (df["ratio_today"] < 1)).astype(int)
    return df


def score(name, truth, predicted):
    result = {
        "name": name,
        "precision": round(float(precision_score(truth, predicted)), 2),
        "recall": round(float(recall_score(truth, predicted)), 2),
        "f1": round(float(f1_score(truth, predicted)), 2),
    }
    print(f"{name:18} precision={result['precision']:.2f} "
          f"recall={result['recall']:.2f} f1={result['f1']:.2f}")
    return result


if __name__ == "__main__":
    data = train(add_features(make_data()))

    print("Results on SIMULATED data (labels are used only for scoring):")
    scores = [
        score("Isolation Forest", data["label"], data["flag"]),
        score("Simple rule <0.6", data["label"], (data["ratio_today"] < 0.6).astype(int)),
        score("Long-term rule <0.7", data["label"], (data["ratio_start"] < 0.7).astype(int)),
    ]

    flagged = data.groupby("meter")["flag"].sum()
    flagged = flagged[flagged >= 3].sort_values(ascending=False)
    print("\nMeters with 3 or more flagged days:")
    print(flagged.to_string())

    # Save the results so the React app can show them.
    results = {
        "scores": scores,
        "meters": [
            {"meterId": meter, "flaggedDays": int(days), "truth":
             "Injected drop" if meter in INJECTED else
             "Gradual reduction" if meter in GRADUAL else
             "Holiday (false alarm)" if meter in HOLIDAY else "Normal (false alarm)"}
            for meter, days in flagged.items()
        ],
    }
    output = Path(__file__).parent.parent / "src" / "data" / "modelResults.json"
    output.write_text(json.dumps(results, indent=2))
    print(f"\nSaved results for the dashboard: {output}")
