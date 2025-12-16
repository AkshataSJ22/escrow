import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Stocks from './pages/Stocks';
import MySubscriptions from './pages/MySubscriptions';
import MyAccount from './pages/MyAccount';
import NavBar from './components/NavBar';
import { StocksProvider } from './context/StocksContext';


function App(){
return (
<StocksProvider>
<div className="app-root">
<NavBar />
<main className="container">
<Routes>
<Route path="/login" element={<Login/>} />
<Route path="/stocks" element={<RequireAuth><Stocks/></RequireAuth>} />
<Route path="/mysubscriptions" element={<RequireAuth><MySubscriptions/></RequireAuth>} />
<Route path="/myaccount" element={<RequireAuth><MyAccount/></RequireAuth>} />
<Route path="/" element={<Navigate to="/stocks" replace />} />
</Routes>
</main>
</div>
</StocksProvider>
);
}


// Simple guard
function RequireAuth({ children }){
const email = localStorage.getItem('sb_user_email');
if(!email) return <Navigate to="/login" replace />;
return children;
}


export default App;