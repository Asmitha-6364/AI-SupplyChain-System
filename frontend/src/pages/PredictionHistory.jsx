import { useEffect, useState } from "react";

import api from "../services/api";

function PredictionHistory(){

const [history,setHistory]=useState([]);

const loadHistory=()=>{

api.get("/history")

.then(res=>{

setHistory(res.data);

});

};

useEffect(()=>{

loadHistory();

},[]);

const clearHistory=()=>{

api.delete("/history")

.then(()=>{

loadHistory();

});

};

return(

<div className="history-page">

<h1>

Prediction History

</h1>

<button

className="clear-btn"

onClick={clearHistory}

>

Clear History

</button>

<table>

<thead>

<tr>

<th>Date</th>

<th>Shipping Mode</th>

<th>Market</th>

<th>Region</th>

<th>Probability</th>

<th>Risk</th>

<th>Recommendation</th>

</tr>

</thead>

<tbody>

{

history.map((item,index)=>(

<tr key={index}>

<td>{item.Date}</td>

<td>{item["Shipping Mode"]}</td>

<td>{item.Market}</td>

<td>{item.Region}</td>

<td>{item.Probability}%</td>

<td>{item.Risk}</td>

<td>{item.Recommendation}</td>

</tr>

))

}

</tbody>

</table>

</div>

);

}

export default PredictionHistory;