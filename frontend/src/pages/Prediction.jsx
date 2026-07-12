import { useState, useEffect } from "react";
import api from "../services/api";
import {
    CircularProgressbar,
    buildStyles
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

function Prediction() {

    const [form, setForm] = useState({
        shipping_mode: "",
        market: "",
        customer_segment: "",
        order_region: "",
        quantity: "",
        product_price: "",
        sales_per_customer: "",
        scheduled_days: ""
    });

    const [result, setResult] = useState(null);
    const [recommendation, setRecommendation] = useState(null);

const [loading, setLoading] = useState(false);

    const [options, setOptions] = useState({
        shipping_modes: [],
        markets: [],
        segments: [],
        regions: []
    });

    useEffect(() => {

    api.get("/options")
        .then((res) => {

            setOptions({

                ...res.data,

                regions: []

            });

        });

}, []);

    const handleChange = async (e) => {

    const { name, value } = e.target;

    if (name === "market") {

        setForm(prev => ({
            ...prev,
            market: value,
            order_region: ""
        }));

        try {

            const response = await api.get(`/regions/${value}`);

            setOptions(prev => ({
                ...prev,
                regions: response.data.regions
            }));

        }

        catch (err) {

            console.log(err);

            setOptions(prev => ({
                ...prev,
                regions: []
            }));

        }

        return;
    }

    setForm(prev => ({

        ...prev,

        [name]: value

    }));

};

    const predict = async () => {
       setResult(null);
setRecommendation(null); 

    try {

        setLoading(true);

        const predictionResponse = await api.post(
            "/predict",
            form
        );

        setResult(predictionResponse.data);

        const recommendationResponse = await api.post(
            "/recommend",
            form
        );

        setRecommendation(recommendationResponse.data);

    }

    catch (error) {

        console.log(error);

        alert("Prediction Failed");

    }

    finally {

        setLoading(false);

    }

};

    return (

    <div className="prediction">

        <h1>Predict Delivery Risk</h1>

        <div className="form">

            <div className="input-group">
                <label>Shipping Mode</label>

                <select
                    name="shipping_mode"
                    value={form.shipping_mode}
                    onChange={handleChange}
                >
                    <option value="">Select Shipping Mode</option>

                    {options.shipping_modes.map((mode) => (
                        <option key={mode} value={mode}>
                            {mode}
                        </option>
                    ))}
                </select>
            </div>

            <div className="input-group">
                <label>Market</label>

                <select
                    name="market"
                    value={form.market}
                    onChange={handleChange}
                >
                    <option value="">Select Market</option>

                    {options.markets.map((market) => (
                        <option key={market} value={market}>
                            {market}
                        </option>
                    ))}
                </select>
            </div>

            <div className="input-group">
                <label>Customer Segment</label>

                <select
                    name="customer_segment"
                    value={form.customer_segment}
                    onChange={handleChange}
                >
                    <option value="">Select Customer Segment</option>

                    {options.segments.map((segment) => (
                        <option key={segment} value={segment}>
                            {segment}
                        </option>
                    ))}
                </select>
            </div>

            <div className="input-group">
                <label>Order Region</label>

                <select
                    name="order_region"
                    value={form.order_region}
                    onChange={handleChange}
                    disabled={options.regions.length === 0}
                >
                    <option value="">Select Order Region</option>

                    {options.regions.map((region) => (
                        <option key={region} value={region}>
                            {region}
                        </option>
                    ))}
                </select>
            </div>

            <div className="input-group">
                <label>Order Quantity</label>

                <input
                    type="number"
                    name="quantity"
                    value={form.quantity}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Product Price</label>

                <input
                    type="number"
                    name="product_price"
                    value={form.product_price}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Sales Per Customer</label>

                <input
                    type="number"
                    name="sales_per_customer"
                    value={form.sales_per_customer}
                    onChange={handleChange}
                />
            </div>

            <div className="input-group">
                <label>Scheduled Shipping Days</label>

                <input
                    type="number"
                    name="scheduled_days"
                    value={form.scheduled_days}
                    onChange={handleChange}
                />
            </div>

            <button
                onClick={predict}
                disabled={
                    loading ||
                    !form.shipping_mode ||
                    !form.market ||
                    !form.customer_segment ||
                    !form.order_region ||
                    !form.quantity ||
                    !form.product_price ||
                    !form.sales_per_customer ||
                    !form.scheduled_days
                }
            >
                {loading ? "Predicting..." : "Predict Delivery Risk"}
            </button>

        </div>

        {result && (

            <div className="result">

                <h2>Prediction Result</h2>
                <div className="risk-progress">

    <div
        className="risk-fill"
        style={{
            width: `${result.probability * 100}%`
        }}
    />

</div>

                <hr />

                <div className="result-grid">

                    <div className="result-card">
                        <h4>Delay Probability</h4>
                        <p>{(result.probability * 100).toFixed(2)}%</p>
                    </div>

                    <div className="result-card">

    <h4>Risk Level</h4>

    <span
        className={`risk-badge ${result.risk.toLowerCase()}`}
    >
        {result.risk}
    </span>

</div>
{result && (

<div className="gauge-container">

<h2>

Risk Probability

</h2>

<div className="gauge">

<CircularProgressbar

value={result.probability * 100}

text={`${(result.probability * 100).toFixed(1)}%`}

styles={buildStyles({

textColor:"#1f2937",

pathColor:

result.probability > 0.75

?

"#dc2626"

:

result.probability > 0.40

?

"#f59e0b"

:

"#16a34a",

trailColor:"#e5e7eb"

})}

/>

</div>

</div>

)}

                    <div className="result-card">
                        <h4>Recommended Shipping</h4>
                        <p>{result.recommendation}</p>
                    </div>

                </div>

            </div>

        )}

        {recommendation && (

            <div className="recommendation-container">

                <h2> Shipping Recommendation</h2>

                <div className="recommendation-card">

                    <p>
                        <strong>Current Shipping Mode</strong>
                    </p>

                    <p><strong>{form.shipping_mode}</strong></p>

                    <hr />

                    <p>
                        <strong>Recommended Shipping Mode</strong>
                    </p>

                    <h3 style={{color:"#2563eb"}}>{recommendation.recommended_mode}</h3>

                    <p>Expected Delay Probability</p>

                    <h3>{recommendation.best_probability}%</h3>

                </div>

            </div>

        )}

        {recommendation && (

            <div className="comparison">

                <h2>Shipping Mode Comparison</h2>

                <table>

                    <thead>

                        <tr>

                            <th>Shipping Mode</th>

                            <th>Delay Probability</th>

                            <th>Status</th>

                        </tr>

                    </thead>

                    <tbody>

                        {recommendation?.comparison?.map((item) => (

                            <tr
    key={item.mode}
    style={{
        background:
            item.mode === recommendation.recommended_mode
                ? "#e8f4ff"
                : "white"
    }}
>

                                <td>{item.mode}</td>

                                <td>{item.probability}%</td>

                                <td>

                                    {item.mode === recommendation.recommended_mode
                                        ? "Best Option"
                                        : "-"}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

        )}

    </div>

);

}

export default Prediction;