import axios from "axios";
import TokenManager from "../apis/TokenManager.jsx";

const hostname = 'http://localhost:8080'

function getOverallStats(userId){
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.get(`${hostname}/stats/${userId}`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error getting stats:", error);
            throw error;
        });
}
function getMapStats(userId, mapid){
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios
        .get(`${hostname}/stats/${userId}/${mapid}`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error getting map stats:", error);
            throw error;
        });
}

export default{
    getOverallStats,
    getMapStats,
}