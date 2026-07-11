import {

    ResponsiveContainer,

    BarChart,

    Bar,

    CartesianGrid,

    XAxis,

    YAxis,

    Tooltip

} from "recharts";

function MarketChart({ data }) {

    return (

        <div className="chart-card">

            <h2>

                Market Distribution

            </h2>

            <ResponsiveContainer

                width="100%"

                height={350}

            >

                <BarChart

                    data={data}

                >

                    <CartesianGrid strokeDasharray="3 3"/>

                    <XAxis

                        dataKey="name"

                    />

                    <YAxis/>

                    <Tooltip/>

                    <Bar

                        dataKey="value"

                        fill="#16a34a"

                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default MarketChart;