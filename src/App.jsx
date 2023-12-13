import './App.css';
import {Route, Routes, BrowserRouter as Router, redirect, useNavigate} from "react-router-dom";
import HelloWorld from './components/HelloWorld.jsx';
import NavBar from './components/NavBar';
import Login from "./Pages/Login.jsx";
import Profile from "./Pages/Profile.jsx";
import Stats from "./Pages/Stats.jsx";
import GameSettings from "./Pages/GameSettings.jsx";
import TermsofService from "./Pages/TermsofService.jsx";
import Register from "./Pages/Register.jsx";
import UserDetails from './components/UserDetails.jsx';
import AuthAPI from "./apis/AuthAPI.jsx";
import UserAPI from "./apis/UserAPI.jsx";
import TokenManager from './apis/TokenManager';
import React, { useState, useEffect } from 'react';
import tokenManager from "./apis/TokenManager";
import LogOut from "./components/LogOut.jsx";
import RemoveUser from "./Pages/RemoveUser.jsx";


function App() {
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const handleLogin = (username, password) => {
        return AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            .then(claims => setClaims(claims))
            .catch(error => console.error(error));
    };
    const handleLogout = () => {
        TokenManager.clear();
        setClaims(null);
        return <Login/>;
    }
    const handleLogoutRoute = () => {
        handleLogout();
        return null; // or redirect to another page if needed
    };

    const navigations = [
        { path: "/", label: "Login", component: <Login onLogin={handleLogin}/> },
        { path: "/hello-world",
            label: "Hello world",
            component:
                <HelloWorld
                    /*personName={userDetails.name}*/
                    isLoggedIn={claims?.roles?.includes('NORMAL') && claims?.userId}/> },
        { path: "/profile", label: "Profile", component: <Profile/>,
            dropdown: true,
            dropdownLinks: [
                {
                    path: "/stats",
                    label: "Stats",
                    component: <Stats/>
                },
                {
                    path: "/profile",
                    label: "real profile",
                    component: <Profile/>,
                },
                {
                    path: "/settings",
                    label: "Settings",
                    component: <GameSettings/>
                },
                {
                    path: "/termsofserv",
                    label: "Terms of service",
                    component: <TermsofService/>
                },
                {
                    path: "/Register",
                    label: "",
                    component: <Register/>
                },
                {
                    path: "/UserDetails",
                    label: "",
                    component: <UserDetails/>
                },
            ],
        },
        { path: "/LogOut", label: "Logout", component: <LogOut onLogout={handleLogout}/> },
        {
            path: "/remove-user",
            label: "Remove User (Admin Only)",
            component: (
                <RemoveUser />
            ),
            adminOnly: true,
        },
    ]
    return (
        <div className="App">
            <Router>
                <NavBar navigations={navigations} />
                <Routes>
                    {navigations.map((navi, index) => (
                        <Route key={index} path={navi.path} element={navi.component} />
                    ))}
                    {navigations
                        .filter((navi) => navi.dropdown)
                        .map((navi) =>
                            navi.dropdownLinks.map((link, linkIndex) => (
                                <Route
                                    key={linkIndex}
                                    path={link.path}
                                    element={link.component}
                                />
                            ))
                        )}
                </Routes>

            </Router>
        </div>
    );
}
export default App;

/*
{navigations.map((navi, index) => (
                        <Route key={index} path={navi.path} element={navi.component} />
                    ))}
 */