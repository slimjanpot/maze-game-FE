import axios from "axios";
import TokenManager from "./TokenManager";

const UserAPI = {
    getUser: (userId) => axios.get(`http://localhost:8080/user/${userId}`,
        {
            headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }
        })
        .then(response => response.data)

}

export default UserAPI;