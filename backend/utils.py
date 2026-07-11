import joblib

from backend.config import MODEL_PATH


delay_model = joblib.load(MODEL_PATH)


def load_model():

    return delay_model