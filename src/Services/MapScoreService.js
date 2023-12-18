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

export default {
    sendMapScore
}