import React from 'react';
import { useStocks } from '../context/StocksContext';
import StockCard from '../widgets/StockCard';


export default function Stocks(){
const { supported } = useStocks();
return (
<div className="grid">
{supported.map(t => (
<StockCard key={t} ticker={t} />
))}
</div>
);
}