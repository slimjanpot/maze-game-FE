import React, {useEffect, useState} from 'react';
import profileService from "../Services/ProfileService.js";
import {Link, redirect, useNavigate} from "react-router-dom";
import Login from "./Login.jsx";
function Register() {
    const [formData, setFormData] = useState({
        name: '',
        username: '',
        password: '',
        bio: '',
        email: '',
        age: '',
        location: '',
    });
    const [registrationSuccess, setRegistrationSuccess] = useState(false);
    const navigate = useNavigate();
    const [emailcheck, setEmailcheck] = useState(false);
    const [emailmessage, setEmailmessage] = useState('')
    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === 'username' && value.length > 10) {
            return;
        }
        if (name === 'email' && !value.includes('@')) {

            setEmailcheck(false);
            setEmailmessage("email must have @");
        }
        else{
            setEmailcheck(true);
            setEmailmessage("");
        }

        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if(emailcheck){
            try {
                const response = await profileService.sendRegister(formData);
                console.log('User registered successfully:', response);
                setRegistrationSuccess(true);
                navigate('/');
            } catch (error) {
                console.error('Registration failed:', error.response.data);
            }
        }
        else{
            alert('email must have @');
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <label>
                    Name:
                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />

                <label>
                    Username:
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        maxLength={10}
                        required
                    />
                </label>
                <br />

                <label>
                    Password:
                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />
                Bio (max 100 characters):

                <label>
                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        maxLength={100}
                        required
                    />
                </label>
                <small>Write a brief description about yourself.</small>
                <br />

                <label>
                    Email:

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                    {emailmessage}
                </label>
                <br />

                <label>
                    Age:
                    <input
                        type="number"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />

                <label>
                    Location:
                    <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        required
                    />
                </label>
                <br />

                <button onClick={handleSubmit} type="submit">Register</button>
            </form>
        </div>
    );
}

export default Register;