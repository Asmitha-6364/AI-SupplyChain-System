import os
import pandas as pd

HISTORY_FILE = "prediction_history.csv"


def save_prediction(data):

    df = pd.DataFrame([data])

    if os.path.exists(HISTORY_FILE):

        df.to_csv(
            HISTORY_FILE,
            mode="a",
            header=False,
            index=False
        )

    else:

        df.to_csv(
            HISTORY_FILE,
            index=False
        )


def get_history():

    if not os.path.exists(HISTORY_FILE):

        return []

    df = pd.read_csv(HISTORY_FILE)

    return df.to_dict("records")


def clear_history():

    if os.path.exists(HISTORY_FILE):

        os.remove(HISTORY_FILE)