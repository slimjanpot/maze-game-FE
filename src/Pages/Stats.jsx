import React, {useEffect, useState} from 'react';
import './Stats.css';
import TokenManager from "../apis/TokenManager.jsx";
import StatsService from "../Services/StatsService.js";
function Stats() {
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const [selectedMap, setSelectedMap] = useState('Map 1');
    const [overall , setOverall] = useState({
        totaltimeplayed: "time played value",
        totalattempts: "total attempts value",
        wins: "wins value",
        losses: "losses value",
    });
    const [mapstats , setMapStats] = useState({
        averagetimeplayed: "time played value",
        totalattempts: "total attempts value",
        wins: "wins value",
        losses: "losses value",
    });

    useEffect(() => {
        setClaims(TokenManager.getClaims());
        if ((claims?.roles?.includes('NORMAL')||claims?.roles?.includes('ADMIN')) && claims?.userId) {
            finishingloading();
            loadingMapStats('Map 1');
        }else{
            console.error("nowork");
        }
        console.log(overall);
    }, []);

    function finishingloading(){
        StatsService.getOverallStats(claims.userId)
            .then(stats => setOverall(stats))
            .catch(error => console.error(error));
    }
    function loadingMapStats(selectedMapValue) {
        StatsService.getMapStats(claims.userId, selectedMapValue === 'Map 1' ? 1 : 2)
            .then(stats => setMapStats(stats))
            .catch(error => console.error(error));
    }
    const handleMapChange = (e) => {
        const selectedMapValue = e.target.value;
        setSelectedMap(selectedMapValue);
        loadingMapStats(selectedMapValue);
    };

    return (
        <div>
            <h2>STATS</h2>
            <div style={{ display: 'flex' }}>
                {/* Left Side */}
                <div className="stats-container" style={{ flex: 1 }}>
                    <div className="stats-bar">Overall Stats</div>
                    <div className="stats-content">
                        <p>Time Played: {overall.totaltimeplayed}</p>
                        <p>Total Attempts: {overall.totalattempts}</p>
                        <p>Wins: {overall.wins}</p>
                        <p>Losses: {overall.losses}</p>
                    </div>
                </div>

                {/* Right Side */}
                <div className="stats-container" style={{ flex: 1 }}>
                    <div className="stats-bar">
                        <label>Select Map:</label>
                        <select
                            value={selectedMap}
                            onChange={handleMapChange}
                        >
                            <option value="Map 1">Map 1</option>
                            <option value="Map 2">Map 2</option>
                        </select>
                    </div>
                    <div className="stats-content">
                        <p>Attempts: {mapstats.totalattempts}</p>
                        <p>Average Time: {mapstats.averagetimeplayed}</p>
                        <p>Wins: {mapstats.wins}</p>
                        <p>Losses: {mapstats.losses}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Stats;
