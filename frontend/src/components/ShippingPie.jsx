import {

    ResponsiveContainer,

    PieChart,

    Pie,

    Tooltip,

    Cell

} from "recharts";

const COLORS = [

    "#2563eb",

    "#16a34a",

    "#f59e0b",

    "#ef4444"

];

function ShippingPie({ data }) {

    return (

        <div className="chart-card">

            <h2>

                Shipping Mode Distribution

            </h2>

            <ResponsiveContainer

                width="100%"

                height={320}

            >

                <PieChart>

                    <Pie

                        data={data}

                        dataKey="value"

                        nameKey="name"

                        outerRadius={110}

                        label

                    >

                        {

                            data.map((entry, index) => (

                                <Cell

                                    key={index}

                                    fill={

                                        COLORS[index % COLORS.length]

                                    }

                                />

                            ))

                        }

                    </Pie>

                    <Tooltip/>

                </PieChart>

            </ResponsiveContainer>

        </div>

    );

}

export default ShippingPie;