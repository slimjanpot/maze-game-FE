import React from "react"
import styles from './NavBar.module.css'
import {NavLink} from "react-router-dom";

function NavBar({navigations}) {

    const links = [
        {
            id: 1,
            path: "/",
            text: "Todo List"
        },
        {
            id: 2,
            path: "/bla",
            text: "User"
        }
    ]

    return (
        <nav className={styles.navBar}>
            <ul>
                {navigations.map((navi) => (
                    <li key={navi.path}>
                        <NavLink to={navi.path}>{navi.label}</NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    )
}

export default NavBar;