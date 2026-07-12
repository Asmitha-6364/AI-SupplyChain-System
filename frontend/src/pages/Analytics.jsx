import { useEffect, useState } from "react";
import api from "../services/api";

import AnalyticsCards from "../components/AnalyticsCards";
import MetricsCards from "../components/MetricsCards";
import FeatureChart from "../components/FeatureChart";
import MarketChart from "../components/MarketChart";
import ShippingPie from "../components/ShippingPie";
import SegmentPie from "../components/SegmentPie";
import BusinessInsights from "../components/BusinessInsights";

function Analytics() {

    const [analytics, setAnalytics] = useState(null);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        api.get("/analytics")

            .then((response) => {

                setAnalytics(response.data);

                setLoading(false);

            })

            .catch((error) => {

                console.log(error);

                setLoading(false);

            });

    }, []);

    if (loading) {

        return (

            <div className="loading">

                <h2>Loading Analytics...</h2>

            </div>

        );

    }

    if (!analytics) {

        return (

            <div className="loading">

                <h2>No Analytics Available</h2>

            </div>

        );

    }

    return (

        <div className="analytics-page">

            <h1>

                Analytics Dashboard

            </h1>

            <AnalyticsCards analytics={analytics} />

            <MetricsCards model_metrics={analytics.metrics} />

            <FeatureChart

                data={analytics.feature}

            />

            <div className="chart-grid">

                <ShippingPie

                    data={analytics.shipping}

                />

                <SegmentPie

                    data={analytics.segment}

                />

            </div>

            <MarketChart

                data={analytics.market}

            />

            <BusinessInsights />

        </div>

    );

}

export default Analytics;