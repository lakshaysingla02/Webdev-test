import React from 'react';
import { TaskProvider } from './TaskContext';
import TodoList from './TodoList';
import AddTaskForm from './AddTaskForm';

function App() {
  return (
    <TaskProvider>
      <div className="app-container">
        <h1>📝 React To-Do List</h1>
        <AddTaskForm />
        <TodoList />
      </div>
    </TaskProvider>
  );
}

export default App;
