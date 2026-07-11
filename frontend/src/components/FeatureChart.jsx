import {

    ResponsiveContainer,

    BarChart,

    Bar,

    CartesianGrid,

    XAxis,

    YAxis,

    Tooltip

} from "recharts";

function FeatureChart({ data }) {

    return (

        <div className="chart-card">

            <h2>

                Feature Importance

            </h2>

            <ResponsiveContainer

                width="100%"

                height={420}

            >

                <BarChart

                    layout="vertical"

                    data={data}

                >

                    <CartesianGrid strokeDasharray="3 3"/>

                    <XAxis type="number"/>

                    <YAxis

                        width={180}

                        dataKey="name"

                        type="category"

                    />

                    <Tooltip/>

                    <Bar

                        dataKey="value"

                        fill="#2563eb"

                    />

                </BarChart>

            </ResponsiveContainer>

        </div>

    );

}

export default FeatureChart;