#  AI Supply Chain Risk Prediction System

An AI-powered web application that predicts delivery delays in supply chain operations and recommends the optimal shipping method using Machine Learning. The system combines a FastAPI backend, React frontend, and a CatBoost classification model to provide real-time predictions, business insights, and interactive analytics.

---

##  Project Overview

Late deliveries negatively impact customer satisfaction, operational efficiency, and logistics costs. This project helps logistics teams estimate delivery risk before shipment and recommends the most suitable shipping mode based on predicted delay probability.

The application provides an end-to-end solution including:

- Delivery delay prediction
- Intelligent shipping recommendation
- Interactive analytics dashboard
- Prediction history tracking
- Feature importance visualization
- Business insights

---

##  Features

### AI-Based Prediction

- Predicts the probability of shipment delay.
- Classifies delivery risk into:
  - Low
  - Medium
  - High
- Displays prediction confidence using an interactive gauge.

---

### Smart Shipping Recommendation

- Compares all available shipping modes.
- Evaluates predicted delay probability for each mode.
- Recommends the shipping option with the lowest expected delay.
- Displays comparison results in an easy-to-read table.

---

### Analytics Dashboard

Provides visual insights including:

- Total Orders
- Markets
- Regions
- Model Features
- Model Performance Metrics
- Shipping Mode Distribution
- Customer Segment Distribution
- Market Distribution
- Feature Importance
- Business Insights

---

### Prediction History

- Stores prediction history.
- Displays previous predictions.
- Allows clearing stored history.

---

### Responsive User Interface

- Clean and modern React interface
- Dynamic dropdowns
- Interactive charts
- Responsive design

---

##  Machine Learning Model

| Item | Details |
|------|---------|
| Model | CatBoost Classifier |
| Problem Type | Binary Classification |
| Dataset | DataCo Supply Chain Dataset |
| Total Records | 180,519 |
| Input Features | 11 |
| Output | Delivery Delay Probability |

### Model Metrics

| Metric | Value |
|---------|------:|
| Accuracy | 69.77% |
| Precision | 82.71% |
| Recall | 56.01% |
| F1 Score | 66.79% |
| ROC-AUC | 0.7396 |

---

##  Feature Importance

Top contributing features include:

- Shipping Mode
- Customer Segment
- Order Region
- Scheduled Shipping Days
- Market
- Price Per Item
- Sales Per Customer
- Product Price
- Order Value
- Order Quantity

---

##  Technology Stack

### Frontend

- React
- Vite
- Axios
- React Router
- Recharts
- CSS

### Backend

- FastAPI
- Pandas
- NumPy
- Scikit-learn
- Joblib

### Machine Learning

- CatBoost
- Feature Engineering
- Probability-Based Recommendation

---

##  Project Structure

```
AI-SupplyChain-System
│
├── backend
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
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.jsx
│   │
│   └── package.json
│
├── models
│   ├── delay_model.pkl
│   ├── feature_importance.csv
│   └── model_metrics.json
│
├── data
│   └── DataCoSupplyChainDataset.csv
│
└── README.md
```

---

##  Installation

### Clone Repository

```bash
git clone https://github.com/your-username/AI-SupplyChain-System.git

cd AI-SupplyChain-System
```

---

### Backend Setup

```bash
python -m venv venv
```

Activate environment

Windows

```bash
venv\Scripts\activate
```

Install dependencies

```bash
pip install -r requirements.txt
```

Run backend

```bash
uvicorn backend.main:app --reload
```

Backend runs at

```
http://127.0.0.1:8000
```

---

### Frontend Setup

Go to frontend folder

```bash
cd frontend
```

Install packages

```bash
npm install
```

Start React application

```bash
npm run dev
```

Frontend runs at

```
http://localhost:5173
```

---

##  API Endpoints

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | /predict | Predict Delivery Delay |
| POST | /recommend | Recommend Best Shipping Mode |
| GET | /analytics | Analytics Dashboard Data |
| GET | /history | Prediction History |
| DELETE | /history | Clear Prediction History |
| GET | /options | Dropdown Values |
| GET | /regions/{market} | Regions for Selected Market |

---

##  Application Screens

- Home Dashboard
- Prediction Dashboard
- AI Shipping Recommendation
- Analytics Dashboard
- Prediction History
- About Page

(Add screenshots here after deployment.)

---

##  Future Enhancements

- Batch Prediction using CSV Upload
- Cost Optimization
- Weather-based Delay Prediction
- Live Shipment Tracking
- User Authentication
- Cloud Deployment
- Docker Support
- Mobile Responsive Dashboard

---

##  Developer

**Muddada Rochi Sri**

B.Tech Information Technology

Indian Institute of Information Technology, Allahabad

GitHub: https://github.com/Rochi-2986



---

## 📄 License

This project is developed for educational and research purposes.