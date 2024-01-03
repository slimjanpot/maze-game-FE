import './Login.css';
import React, { useState } from 'react';
import {Link, useNavigate} from 'react-router-dom';
import TokenManager from "../apis/TokenManager.jsx";

function Login(props) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const handleEmailChange = (e) => {
        setUsername(e.target.value);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        props.onLogin(username, password).then(props.onUsernameInformed(username)).then(onloggingIn)

    };
    const onloggingIn = () => {
        if(TokenManager.getAccessToken()){
            navigate('/profile')
        }
    }

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Username:</label>
                    <input type="username" value={username} onChange={handleEmailChange} />
                </div>
                <div>
                    <label>Password:</label>
                    <input type="password" value={password} onChange={handlePasswordChange} />
                </div>
                <button type="submit">Login</button>
                <p>
                    Don't have an account? <Link to="/register">Register here</Link>.
                </p>
            </form>
        </div>
    );
}

export default Login;
