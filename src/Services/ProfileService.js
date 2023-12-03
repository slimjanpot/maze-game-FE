import axios from "axios";

const hostname = 'http://localhost:8080'

function getProfile() {
    return axios.get(`${hostname}/user/1`)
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