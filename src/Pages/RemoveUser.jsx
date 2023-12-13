import React, { useState, useEffect } from 'react';
import ProfileService from "../Services/ProfileService.js";

const RemoveUser = () => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        ProfileService.getUsers()
            .then(res => setUsers(res.users))
            .catch((error) => console.error('Error fetching users:', error))
    }, []);

    const handleDeleteUser = (userId) => {
        ProfileService.deleteUser(userId)
            .then(() => {
                setUsers((prevUsers) => prevUsers.filter((user) => user.id !== userId));
            })
            .catch((error) => console.error('Error deleting user:', error));
    };

    return (
        <div>
            <h2>User Management (Admin Only)</h2>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        {user.username}{' '}
                        <button onClick={() => handleDeleteUser(user.id)}>Delete</button>
                    </li>
                )
                )}
            </ul>
        </div>
    );
};

export default RemoveUser;
