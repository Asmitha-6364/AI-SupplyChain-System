import "./HomeStats.css";

function HomeStats() {

    const stats = [

        {
            title: "Orders",
            value: "180,519+"
        },

        {
            title: "Features",
            value: "11"
        },

        {
            title: "Regions",
            value: "23"
        },

        {
            title: "Markets",
            value: "5"
        }

    ];

    return (

        <div className="home-stats">

            {

                stats.map((item, index) => (

                    <div
                        key={index}
                        className="stat-card"
                    >

                        <h2>{item.value}</h2>

                        <p>{item.title}</p>

                    </div>

                ))

            }

        </div>

    );

}

export default HomeStats;