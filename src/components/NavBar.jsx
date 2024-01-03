import React, {useEffect, useState} from "react"
import styles from './NavBar.module.css'
import {NavLink, useNavigate} from "react-router-dom";
import tokenManager from "../apis/TokenManager.jsx";

function NavBar({navigations}) {

    const [hoveredItem, setHoveredItem] = useState(null);
    const [isLoggedIn, setIsloggedIn] = useState(false);
    const [filteredNavigations, setFilteredNavigations] = useState([]);
    const navigate = useNavigate();
    const handleMouseEnter = (navi) => {
        setHoveredItem(navi.path);
    };

    const handleMouseLeave = () => {
        setHoveredItem(null);
    };

    useEffect(() => {
        const userToken = tokenManager.getAccessToken();
        if (userToken && tokenManager.getClaims().roles.includes("NORMAL"))
        {
            setIsloggedIn(true)
            console.log("logged in 1");
            setFilteredNavigations(navigations.filter(
                (nav) =>
                nav.label !== "Login" &&
                nav.label !== "Remove User (Admin Only)"
            ));

        }else if(userToken && tokenManager.getClaims().roles.includes("ADMIN")){
            setIsloggedIn(true)
            console.log("logged in 2");
            setFilteredNavigations(navigations.filter(
                (nav) =>
                    nav.label !== "Login"
            ));
        }
        else
        {
            setIsloggedIn(false)
            console.log("logged out");
            setFilteredNavigations(navigations.filter(
                (nav) => nav.label === "Login"
            ));
            navigate('/')
        }
    }, [navigations, isLoggedIn]);


    return (
    <nav className={styles.navBar}>
        <ul className={styles.nav_links}>
            {filteredNavigations.map((navi) => (
                <li key={navi.path} className={styles.nav_link}>
                    <NavLink to={navi.path}>{navi.label}</NavLink>
                    {navi.dropdown && (
                        <ul className={styles.dropdown_content}>
                            {navi.dropdownLinks.map((link) => (
                                <li key={link.path}>
                                    <NavLink to={link.path}>{link.label}</NavLink>
                                </li>
                            ))}
                        </ul>
                    )}
                </li>
            ))}
        </ul>
    </nav>
    )
}

export default NavBar;