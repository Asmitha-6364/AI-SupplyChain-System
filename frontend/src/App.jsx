import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Prediction from "./pages/Prediction";
import Analytics from "./pages/Analytics";
import About from "./pages/About";
import PredictionHistory from "./pages/PredictionHistory";

import "./App.css";

function App() {

    return (

        <>

            <Navbar />

            <Routes>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/prediction"
                    element={<Prediction />}
                />

                <Route
                    path="/analytics"
                    element={<Analytics />}
                />

                <Route
                    path="/about"
                    element={<About />}
                />
                <Route

path="/history"

element={<PredictionHistory/>}

/>                

            </Routes>

        </>

    );

}

export default App;