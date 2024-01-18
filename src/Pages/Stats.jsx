import React, {useEffect, useState} from 'react';
import './Stats.css';
import TokenManager from "../apis/TokenManager.jsx";
import StatsService from "../Services/StatsService.js";
import MapScoreService from "../Services/MapScoreService.js";
function Stats() {
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const [selectedMap, setSelectedMap] = useState('Map 1');
    const [overall , setOverall] = useState({
        totaltimeplayed: 0,
        totalattempts: "total attempts value",
        wins: "wins value",
        losses: "losses value",
    });
    const [mapstats , setMapStats] = useState({
        averagetimeplayed: 0,
        totalattempts: "total attempts value",
        wins: "wins value",
        losses: "losses value",
    });
    const [mapscores, setMapscores] = useState([])
    const [minTime, setMinTime] = useState(0);

    useEffect(() => {
        setClaims(TokenManager.getClaims());
        if ((claims?.roles?.includes('NORMAL')||claims?.roles?.includes('ADMIN')) && claims?.userId) {
            finishingloading();
            loadingMapStats('Map 1');
            loadMapScores();
        }else{
            console.error("error identifying user");
        }
    }, []);

    function finishingloading(){//loads the overall stats
        StatsService.getOverallStats(claims.userId)
            .then(stats => setOverall(stats))
            .catch(error => console.error(error));
    }
    function loadingMapStats(selectedMapValue) {//loads specific map stats
        StatsService.getMapStats(claims.userId, selectedMapValue === 'Map 1' ? 1 : 2)
            .then(stats => setMapStats(stats))
            .catch(error => console.error(error));
    }

    function loadMapScores(){//loads all mapscores
        MapScoreService.getScores(claims.userId)
            .then(score => setMapscores(score.scores))
            .catch(error => console.error(error));
    }
    const handleMapChange = (e) => {//sets the values when map is changed
        const selectedMapValue = e.target.value;
        setSelectedMap(selectedMapValue);
        loadingMapStats(selectedMapValue);
    };
    const filteredScores = mapscores.filter((score) => {//filters the scores
        const mapFilter = selectedMap ? score.map === parseInt(selectedMap.split(' ')[1]) : true;//checks if the score is inside if the selected perameters
        const timeFilter = score.time > minTime;
        return mapFilter && timeFilter;
    });

    return (
        <div>
            <h2>STATS</h2>
            <div style={{ display: 'flex' }}>
                {/* Left Side */}
                <div className="stats-container" style={{ flex: 1 }}>
                    <div className="stats-bar">Overall Stats</div>
                    <div className="stats-content">
                        <p>Time Played: {overall.totaltimeplayed.toFixed(2) + " sec"}</p>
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
                        <p>Average Time: {mapstats.averagetimeplayed.toFixed(2) + " sec"}</p>
                        <p>Wins: {mapstats.wins}</p>
                        <p>Losses: {mapstats.losses}</p>
                    </div>
                </div>
            </div>

            <div className="stats-container" style={{ flex: 1 }}>
                <div className="stats-bar">
                    <div>
                        {/* Map filter */}
                        <label>
                            Filter by Map:
                            <select
                                value={selectedMap || ''}
                                onChange={(e) => setSelectedMap(e.target.value)}
                            >
                                <option value="">All Maps</option>
                                <option value="Map 1">Map 1</option>
                                <option value="Map 2">Map 2</option>
                            </select>
                        </label>
                    </div>
                    <div>
                        {/* Time filter */}
                        <label>
                            Time greater than:
                            <input
                                type="number"
                                value={minTime}
                                onChange={(e) => setMinTime(parseFloat(e.target.value) || 0)}
                            />
                        </label>
                    </div>
                </div>
                <div className="stats-content">
                    <ul>
                        {/* Render filtered scores */}
                        {filteredScores.map((score) => (
                            <li key={score.id}>
                                {'map: '}{score.map}{'     time: '}{score.time.toFixed(2)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default Stats;
