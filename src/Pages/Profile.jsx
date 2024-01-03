import React, {useEffect, useState} from 'react';
import ProfileService from "../Services/ProfileService.js";
import TokenManager from "../apis/TokenManager.jsx";
import UserAPI from "../apis/UserAPI.jsx";
import profileService from "../Services/ProfileService.js";
import {useNavigate} from "react-router-dom";

function Profile({}) {
    const [user, setUser] = useState({
        name: '',
        username: "",
        email: '',
        age: 30,
        location: '',
        bio: 'A passionate developer who loves coding and learning new technologies.',
    });
    const [claims, setClaims] = useState(TokenManager.getClaims());
    const navigate = useNavigate();

    useEffect(() => {
        if ((claims?.roles?.includes('NORMAL')||claims?.roles?.includes('ADMIN')) && claims?.userId) {
            UserAPI.getUser(claims.userId)
                .then(user => setUser(user))
                .catch(error => console.error(error + "wuut"));
        }else{
            console.error("nowork");
            navigate('/')
        }
    }, [claims]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setUser({...user, [name]:value})
        profileService.updateUser(claims.userId, { ...user, [name]: value })
            .catch((error) => console.log('Error updating user info: ', error));
    };

    return (
        <div>
            <h2>User Profile Page</h2>
            <div>
                <h3>Name:</h3>
                <input
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                />
            </div>
            <div>
                <h3>Username:</h3>
                <input
                    type="text"
                    name="username"
                    value={user.username}
                    onChange={handleChange}
                />
            </div>
            <div>
                <h3>Email:</h3>
                <input
                    type="text"
                    name="email"
                    value={user.email}
                    onChange={handleChange}
                />
            </div>
            <div>
                <h3>Age:</h3>
                <input
                    type="number"
                    name="age"
                    value={user.age}
                    onChange={handleChange}
                />
            </div>
            <div>
                <h3>Location:</h3>
                <input
                    type="text"
                    name="location"
                    value={user.location}
                    onChange={handleChange}
                />
            </div>
            <div>
                <h3>About Me:</h3>
                <input
                    type="text"
                    name="bio"
                    value={user.bio}
                    onChange={handleChange}
                />
            </div>
        </div>
    );
}

export default Profile;