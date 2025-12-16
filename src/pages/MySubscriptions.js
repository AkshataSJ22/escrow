import React from 'react';
import { useStocks } from '../context/StocksContext';
import StockCard from '../widgets/StockCard';


export default function MySubscriptions(){
const email = localStorage.getItem('sb_user_email');
const { getUserSubscriptions } = useStocks();
const subs = getUserSubscriptions(email || '__anon__');


if(!email) return <div className="card center-card">Please login from the My Account page.</div>;


return (
<div>
<h2>My Subscriptions</h2>
{subs.length === 0 ? (
<div className="card">You have no subscriptions. Go to Stocks page to subscribe.</div>
) : (
<div className="grid">
{subs.map(t => <StockCard key={t} ticker={t} />)}
</div>
)}
</div>
);
}