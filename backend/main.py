from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime
import pandas as pd

from backend.schemas import PredictionRequest
from backend.predict import predict_delay
from backend.analytics import analytics_data
from backend.history import (
    save_prediction,
    get_history,
    clear_history
)
from backend.recommendation import recommend_best_shipping


try:

    df = pd.read_csv(
        "data/DataCoSupplyChainDataset.csv",
        encoding="latin1"
    )

    df.columns = df.columns.str.strip()

except Exception as e:

    raise RuntimeError(f"Unable to load dataset: {e}")


app = FastAPI(

    title="Supply Chain Prediction API",

    version="1.0.0"

)


app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"]

)


@app.get("/")
def home():

    return {

        "message": "Supply Chain Prediction API Running"

    }



@app.post("/predict")
def predict(request: PredictionRequest):

    try:

        data = request.dict()

        
        print("      SUPPLY CHAIN PREDICTION")
        

        print(f"Shipping Mode      : {data['shipping_mode']}")
        print(f"Market             : {data['market']}")
        print(f"Customer Segment   : {data['customer_segment']}")
        print(f"Order Region       : {data['order_region']}")
        print(f"Order Quantity     : {data['quantity']}")
        print(f"Product Price      : {data['product_price']}")
        print(f"Sales Per Customer : {data['sales_per_customer']}")
        print(f"Scheduled Days     : {data['scheduled_days']}")

        result = predict_delay(data)

        print("\nPrediction Result")
       
        print(f"Delay Probability : {result['probability']:.2%}")
        print(f"Risk Level        : {result['risk']}")
        print(f"Recommendation    : {result['recommendation']}")
        
        

        history_record = {

            "Date": datetime.now().strftime("%d-%m-%Y %H:%M:%S"),

            "Shipping Mode": data["shipping_mode"],

            "Market": data["market"],

            "Region": data["order_region"],

            "Order Quantity": data["quantity"],

            "Product Price": data["product_price"],

            "Sales Per Customer": data["sales_per_customer"],

            "Scheduled Days": data["scheduled_days"],

            "Probability": round(result["probability"] * 100, 2),

            "Risk": result["risk"],

            "Recommendation": result["recommendation"]

        }

        save_prediction(history_record)

        return result

    except Exception as e:

        print("Prediction Error:", e)

        raise HTTPException(

            status_code=500,

            detail=str(e)

        )

@app.get("/options")
def get_options():

    return {

        "shipping_modes": sorted(

            df["Shipping Mode"]

            .dropna()

            .unique()

            .tolist()

        ),

        "markets": sorted(

            df["Market"]

            .dropna()

            .unique()

            .tolist()

        ),

        "segments": sorted(

            df["Customer Segment"]

            .dropna()

            .unique()

            .tolist()

        )

    }


@app.get("/regions/{market}")
def get_regions(market: str):

    filtered = df[

        df["Market"].str.strip() == market.strip()

    ]

    regions = sorted(

        filtered["Order Region"]

        .dropna()

        .unique()

        .tolist()

    )

    return {

        "market": market,

        "regions": regions

    }


@app.get("/analytics")
def analytics():

    return analytics_data()


@app.get("/history")
def history():

    return get_history()


@app.delete("/history")
def delete_history():

    clear_history()

    return {

        "message": "Prediction history cleared successfully."

    }

@app.post("/recommend")
def recommend(request: PredictionRequest):

    return recommend_best_shipping(

        request.dict()

    )