import React, {useState} from "react"
import styles from './NavBar.module.css'
import {NavLink} from "react-router-dom";

function NavBar({navigations}) {

    const [hoveredItem, setHoveredItem] = useState(null);


    const handleMouseEnter = (navi) => {
        setHoveredItem(navi.path);
    };

    const handleMouseLeave = () => {
        setHoveredItem(null);
    };

    return (/*
        <nav className={styles.navBar}>
            <ul className={"nav-links"}>
                {navigations.map((navi) => (
                    <li
                        key={navi.path}
                        onMouseEnter={() => handleMouseEnter(navi)}
                        onMouseLeave={handleMouseLeave}
                    >
                        {navi.dropdown ? (
                            <div id={"something"}>
                                <a>{navi.label}</a>
                                {hoveredItem === navi.path && (

                                    <ul className="dropdown-content">

                                        {navi.dropdownLinks.map((link) => (
                                            <li key={link.path}>
                                                <NavLink to={link.path} className={"drop__link"}>{link.label}</NavLink>
                                            </li>
                                        ))}

                                    </ul>
                                )}
                            </div>
                        ) : (
                            <NavLink to={navi.path}>{navi.label}</NavLink>
                        )}
                    </li>
                ))}
            </ul>
        </nav>*/
    <nav className={styles.navBar}>
        <ul className={styles.nav_links}>
            {navigations.map((navi) => (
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