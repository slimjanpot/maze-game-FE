import axios from "axios";
import TokenManager from "./TokenManager";

const StudentAPI = {
    getStudent: (studentId) => axios.get(`http://localhost:8080/students/${studentId}`,
        {
            headers: { Authorization: `Bearer ${TokenManager.getAccessToken()}` }
        })
        .then(response => response.data)

}

export default StudentAPI;