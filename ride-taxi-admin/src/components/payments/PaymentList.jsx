import React from "react";
import { useApp } from "../../context/AppContext";


export default function PaymentList() {
const { data } = useApp();


return (
<div>
<h2 className="text-xl font-bold mb-4">Payments</h2>
<table className="w-full bg-white shadow rounded">
<thead>
<tr>
<th className="p-2 border">Customer</th>
<th className="p-2 border">Amount</th>
<th className="p-2 border">Date</th>
</tr>
</thead>
<tbody>
{data.payments.map((p, i) => (
<tr key={i}>
<td className="p-2 border">{p.customer}</td>
<td className="p-2 border">${p.amount}</td>
<td className="p-2 border">{p.date}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}