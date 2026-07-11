import "./About.css";

function About() {

    return (

        <div className="about-page">

            <section className="hero">

                <h1>

                    AI Supply Chain Risk Prediction System

                </h1>

                <p>

                    An intelligent machine learning platform that predicts late deliveries,
                    evaluates shipment risk, and recommends the most suitable shipping strategy
                    using historical supply chain data.

                </p>

            </section>

            <section className="section">

                <h2>Project Overview</h2>

                <p>

                    Modern supply chains generate large amounts of operational data.
                    This application leverages Machine Learning to analyze shipment
                    information and predict the probability of delivery delays.

                    The system enables logistics teams to proactively identify risky
                    shipments and make better shipping decisions before delays occur.

                </p>

            </section>

            <section className="cards">

                <div className="info-card">

                    <h3>Business Problem</h3>

                    <ul>

                        <li>Late deliveries reduce customer satisfaction.</li>

                        <li>Manual shipping decisions are inefficient.</li>

                        <li>High logistics costs affect profitability.</li>

                        <li>Regional demand causes unpredictable delays.</li>

                    </ul>

                </div>

                <div className="info-card">

                    <h3>Project Objectives</h3>

                    <ul>

                        <li>Predict delivery delays.</li>

                        <li>Classify shipment risk.</li>

                        <li>Recommend optimal shipping methods.</li>

                        <li>Provide business analytics.</li>

                    </ul>

                </div>

            </section>

            <section className="section">

                <h2>System Workflow</h2>

                <div className="workflow">

                    <div>User Input</div>

                    <span>↓</span>

                    <div>React Frontend</div>

                    <span>↓</span>

                    <div>FastAPI Backend</div>

                    <span>↓</span>

                    <div>Feature Engineering</div>

                    <span>↓</span>

                    <div>CatBoost Model</div>

                    <span>↓</span>

                    <div>Risk Prediction</div>

                    <span>↓</span>

                    <div>Shipping Recommendation</div>

                </div>

            </section>

            <section className="section">

                <h2>Technology Stack</h2>

                <div className="tech-grid">

                    <div className="tech-card">

                        <h3>Frontend</h3>

                        <ul>

                            <li>React</li>

                            <li>React Router</li>

                            <li>Axios</li>

                            <li>Recharts</li>

                            <li>CSS</li>

                        </ul>

                    </div>

                    <div className="tech-card">

                        <h3>Backend</h3>

                        <ul>

                            <li>FastAPI</li>

                            <li>Pydantic</li>

                            <li>Python</li>

                            <li>Uvicorn</li>

                        </ul>

                    </div>

                    <div className="tech-card">

                        <h3>Machine Learning</h3>

                        <ul>

                            <li>CatBoost</li>

                            <li>Pandas</li>

                            <li>Scikit-learn</li>

                            <li>Joblib</li>

                        </ul>

                    </div>

                    <div className="tech-card">

                        <h3>Visualization</h3>

                        <ul>

                            <li>Recharts</li>

                            <li>Matplotlib</li>

                        </ul>

                    </div>

                </div>

            </section>

            <section className="section">

                <h2>Model Summary</h2>

                <div className="stats">

                    <div className="stat">

                        <h3>Dataset</h3>

                        <p>DataCo Supply Chain Dataset</p>

                    </div>

                    <div className="stat">

                        <h3>Total Orders</h3>

                        <p>180,519</p>

                    </div>

                    <div className="stat">

                        <h3>Input Features</h3>

                        <p>11</p>

                    </div>

                    <div className="stat">

                        <h3>Model</h3>

                        <p>CatBoost Classifier</p>

                    </div>

                    <div className="stat">

                        <h3>ROC-AUC</h3>

                        <p>0.74</p>

                    </div>

                </div>

            </section>

            <section className="section">

                <h2>Application Features</h2>

                <div className="feature-grid">

                    <div>Late Delivery Prediction</div>

                    <div>Risk Classification</div>

                    <div>Shipping Recommendation</div>

                    <div>Analytics Dashboard</div>

                    <div>REST API Integration</div>

                    <div>Interactive Visualizations</div>

                </div>

            </section>

            <section className="section">

                <h2>Future Enhancements</h2>

                <ul className="future">

                    <li>Real-time shipment monitoring</li>

                    <li>Weather-aware route prediction</li>

                    <li>GPS-based logistics tracking</li>

                    <li>Explainable AI using SHAP</li>

                    <li>Cloud deployment</li>

                    <li>Automated report generation</li>

                </ul>

            </section>

            <section className="developer">

                <h2>Developer</h2>

                <p>

                    <strong>Muddada Rochi Sri</strong>

                </p>

                <p>

                    B.Tech Information Technology

                </p>

                <p>

                    Artificial Intelligence | Machine Learning | Full Stack Development

                </p>

            </section>

        </div>

    );

}

export default About;