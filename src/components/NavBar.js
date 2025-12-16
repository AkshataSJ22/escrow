import React from 'react';
import { Link, useLocation } from 'react-router-dom';


export default function NavBar(){
const email = localStorage.getItem('sb_user_email');
const loc = useLocation();
return (
<nav className="nav">
<div className="brand">StockBrokerX</div>
<div className="links">
<Link className={loc.pathname === '/stocks' ? 'active':''} to="/stocks">Stocks</Link>
<Link className={loc.pathname === '/mysubscriptions' ? 'active':''} to="/mysubscriptions">My Subscriptions</Link>
<Link className={loc.pathname === '/myaccount' ? 'active':''} to="/myaccount">My Account</Link>
{email ? <div className="pill">{email}</div> : <Link to="/login">Login</Link>}
</div>
</nav>
);
}