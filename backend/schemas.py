from pydantic import BaseModel


class PredictionRequest(BaseModel):

    shipping_mode: str

    market: str

    customer_segment: str

    order_region: str

    quantity: int

    product_price: float

    sales_per_customer: float

    scheduled_days: int


class PredictionResponse(BaseModel):

    probability: float

    risk: str

    recommendation: str