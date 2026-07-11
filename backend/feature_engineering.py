import pandas as pd


def create_features(data):

    order_value = (
        data["quantity"] *
        data["product_price"]
    )

    price_per_item = (
        data["sales_per_customer"] /
        (data["quantity"] + 1)
    )

    high_value_order = (
        1 if order_value > 500 else 0
    )

    df = pd.DataFrame({

        "Shipping Mode":[data["shipping_mode"]],

        "Market":[data["market"]],

        "Customer Segment":[data["customer_segment"]],

        "Order Region":[data["order_region"]],

        "Order Item Quantity":[data["quantity"]],

        "Product Price":[data["product_price"]],

        "Sales per customer":[
            data["sales_per_customer"]
        ],

        "Order_Value":[order_value],

        "Price_Per_Item":[price_per_item],

        "High_Value_Order":[high_value_order],

        "Days for shipment (scheduled)":[
            data["scheduled_days"]
        ]

    })

    return df