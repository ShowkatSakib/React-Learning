import React, { useContext } from 'react';
import { UserContext } from '../context/UserProvider'; // adjust path


const ChildC = () => {
    //step4: consume the value in the specific consumer/chlid
    const {user} = useContext(UserContext);
    return (
        <div>
            <h2>{user.name}</h2>
        </div>
    );
};

export default ChildC;