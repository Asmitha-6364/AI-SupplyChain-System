import streamlit as st
import pandas as pd
import joblib

from src.recommendation import (
    recommend_shipping,
    risk_level
)

df = pd.read_csv(
    "data/DataCoSupplyChainDataset.csv",
    encoding="latin1"
)

delay_model = joblib.load(
    "models/delay_model.pkl"
)

st.set_page_config(
    page_title="Supply Chain Risk Prediction",
    layout="wide"
)
st.sidebar.title("Project Information")

st.sidebar.write("""
AI-Powered Supply Chain Risk Prediction System

Built using:
- CatBoost
- Streamlit
- Pandas
- SHAP
""")

st.title(
    "🚚 AI Supply Chain Risk Prediction System"
)
st.info("""
Model: CatBoost Classifier

Dataset: DataCo Supply Chain Dataset

Performance:
• ROC-AUC: 0.74
• Records: 180K+
• Objective: Predict Late Delivery Risk
""")

st.write(
    "Predict late delivery risk and get shipping recommendations."
)

col1, col2 = st.columns(2)

with col1:

    shipping_mode = st.selectbox(
        "Shipping Mode",
        [
            "Standard Class",
            "Second Class",
            "First Class",
            "Same Day"
        ]
    )

    market = st.selectbox(
        "Market",
        sorted(df["Market"].unique())
    )

    segment = st.selectbox(
        "Customer Segment",
        sorted(df["Customer Segment"].unique())
    )

with col2:

    region = st.selectbox(
        "Order Region",
        sorted(df["Order Region"].unique())
    )

    quantity = st.number_input(
        "Order Quantity",
        min_value=1
    )

    price = st.number_input(
        "Product Price",
        min_value=0.0
    )

    sales = st.number_input(
        "Sales Per Customer",
        min_value=0.0
    )

    scheduled_days = st.number_input(
        "Scheduled Shipping Days",
        min_value=1
    )

if st.button(
    "🚀 Predict Delivery Risk",
    use_container_width=True
):

    order_value = quantity * price

    price_per_item = sales / (quantity + 1)

    high_value_order = (
        1 if order_value > 500 else 0
    )

    sample = pd.DataFrame({
        "Shipping Mode":[shipping_mode],
        "Market":[market],
        "Customer Segment":[segment],
        "Order Region":[region],
        "Order Item Quantity":[quantity],
        "Product Price":[price],
        "Sales per customer":[sales],
        "Order_Value":[order_value],
        "Price_Per_Item":[price_per_item],
        "High_Value_Order":[high_value_order],
        "Days for shipment (scheduled)":[scheduled_days]
    })

    delay_prob = delay_model.predict_proba(
        sample
    )[0][1]

    delay_prob = float(delay_prob)

    st.progress(delay_prob)

    risk = risk_level(
        delay_prob
    )

    recommendation = recommend_shipping(
        delay_prob
    )

    col1, col2 = st.columns(2)

with col1:
    st.metric(
        "Late Delivery Probability",
        f"{delay_prob:.2%}"
    )

with col2:
    st.metric(
        "Recommended Shipping",
        recommendation
    )

    if risk == "HIGH":
       st.error(
        f"Risk Level: {risk}"
    )

    elif risk == "MEDIUM":
       st.warning(
        f"Risk Level: {risk}"
    )

    else:
      st.success(
        f"Risk Level: {risk}"
    )

    st.success(
        f"Recommended Shipping Mode: {recommendation}"
    )

importance_df = pd.read_csv(
    "feature_importance.csv"
)

st.subheader(
    "Top Risk Factors"
)
st.subheader("Business Insights")

st.write("""
Shipping Mode is the strongest factor affecting delivery risk,
followed by Customer Segment and Order Region.
""")

import matplotlib.pyplot as plt

top10 = importance_df.head(10)

fig, ax = plt.subplots(
    figsize=(10,5)
)

ax.barh(
    top10["Feature"],
    top10["Importance"]
)

ax.invert_yaxis()

st.pyplot(fig)

st.markdown("---")

st.subheader(
    "Project Overview"
)

st.write("""
This system predicts late delivery risk using
supply chain and order information.

The model was trained on the DataCo Supply Chain Dataset
using CatBoost and business-oriented feature engineering.

Key Features:
• Late delivery prediction
• Shipping recommendation engine
• Explainable AI insights
• Interactive dashboard
""")