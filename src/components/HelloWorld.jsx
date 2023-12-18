import React, {useEffect, useState} from "react";
import Character from "./Character.jsx";
import styles from "./Character.module.css";
import EndLine from "./EndLine.jsx";
import Login from "../Pages/Login.jsx";
import TokenManager from "../apis/TokenManager.jsx";
import tokenManager from "../apis/TokenManager.jsx";
import mapScoreService from "../Services/MapScoreService.js";
import {useNavigate} from "react-router-dom";

function HelloWorld({personName, isLoggedIn}){

    const [counter, setCounter] = useState(0);
    const [width, setWidth] = useState(670);
    const [height, setHeight] = useState(670);
    const [startTime, setStartTime] = useState(null);
    const navigate = useNavigate();
    function incrementCounter(){
        setCounter(counter +1)
    }
    useEffect(() => {
        setStartTime(new Date().getTime())
        const paneElement = document.getElementById("pane");
        if (paneElement) {
            paneElement.style.width = `${width}px`;
            paneElement.style.height = `${height}px`;
        }
    }, [width, height]);

    const handleStartMoving = () => {
        setStartTime(new Date());
    };
    const handleCollision = () => {
        const elapsedTime = (new Date().getTime() - startTime) / 1000;
        if (!TokenManager.getAccessToken()) {
            alert("User must be logged in to reach the end line.");

            navigate('/Login');
        } else {
            const map = {
                map: 1,
                time: elapsedTime,
                result: elapsedTime > 8 ? 0 : 1,
                userid: TokenManager.getClaims().userId
            };
            console.log(map);
            try{
                const response = mapScoreService.sendMapScore(map);
                console.log('map saved', response);
            }
            catch (error){
                console.error('failed to save score', error.response.data);
            }

        }

        alert(`Character reached the end line in ${elapsedTime} seconds!`);
    };

    return (
        <div>
            <div>
                <p>Hello { personName}!</p>
                <button type="button" onClick={incrementCounter}>Current counter: {counter}</button>
            </div>
            <div id="pane" className={styles.pane}>
                <Character />
                <EndLine onCollision={handleCollision}/>
            </div>

        </div>

    )
}
export default HelloWorld