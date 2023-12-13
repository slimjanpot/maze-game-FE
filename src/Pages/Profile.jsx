import React, {useEffect, useState} from 'react';
import ProfileService from "../Services/ProfileService.js";
import TokenManager from "../apis/TokenManager.jsx";
import UserAPI from "../apis/UserAPI.jsx";

function Profile({}) {
    // Replace these with actual user data
    const [user, setUser] = useState({
        name: '',
        username: "",
        email: '',
        age: 30,
        location: '',
        bio: 'A passionate developer who loves coding and learning new technologies.',
    });

    useEffect(() => {
        const claims = TokenManager.getClaims();
        console.log(claims);
        if ((claims?.roles?.includes('NORMAL')||claims?.roles?.includes('ADMIN')) && claims?.userId) {
            UserAPI.getUser(claims.userId)
                .then(user => setUser(user))
                .catch(error => console.error(error + "wuut"));
        }else{
            console.error("nowork");
        }
    }, []);

/*
    useEffect(() => {
        ProfileService.getProfile()
            .then((data) => {
                setUser(data);
            })
            .catch((error) => {
                console.error('Error fetching user profile:', error);
            });
    }, []);*/


    return (
        <div>
            <h2>User Profile Page</h2>
            <div>
                <h3>Name:</h3>
                <p>{user.name}</p>
            </div>
            <div>
                <h3>Username:</h3>
                <p>{user.username}</p>
            </div>
            <div>
                <h3>Email:</h3>
                <p>{user.email}</p>
            </div>
            <div>
                <h3>Age:</h3>
                <p>{user.age}</p>
            </div>
            <div>
                <h3>Location:</h3>
                <p>{user.location}</p>
            </div>
            <div>
                <h3>About Me:</h3>
                <p>{user.bio}</p>
            </div>
        </div>
    );
}

export default Profile;