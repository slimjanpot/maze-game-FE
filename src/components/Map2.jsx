import React, {useEffect, useState} from "react";
import Character from "./Character.jsx";
import styles from "./Character.module.css";
import EndLine from "./EndLine.jsx";
import Login from "../Pages/Login.jsx";
import TokenManager from "../apis/TokenManager.jsx";
import tokenManager from "../apis/TokenManager.jsx";
import mapScoreService from "../Services/MapScoreService.js";
import {useNavigate} from "react-router-dom";

function Map2(props){

    const [width, setWidth] = useState(670);
    const [height, setHeight] = useState(670);
    const [startTime, setStartTime] = useState(null);
    const [paused, setPaused] = useState(false);
    const [timeElapsed, setTimeElapsed] = useState(0);
    const navigate = useNavigate();
    const [mapid, setMapid] = useState(2)

    useEffect(() => {
        const handleInterval = () => {
            if (!paused) {
                const currentTime = new Date().getTime();
                setTimeElapsed((prevTimeElapsed) => prevTimeElapsed + (currentTime - startTime) / 1000);
                setStartTime(currentTime);
            }
        };

        setStartTime(new Date().getTime());
        const interval = setInterval(handleInterval, 1000);

        const paneElement = document.getElementById("pane");
        if (paneElement) {
            paneElement.style.width = `${width}px`;
            paneElement.style.height = `${height}px`;
            paneElement.style.background = 'brown';
        }

        return () => clearInterval(interval);
    }, [width, height, startTime, paused]);

    const handleStartMoving = () => {
        if (!paused) {
            setStartTime(new Date().getTime());
        }
    };

    const handlePause = () => setPaused(true);
    const handlePlay = () => setPaused(false);

    const handleCollision = () => {
        const elapsedTime = timeElapsed;
        if (!TokenManager.getAccessToken()) {//checks if logged in
            alert("User must be logged in to reach the end line.");
            navigate("/");
        } else {
            const map = {//sets the map that will be saved
                map: mapid,
                time: elapsedTime,
                result: elapsedTime > 8 ? 0 : 1,
                userid: TokenManager.getClaims().userId,
            };
            try {
                const response = mapScoreService.sendMapScore(map);
            } catch (error) {
                console.error("failed to save score", error.response.data);
            }
            props.onMessageSend({
                text: ` reached the end line in ${elapsedTime.toFixed(2)} seconds! On Map 2`,
            });
            alert(`Character reached the end line in ${elapsedTime.toFixed(2)} seconds!`);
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
export default Map2