function MetricsCards({ model_metrics }) {

    return (

        <div>

            <div className="metric-card">
                <h3>Accuracy</h3>
                <p>{model_metrics.accuracy}%</p>
            </div>

            <div className="metric-card">
                <h3>Precision</h3>
                <p>{model_metrics.precision}%</p>
            </div>

            <div className="metric-card">
                <h3>Recall</h3>
                <p>{model_metrics.recall}%</p>
            </div>

            <div className="metric-card">
                <h3>F1 Score</h3>
                <p>{model_metrics.f1_score}%</p>
            </div>

            <div className="metric-card">
                <h3>ROC AUC</h3>
                <p>{model_metrics.roc_auc}</p>
            </div>

        </div>

    );

}

export default MetricsCards;