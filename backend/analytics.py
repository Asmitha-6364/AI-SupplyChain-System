import os
import pandas as pd
import json

df = pd.read_csv(
    "data/DataCoSupplyChainDataset.csv",
    encoding="latin1"
)


importance = pd.read_csv(
    os.path.join(
        "models",
        "feature_importance.csv"
    )
)

with open("models/model_metrics.json", "r") as f:
    metrics = json.load(f)

def analytics_data():

    shipping = (
        df["Shipping Mode"]
        .value_counts()
        .reset_index()
    )

    shipping.columns = [
        "name",
        "value"
    ]

    market = (
        df["Market"]
        .value_counts()
        .reset_index()
    )

    market.columns = [
        "name",
        "value"
    ]

    segment = (
        df["Customer Segment"]
        .value_counts()
        .reset_index()
    )

    segment.columns = [
        "name",
        "value"
    ]

    feature = importance.rename(
        columns={
            "Feature": "name",
            "Importance": "value"
        }
    )

    total_orders = len(df)

    total_markets = df["Market"].nunique()

    total_regions = df["Order Region"].nunique()

    total_features = len(feature)

    return {

        "total_orders": total_orders,

        "markets": total_markets,

        "regions": total_regions,

        "features": total_features,

        "shipping": shipping.to_dict("records"),

        "market": market.to_dict("records"),

        "segment": segment.to_dict("records"),

        "feature": feature.to_dict("records"),

        "metrics": metrics
    }