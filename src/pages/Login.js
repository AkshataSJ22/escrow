import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStocks } from '../context/StocksContext';


export default function Login(){
const [email, setEmail] = useState('');
const navigate = useNavigate();
const { login } = useStocks();


function handleLogin(e){
e.preventDefault();
if(!email || !email.includes('@')) return alert('Enter a valid email');
login(email);
navigate('/stocks');
}


return (
<div className="card center-card">
<h2>Welcome to StockBrokerX</h2>
<form onSubmit={handleLogin} className="form">
<label>Email</label>
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@domain.com" />
<button type="submit" className="btn">Login</button>
</form>
<p className="muted">Hint: login with two different emails in two browser windows to simulate two users.</p>
</div>
);
}