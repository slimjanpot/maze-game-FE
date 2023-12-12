import './App.css';
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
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

function App() {
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const [userDetails, setUserDetails] = useState({
        name: '',
        username: "",
        email: '',
        age: 30,
        location: '',
        bio: 'A passionate developer who loves coding and learning new technologies.',
    });
    const handleLogin = (username, password) => {
        AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            .then(claims => setClaims(claims))
            .then(getUserDetails)
            .catch(error => console.error(error));
    };

    const getUserDetails = () => {
        const claims = TokenManager.getClaims();
        if (claims?.roles?.includes('NORMAL') && claims?.userId) {
            UserAPI.getUser(claims.userId)
                .then(user => setUserDetails(user))
                .catch(error => console.error(error + "wuut"));
        }else{
            console.error("nowork");
        }
    };

    useEffect(() => {
        getUserDetails();
    }, [claims]);

    const navigations = [
        { path: "/", label: "Login", component: <Login onLogin={handleLogin}/> },
        { path: "/hello-world", label: "Hello world", component: <HelloWorld/> },
        { path: "/profile", label: "Profile", component: <Profile userDetails={userDetails}/>,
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
        }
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