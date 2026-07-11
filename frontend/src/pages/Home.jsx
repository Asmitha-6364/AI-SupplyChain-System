import { Link } from "react-router-dom";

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

        </div>

    );

}

export default Home;