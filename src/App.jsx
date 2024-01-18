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
import Map2 from "./components/Map2.jsx";
import { Client } from '@stomp/stompjs';
import { v4 as uuidv4 } from 'uuid';
import MessageBoard from "./Pages/MessageBoard.jsx";
import GamePage from "./Pages/GamePage.jsx";


function App() {
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const [stompClient, setStompClient] = useState(null);
    const [username, setUsername] = useState();
    const [messagesReceived, setMessagesReceived] = useState([]);
    //const navigate = useNavigate();

    const handleLogin = (username, password) => {
        return AuthAPI.login(username, password)
            .catch(() => alert("Login failed!"))
            .then(claims => setClaims(claims))
            .catch(error => console.error(error))
    };
    const handleLogout = () => {
        TokenManager.clear();
        setClaims(null);
        return <Login/>;
    }
    useEffect(() => {
        if(claims != null){
        if(claims.exp < (Date.now()/1000)){
            handleLogout();
        }}
    }, [claims]);
    const setupStompClient = (username) => {
        const newStompClient = new Client({
            brokerURL: 'ws://localhost:8080/ws',
            reconnectDelay: 5000,
            heartbeatIncoming: 4000,
            heartbeatOutgoing: 4000
        });

        newStompClient.onConnect = () => {
            newStompClient.subscribe('/topic/publicmessages',(data) => {
                onMessageReceived(data);
            });

            newStompClient.subscribe(`/user/${username}/queue/inboxmessages`, (data) => {
                onMessageReceived(data);
            });

            setStompClient(newStompClient);
        };

        newStompClient.activate();

    };

    // send the data using Stomp
    const sendMessage = (newMessage) => {
      if(stompClient){
          const payload = { 'id': uuidv4(), 'from': username, 'text': newMessage.text };
          stompClient.publish({ 'destination': '/topic/publicmessages', body: JSON.stringify(payload) });
      }
      else{
          console.log("Stomp client isnt ready")
      }

    };

    // display the received data
    const onMessageReceived = (data) => {
        const message = JSON.parse(data.body);
        setMessagesReceived(messagesReceived => [...messagesReceived, message]);
    };

    const onUsernameInformed = (username) => {
        setUsername(username);
        setupStompClient(username);
    }

    const navigations = [
        { path: "/", label: "Login", component: <Login onLogin={handleLogin} onUsernameInformed={onUsernameInformed}/> },

        { path: "/GamePage.jsx",
            label: "Games",
            component:
                <GamePage /> },

        { path: "/MessageBoard",
            label: "Message Board",
            component:
                <MessageBoard username={username} messagesReceived={messagesReceived}/> },
        { path: "/profile", label: "Profile", component: <Profile/>,
            dropdown: true,
            dropdownLinks: [
                {
                    path: "/stats",
                    label: "Stats",
                    component: <Stats/>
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
                { path: "/hello-world",
                    label: "",
                    component: <HelloWorld onMessageSend={sendMessage}/>
                },
                { path: "/Map2",
                    label: "",
                    component: <Map2 onMessageSend={sendMessage}/>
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
