import React, { useState, useEffect } from 'react';
import ProfileService from "../Services/ProfileService.js";
import MapScoreService from "../Services/MapScoreService.js";
import mapScoreService from "../Services/MapScoreService.js";

const RemoveUser = () => {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        ProfileService.getUsers()
            .then(res => setUsers(res.users))
            .catch((error) => console.error('Error fetching users:', error))
    }, []);

    const handleDeleteUser = (userId) => {
        mapScoreService.deleteUserfromMapScore(userId)
            .catch((error) => console.error("Error deleting user map score: ", error))
        .then(ProfileService.deleteUser(userId)
            .then(() => {
                setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
            })
            .catch((error) => console.error('Error deleting user:', error)));
    };

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
    };

    const filteredUsers = users.filter((user) =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <h2>User Management (Admin Only)</h2>
            <label htmlFor="search">Search: </label>
            <input
                type="text"
                id="search"
                placeholder="Enter username"
                value={searchTerm}
                onChange={handleSearch}
            />
            <ul>
                {filteredUsers.map((user) => (
                    <li key={user.id}>
                        {user.username}{' '}
                        <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default RemoveUser;
