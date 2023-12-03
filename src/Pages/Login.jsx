import './Login.css';
import React, { useState } from 'react';
import {Link, NavLink, Route} from "react-router-dom";
import Register from "./Register.jsx";
import styles from "../components/NavBar.module.css";

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleLogin = () => {
    };
    return (
        <div>
            <h2>Login</h2>
            <form>
                <div>
                    <label>Email:</label>
                    <input type="email" value={email} onChange={handleEmailChange} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" value={password} onChange={handlePasswordChange} />
                </div>
                <button type="button" onClick={handleLogin}>
                    Login
                </button>
                <p>
                    Don't have an account? <Link to="/register">Register here</Link>.
                </p>
            </form>
        </div>
    );
}

export default Login;
