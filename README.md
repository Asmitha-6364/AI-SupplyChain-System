#  AI-Powered Supply Chain Risk Prediction & Logistics Recommendation System

## Overview

Managing deliveries efficiently is a major challenge in supply chain operations. Delayed shipments can lead to customer dissatisfaction, increased costs, and operational inefficiencies.

This project uses Machine Learning to estimate the likelihood of a late delivery before an order is shipped. Based on the predicted risk, the system also suggests an appropriate shipping method to help reduce potential delays.

An interactive Streamlit dashboard was developed to allow users to enter order details and instantly receive predictions and recommendations.


## Problem Statement

In large-scale logistics networks, delivery delays are influenced by several factors such as shipping mode, destination region, customer type, and order characteristics.

The goal of this project is to build a predictive system that can:

- Estimate late delivery risk
- Highlight important factors affecting delays
- Support logistics planning through recommendations
- Provide an easy-to-use interface for decision-making
## Dataset

This project uses the **DataCo Supply Chain Dataset**, which contains historical supply chain transactions and delivery information.

The dataset includes:

- Customer details
- Product information
- Order information
- Shipping details
- Delivery outcomes

After preprocessing and cleaning, the dataset was used to train a classification model for delay prediction.


## Feature Engineering

To improve model performance, several business-oriented features were created:

### Order Value

```python
Order_Value = Order_Item_Quantity * Product_Price
```


### Price Per Item

```python
Price_Per_Item = Sales_per_Customer / (Order_Item_Quantity + 1)
```

### High Value Order Flag

```python
High_Value_Order = 1 if Order_Value > 500 else 0
```


These features help capture purchasing behavior and shipment characteristics that may influence delivery performance.


## Machine Learning Approach

### Model Used

**CatBoost Classifier**

CatBoost was selected because:

- It handles categorical features effectively
- Requires minimal preprocessing
- Performs well on structured business datasets
- Produces interpretable feature importance scores


## Model Performance

### Delivery Risk Prediction

| Metric  | Value |
| ------- | ----- |
| ROC-AUC | 0.74  |


The model demonstrates a useful ability to distinguish between high-risk and low-risk deliveries.

## Results

The trained CatBoost model achieved a **ROC-AUC score of 0.74** on unseen test data.

The dashboard enables users to:

* Estimate delivery risk before shipment
* Classify orders into Low, Medium, and High risk categories
* Receive shipping recommendations
* Understand the factors influencing delivery performance


## Key Factors Affecting Delivery Risk

According to the trained model, the most influential features include:

- Shipping Mode
- Customer Segment
- Order Region
- Scheduled Shipping Duration
- Market

These insights can help organizations better understand the causes of delivery delays.


## Dashboard Features

The Streamlit application allows users to:

### Input

* Shipping Mode
* Market
* Customer Segment
* Order Region
* Order Quantity
* Product Price
* Sales Per Customer
* Scheduled Shipping Days

### Output

* Probability of Late Delivery
* Risk Category (Low / Medium / High)
* Recommended Shipping Method
* Visualization of Important Features



## Technology Stack

### Programming

- Python

### Data Processing

- Pandas
- NumPy

### Machine Learning

- CatBoost
- Scikit-Learn

### Visualization

- Matplotlib

### Deployment

- Streamlit

### Version Control

- Git
- GitHub


## Project Structure

```text
AI-SupplyChain-System/

├── app.py
├── README.md
├── requirements.txt
├── feature_importance.csv

├── models/
│   └── delay_model.pkl

├── data/
│   └── DataCoSupplyChainDataset.csv

└── src/
    └── recommendation.py
```

## Running the Project

### Clone the Repository

```bash
git clone <repository-url>
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Environment

```bash
venv\Scripts\activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

### Launch Dashboard

```bash
streamlit run app.py
```


## Future Improvements

Some enhancements that can be explored in future versions include:

- Real-time shipment tracking integration
- Advanced ensemble models
- Cloud deployment
- Automated logistics optimization
- SHAP-based local explanations
- Live supply chain monitoring


## Key Learnings

Through this project, I gained practical experience in:

- Data preprocessing
- Feature engineering
- Classification modeling
- Model evaluation
- Streamlit application development
- End-to-end ML project deployment

## Business Impact

This system can assist logistics teams by:

- Identifying high-risk deliveries before shipment
- Supporting data-driven shipping decisions
- Improving customer satisfaction through proactive planning
- Reducing operational disruptions caused by delayed deliveries

## Author

**Muddada Rochi Sri**

B.Tech Information Technology  
Indian Institute of Information Technology, Allahabad

GitHub: https://github.com/Rochi-2986

LinkedIn: https://www.linkedin.com/in/muddada-rochi-sri-b8237431b/