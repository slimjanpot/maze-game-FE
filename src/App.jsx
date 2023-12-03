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
import BullShit from "./Pages/BullShit.jsx";

function App() {
    const navigations = [
        { path: "/", label: "Login", component: <Login/> },
        { path: "/hello-world", label: "Hello world", component: <HelloWorld/> },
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