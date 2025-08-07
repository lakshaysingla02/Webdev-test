// App.jsx
import React from 'react';
import UserList from './UserList';

const App = () => {
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Fetch Users Example</h1>
      <UserList />
    </div>
  );
};

export default App;
