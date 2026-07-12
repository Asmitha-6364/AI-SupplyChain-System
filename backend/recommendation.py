import pandas as pd
from backend.model import model
from backend.preprocessing import preprocess


SHIPPING_MODES = [

    "Standard Class",

    "Second Class",

    "First Class",

    "Same Day"

]


def recommend_best_shipping(data):

    comparisons = []

    best_probability = 1.0

    best_mode = None

    for mode in SHIPPING_MODES:

        sample = data.copy()

        sample["shipping_mode"] = mode

        order_value = (

            sample["quantity"]

            * sample["product_price"]

        )

        price_per_item = (

            sample["sales_per_customer"]

            /

            (sample["quantity"] + 1)

        )

        high_value = (

            1 if order_value > 500 else 0

        )

        sample = preprocess(sample)

        probability = float(
        model.predict_proba(sample)[0][1]
)

        comparisons.append({

            "mode": mode,

            "probability": round(

                probability * 100,

                2

            )

        })

        if probability < best_probability:

            best_probability = probability

            best_mode = mode

    return {

        "recommended_mode": best_mode,

        "best_probability": round(

            best_probability * 100,

            2

        ),

        "comparison": comparisons

    }

def risk_level(probability):

    if probability >= 0.75:
        return "HIGH"

    elif probability >= 0.40:
        return "MEDIUM"

    return "LOW"


def recommend_shipping(probability):

    if probability >= 0.75:
        return "Same Day"

    elif probability >= 0.40:
        return "First Class"

    return "Standard Class"