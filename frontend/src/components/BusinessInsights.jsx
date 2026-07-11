function BusinessInsights() {

    return (

        <div className="insight-card">

            <h2>

                Business Insights

            </h2>

            <ul>

                <li>

                    Shipping Mode contributes the highest influence to delivery delay prediction.

                </li>

                <li>

                    Customer Segment is the second most important feature.

                </li>

                <li>

                    Market and Order Region significantly impact delivery performance.

                </li>

                <li>

                    The CatBoost model was trained using more than 180,000 historical orders.

                </li>

                <li>

                    Feature engineering improved prediction quality by incorporating business-specific variables.

                </li>

            </ul>

        </div>

    );

}

export default BusinessInsights;