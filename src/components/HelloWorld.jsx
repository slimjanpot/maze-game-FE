import React, {useEffect, useState} from "react";
import Character from "./Character.jsx";
import styles from "./Character.module.css";
import EndLine from "./EndLine.jsx";
import Login from "../Pages/Login.jsx";
import TokenManager from "../apis/TokenManager.jsx";
import tokenManager from "../apis/TokenManager.jsx";
import mapScoreService from "../Services/MapScoreService.js";
import {useNavigate} from "react-router-dom";

function HelloWorld(props){

    const [width, setWidth] = useState(670);
    const [height, setHeight] = useState(670);
    const [startTime, setStartTime] = useState(null);
    const [paused, setPaused] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        setStartTime(new Date().getTime());
        const interval = setInterval(() => {
            if (!paused) {
                const currentTime = new Date().getTime();
                setTimeElapsed((prevTimeElapsed) => prevTimeElapsed + (currentTime - startTime) / 1000);
                setStartTime(currentTime);
            }
        }, 1000);

        const paneElement = document.getElementById("pane");
        if (paneElement) {
            paneElement.style.width = `${width}px`;
            paneElement.style.height = `${height}px`;
        }
        return () => clearInterval(interval);
    }, [width, height, startTime, paused]);

    const handleStartMoving = () => {
        if (!paused) {
            setStartTime(new Date().getTime());
        }
    };

    const handlePause = () => {
        setPaused(true);
    };

    const handlePlay = () => {
        setPaused(false);
    };
    const handleCollision = () => {
        const elapsedTime = timeElapsed;
        if (!TokenManager.getAccessToken()) {//check if logged in
            alert("User must be logged in to reach the end line.");
            navigate("/");
        } else {
            const map = {//makes the data for saving
                map: 2,
                time: elapsedTime,
                result: elapsedTime > 8 ? 0 : 1,
                userid: TokenManager.getClaims().userId,
            };
            console.log(map);
            try {
                const response = mapScoreService.sendMapScore(map);//saves the data
                console.log("map saved", response);
            } catch (error) {
                console.error("failed to save score", error.response.data);
            }
            props.onMessageSend({
                text: ` reached the end line in ${elapsedTime} seconds! On Map 2`,//adds info to the messageboard
            });
            alert(`Character reached the end line in ${elapsedTime} seconds!`);
        }
    };

    return (
        <div>
            <div id="pane" className={styles.pane} onClick={handleStartMoving}>
                <Character canMove={!paused} />
                <EndLine onCollision={handleCollision} />
                {paused && <div className={styles.overlay}>Paused</div>}

            </div>
            <div>
                <button onClick={handlePause}>Pause</button>
                <button onClick={handlePlay}>Play</button>
                <p>Time Elapsed: {timeElapsed.toFixed(2)} seconds</p>
            </div>
        </div>
    )
}
export default HelloWorld