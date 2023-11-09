import './App.css';
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HelloWorld from './components/HelloWorld.jsx';
import NavBar from './components/NavBar';
import Login from "./Pages/Login.jsx";
import Profile from "./Pages/Profile.jsx";
import Stats from "./Pages/Stats.jsx";
import GameSettings from "./Pages/GameSettings.jsx";
import TermsofService from "./Pages/TermsofService.jsx";

function App() {
    const navigations = [
        { path: "/", label: "Login", component: <Login/> },
        { path: "/hello-world", label: "Hello world", component: <HelloWorld/> },
        { path: "/profile", label: "Profile", component: <Profile/>,
            dropdown: true,
            dropdownLinks: [
                {
                    path: "/profile",
                    label: "real profile",
                    component: <Profile/>,
                },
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
                }
            ],
        }
    ]
    return (
        <div className="App">
            <Router>
                <NavBar navigations = {navigations} />
                <Routes >
                    {navigations.map((navi, index) => (
                        <Route key={index} path={navi.path} element={navi.component} />
                    ))}
                </Routes>
            </Router>
        </div>
    );
}

export default App;

