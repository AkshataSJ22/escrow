import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStocks } from '../context/StocksContext';


export default function MyAccount(){
const navigate = useNavigate();
const { logout } = useStocks();
const email = localStorage.getItem('sb_user_email');
const [localEmail, setLocalEmail] = useState(email || '');


function handleSave(){
if(!localEmail || !localEmail.includes('@')) return alert('Enter a valid email');
localStorage.setItem('sb_user_email', localEmail);
alert('Saved.');
navigate('/stocks');
}
function handleLogout(){
logout();
navigate('/login');
}


return (
<div className="card center-card">
<h2>My Account</h2>
<label>Email</label>
<input value={localEmail} onChange={e=>setLocalEmail(e.target.value)} />
<div style={{display:'flex',gap:10}}>
<button className="btn primary" onClick={handleSave}>Save</button>
<button className="btn ghost" onClick={handleLogout}>Logout</button>
</div>
<p className="muted">Tip: Open another browser window and login with a different email to simulate two users. Subscriptions and price updates sync across windows.</p>
</div>
);
}