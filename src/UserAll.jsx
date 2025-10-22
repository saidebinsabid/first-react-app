import React, { useEffect, useState } from 'react';

const UserAll = () => {
    const [users, setUser] = useState([]);
    useEffect(()=>{
        fetch('https://jsonplaceholder.typicode.com/users').then(res => res.json()).then(data => setUser(data))
    }, [])
    return (
        <div>
            <h4>Total User: {users.length}</h4>
            <ol>
                {users.map(user => <li key={user.id}>
                    {user.name}
                </li>)}
            </ol>
        </div>
    );
};

export default UserAll;