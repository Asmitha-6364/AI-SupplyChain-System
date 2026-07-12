import { Link } from "react-router-dom";
import HomeStats from "../components/HomeStats";

function Home(){

    return(

        <div className="home">

            <h1>

                AI Powered Supply Chain

                Risk Prediction

            </h1>

            <p>

                Predict late deliveries using
                Machine Learning.

            </p>

            <Link

                to="/prediction"

                className="start"

            >

                Start Prediction

            </Link>
            <HomeStats />
            <section className="features">

<h2>Why Choose This System?</h2>

<div className="feature-grid">

<div> AI Powered Prediction</div>

<div> Smart Shipping Recommendation</div>

<div>Interactive Analytics Dashboard</div>

<div> FastAPI REST Backend</div>

</div>

</section>

<section className="workflow">

<h2>How It Works</h2>

<div className="flow">

<div>User Input</div>

<span>↓</span>

<div>Feature Engineering</div>

<span>↓</span>

<div>CatBoost Model</div>

<span>↓</span>

<div>Risk Prediction</div>

<span>↓</span>

<div>Recommendation</div>

</div>

</section>

        </div>

    );

}

export default Home;