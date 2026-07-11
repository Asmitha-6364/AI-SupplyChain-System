from backend.utils import load_model

from backend.preprocessing import preprocess

from backend.recommendation import (
    recommend_shipping,
    risk_level
)


model = load_model()


def predict_delay(request):

    sample = preprocess(request)

    probability = float(

        model.predict_proba(sample)[0][1]

    )

    return {

        "probability": probability,

        "risk": risk_level(probability),

        "recommendation":
            recommend_shipping(probability)

    }