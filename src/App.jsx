import './App.css';
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import HelloWorld from './components/HelloWorld.jsx';
import NavBar from './components/NavBar';
import Login from "./Pages/Login.jsx";
import Profile from "./Pages/Profile.jsx";

function App() {
    const navigations = [
        { path: "/", label: "Login", component: <Login/> },
        { path: "/hello-world", label: "Hello world", component: <HelloWorld/> },
        { path: "/profile", label: "Profile", component: <Profile/> }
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

