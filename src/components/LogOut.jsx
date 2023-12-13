import TokenManager from "../apis/TokenManager.jsx";
import {useEffect} from "react";
import {useNavigate} from "react-router-dom";

function LogOut(props){

    const navigate = useNavigate();
    useEffect(()=>{
        props.onLogout();
        navigate('/');
    })

    return(
        <div>
            <p>LogOut</p>
        </div>
    )
}
export default LogOut