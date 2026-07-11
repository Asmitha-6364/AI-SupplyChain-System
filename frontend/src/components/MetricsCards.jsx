function MetricsCards() {

    const metrics = [

        {

            title: "Accuracy",

            value: "91%"

        },

        {

            title: "ROC-AUC",

            value: "0.74"

        },

        {

            title: "Precision",

            value: "88%"

        },

        {

            title: "Recall",

            value: "85%"

        }

    ];

    return (

        <div className="analytics-cards">

            {

                metrics.map((metric, index) => (

                    <div

                        key={index}

                        className="analytics-card"

                    >

                        <h4>

                            {metric.title}

                        </h4>

                        <h2>

                            {metric.value}

                        </h2>

                    </div>

                ))

            }

        </div>

    );

}

export default MetricsCards;