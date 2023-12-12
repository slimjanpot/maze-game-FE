import axios from "axios";

const hostname = 'http://localhost:8080'

function getProfile(userId) {
    return axios.get(`${hostname}/user/${userId}`)
        .then(response => response.data)
}

function sendRegister(userData){
    return axios.post(`${hostname}/user`, userData)
        .then(response => response.data)
}

export default {
    getProfile,
    sendRegister,
}