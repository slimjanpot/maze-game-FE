import axios from "axios";
import TokenManager from "../apis/TokenManager.jsx";

const hostname = 'http://localhost:8080'


function sendRegister(userData){
    return axios.post(`${hostname}/user`, userData)
        .then(response => response.data)
}

function getUsers() {
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.get(`${hostname}/user`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error fetching profile:", error);
            throw error;
        });
}
function deleteUser(userId) {
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.delete(`${hostname}/user/${userId}`, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error deleting user:", error);
            throw error;
        });
}

function updateUser(userId, userData) {
    const accessToken = TokenManager.getAccessToken();

    const headers = accessToken
        ? { Authorization: `Bearer ${accessToken}` }
        : {};

    return axios.post(`${hostname}/user/update/${userId}`, userData, { headers })
        .then(response => response.data)
        .catch(error => {
            console.error("Error Updating user:", error);
            throw error;
        });
}

export default {
    sendRegister,
    getUsers,
    deleteUser,
    updateUser
}