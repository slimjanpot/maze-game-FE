import axios from "axios";
import TokenManager from "../apis/TokenManager.jsx";

const hostname = 'http://localhost:8080'

function sendMapScore(mapData){
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.post(`${hostname}/map`, mapData, {headers})
        .then(response => response.data)
        .catch(error => {
            console.error("Error saving map:", error);
            throw error;
        });
}

function getScores(mapscoreuserId) {
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.get(`${hostname}/map/${mapscoreuserId}`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error fetching retrieving all scores:", error);
            throw error;
        });
}

function deleteUserfromMapScore(mapscoreuserId) {
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.delete(`${hostname}/map/${mapscoreuserId}`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error deleting users MapScores:", error);
            throw error;
        });
}

export default {
    sendMapScore,
    deleteUserfromMapScore,
    getScores
}