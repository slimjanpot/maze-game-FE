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
    const [errorLoadingTodoItems, setErrorLoadingTodoItems] = useState(false)
    const [registrationSuccess, setRegistrationSuccess] = useState(false);
    const navigate = useNavigate();
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await profileService.sendRegister(formData);
            console.log('User registered successfully:', response);
            setRegistrationSuccess(true);
            //history.push('/Login')

        } catch (error) {
            console.error('Registration failed:', error.response.data);
            const errors = error.response.data.errors
            if (errors.find(error => error.error === error.message)) {
                setErrorLoadingTodoItems(true)
            }
        }
    };
    useEffect(() => {
        if (registrationSuccess) {
            console.log('Redirecting to login page...');
        }
    }, [registrationSuccess]);

    if (registrationSuccess) {
        navigate('/Login');
    }

    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <p className={'error-message' + (errorLoadingTodoItems ? ' show' : '')}>Do not save duplicate todos</p>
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

                <label>
                    Bio:
                    <textarea
                        name="bio"
                        value={formData.bio}
                        onChange={handleChange}
                        required
                    />
                </label>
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