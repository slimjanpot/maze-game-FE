const UserDetails =({userDetails}) =>{
    return (
        <div>
            <p>User Details</p>
            <ul>
                <li>ID: {userDetails.id}</li>
                <li>NAME: {userDetails.name}</li>
                <li>USERNAME: {userDetails.username}</li>
                <li>EMAIL: {userDetails.email}</li>
                <li>AGE: {userDetails.age}</li>
                <li>LOCATION: {userDetails.location}</li>
                <li>BIO: {userDetails.bio}</li>
            </ul>
        </div>
    );
};
export default UserDetails;