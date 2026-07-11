import { Link } from "react-router-dom";

import "./Navbar.css";

function Navbar() {

    return (

        <nav className="navbar">

            <h2>🚚 SupplyChain AI</h2>

            <div>

                <Link to="/">Home</Link>

                <Link to="/prediction">

                    Prediction

                </Link>

                <Link to="/analytics">

                    Analytics

                </Link>

                <Link to="/about">

                    About

                </Link>
                <Link to="/history">

History

</Link>

            </div>

        </nav>

    );

}

export default Navbar;