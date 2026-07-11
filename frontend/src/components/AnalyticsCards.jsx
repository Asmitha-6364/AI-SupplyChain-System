function AnalyticsCards({ analytics }) {

    const totalOrders = analytics.shipping.reduce(

        (sum, item) => sum + item.value,

        0

    );

    const cards = [

        {

            title: "Total Orders",

            value: totalOrders,

            color: "#2563eb"

        },

        {

            title: "Markets",

            value: analytics.market.length,

            color: "#16a34a"

        },

        {

            title: "Regions",

           value: analytics.regions ? analytics.regions.length : 0,

            color: "#f59e0b"

        },

        {

            title: "Model Features",

            value: analytics.feature.length,

            color: "#9333ea"

        }

    ];

    return (

        <div className="analytics-cards">

            {

                cards.map((card, index) => (

                    <div

                        className="analytics-card"

                        key={index}

                    >

                        <h4>{card.title}</h4>

                        <h2

                            style={{

                                color: card.color

                            }}

                        >

                            {card.value}

                        </h2>

                    </div>

                ))

            }

        </div>

    );

}

export default AnalyticsCards;