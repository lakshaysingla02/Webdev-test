// UserList.jsx
import React from 'react';
import useFetchUsers from './useFetchUsers';

const UserList = () => {
  const { data: users, loading, error } = useFetchUsers('https://jsonplaceholder.typicode.com/users');

  if (loading) {
    return <p>Loading users...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>Error: {error}</p>;
  }

  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map(user => (
          <li key={user.id}>
            {user.id}. {user.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
