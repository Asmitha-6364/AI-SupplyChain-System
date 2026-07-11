import pandas as pd

df = pd.read_csv(
    "data/DataCoSupplyChainDataset.csv",
    encoding="latin1"
)

importance = pd.read_csv(
    "feature_importance.csv"
)


def analytics_data():

    shipping = (
        df["Shipping Mode"]
        .value_counts()
        .reset_index()
    )

    shipping.columns = ["name", "value"]

    market = (
        df["Market"]
        .value_counts()
        .reset_index()
    )

    market.columns = ["name", "value"]

    segment = (
        df["Customer Segment"]
        .value_counts()
        .reset_index()
    )

    segment.columns = ["name", "value"]

    feature = importance.rename(
        columns={
            "Feature": "name",
            "Importance": "value"
        }
    )
     
    regions = sorted(
        df["Order Region"]
        .dropna()
        .unique()
        .tolist()
    ) 

    return {

        "shipping":
        shipping.to_dict("records"),

        "market":
        market.to_dict("records"),

        "segment":
        segment.to_dict("records"),

        "feature":
        feature.to_dict("records"),

        "regions": regions

    }