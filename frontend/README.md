#  AI-Powered Supply Chain Risk Prediction & Logistics Recommendation System

## Overview

Efficient logistics management is essential for reducing delivery delays, minimizing operational costs, and improving customer satisfaction. This project presents an AI-powered web application that predicts the probability of shipment delays and recommends the most suitable shipping method using Machine Learning.

The application combines a **React frontend**, **FastAPI backend**, and a **CatBoost classification model** to deliver real-time predictions, intelligent shipping recommendations, historical prediction tracking, and interactive business analytics through a modern web interface.

---

# Problem Statement

In modern supply chain networks, delivery performance depends on multiple factors such as:

- Shipping Mode
- Customer Segment
- Market
- Destination Region
- Order Quantity
- Product Price
- Sales Information
- Scheduled Shipping Time

Organizations often struggle to identify shipments that are likely to be delayed before dispatch.

The objective of this project is to build an intelligent decision-support system capable of:

- Predicting delivery delay probability
- Classifying delivery risk levels
- Recommending the optimal shipping method
- Visualizing important business insights
- Supporting logistics planning through data-driven decisions

---

# Dataset

This project uses the **DataCo Supply Chain Dataset**, a publicly available dataset containing historical supply chain transactions and delivery information.

### Dataset Overview

| Attribute | Value |
|-----------|------:|
| Dataset | DataCo Supply Chain Dataset |
| Total Records | 180,519 |
| Markets | 5 |
| Regions | 23 |
| Shipping Modes | 4 |
| Customer Segments | 3 |
| Features Used | 11 |

### Dataset Contains

- Customer Information
- Product Details
- Order Information
- Shipping Information
- Delivery Status
- Sales Information
- Market Information

The dataset was cleaned, preprocessed, and transformed before training the machine learning model.

---

# Feature Engineering

Several business-oriented features were engineered to improve predictive performance.

### Order Value

```text
Order_Value = Order_Item_Quantity × Product_Price
```

### Price Per Item

```text
Price_Per_Item = Sales_per_Customer / (Order_Item_Quantity + 1)
```

### High Value Order

```text
High_Value_Order = 1 if Order_Value > 500 else 0
```

These engineered features help capture purchasing behavior and shipment characteristics that significantly influence delivery performance.

---

# Machine Learning Approach

## Model

**CatBoost Classifier**

CatBoost was selected because it:

- Handles categorical features efficiently
- Requires minimal preprocessing
- Performs well on structured business datasets
- Produces interpretable feature importance scores
- Generates probability estimates for risk prediction

---

# Model Performance

| Metric | Score |
|--------|------:|
| Accuracy | 69.77% |
| Precision | 82.71% |
| Recall | 56.01% |
| F1 Score | 66.79% |
| ROC-AUC | 0.7396 |

The model demonstrates good discrimination between delayed and on-time deliveries and serves as the prediction engine for the web application.

---

# Key Features

## Delivery Risk Prediction

- Predicts shipment delay probability
- Classifies risk into:
  - Low
  - Medium
  - High

---

## AI Shipping Recommendation

The recommendation engine:

- Evaluates all available shipping modes
- Predicts delay probability for each mode
- Selects the shipping option with the lowest expected delay
- Displays a comparison of all shipping modes

---

## Analytics Dashboard

The dashboard provides:

- Total Orders
- Markets
- Regions
- Model Features
- Model Performance Metrics
- Feature Importance
- Shipping Mode Distribution
- Customer Segment Distribution
- Market Distribution
- Business Insights

---

## Prediction History

The system stores prediction records and allows users to:

- View previous predictions
- Track historical results
- Clear prediction history

---

## Interactive User Interface

The React application includes:

- Dynamic dropdowns
- Market-based region selection
- Interactive charts
- Circular probability gauge
- Risk progress indicator
- Shipping recommendation comparison
- Responsive design

---

# Feature Importance

The CatBoost model identified the following features as the most influential:

1. Shipping Mode
2. Customer Segment
3. Order Region
4. Scheduled Shipping Days
5. Market
6. Price Per Item
7. Sales Per Customer
8. Product Price
9. Order Value
10. Order Quantity
11. High Value Order

These insights help explain the factors contributing to delivery delays.

---

# Technology Stack

## Frontend

- React.js
- Vite
- Axios
- React Router
- Recharts
- CSS

---

## Backend

- FastAPI
- Pandas
- NumPy
- Joblib

---

## Machine Learning

- CatBoost
- Scikit-Learn

---

## Data Processing

- Pandas
- NumPy

---

## Visualization

- Recharts
- Matplotlib

---

## Version Control

- Git
- GitHub

---

# Project Structure

```text
AI-SupplyChain-System/

├── backend/
│   ├── analytics.py
│   ├── history.py
│   ├── main.py
│   ├── model.py
│   ├── predict.py
│   ├── preprocessing.py
│   ├── recommendation.py
│   ├── schemas.py
│   └── utils.py
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── models/
│   ├── delay_model.pkl
│   ├── feature_importance.csv
│   └── model_metrics.json
│
├── data/
│   └── DataCoSupplyChainDataset.csv
│
├── requirements.txt
└── README.md
```

---

# Installation

## Clone Repository

```bash
git clone https://github.com/Rochi-2986/AI-SupplyChain-System.git
```

---

## Create Virtual Environment

```bash
python -m venv venv
```

---

## Activate Environment

### Windows

```bash
venv\Scripts\activate
```

---

## Install Python Dependencies

```bash
pip install -r requirements.txt
```

---

## Start Backend

```bash
uvicorn backend.main:app --reload
```

Backend URL

```
http://127.0.0.1:8000
```

---

## Start Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend URL

```
http://localhost:5173
```

---

# API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | / | API Status |
| POST | /predict | Predict Delivery Delay |
| POST | /recommend | Recommend Best Shipping Mode |
| GET | /analytics | Analytics Dashboard Data |
| GET | /history | Retrieve Prediction History |
| DELETE | /history | Clear Prediction History |
| GET | /options | Dropdown Options |
| GET | /regions/{market} | Market-wise Regions |

---

# Future Enhancements

Possible improvements include:

- Batch Prediction using CSV Upload
- Cost Optimization Module
- Weather-Based Delay Prediction
- Real-Time Shipment Tracking
- Docker Deployment
- Cloud Deployment
- User Authentication
- SHAP-Based Explainable AI
- Live Supply Chain Monitoring

---

# Key Learnings

This project provided hands-on experience in:

- Data Cleaning
- Feature Engineering
- Machine Learning
- CatBoost Classification
- Model Evaluation
- REST API Development
- React Frontend Development
- FastAPI Backend Development
- Data Visualization
- Full-Stack AI Application Development

---

# Business Impact

The system helps logistics teams by:

- Predicting high-risk deliveries before shipment
- Recommending optimal shipping methods
- Supporting proactive logistics planning
- Improving operational efficiency
- Reducing delivery delays
- Enhancing customer satisfaction

---

# Developer

**Muddada Rochi Sri**

B.Tech Information Technology  
Indian Institute of Information Technology, Allahabad

**GitHub**  
https://github.com/Rochi-2986

**LinkedIn**  
https://www.linkedin.com/in/muddada-rochi-sri-b8237431b/

---

# License

This project was developed for educational, research, and portfolio purposes.