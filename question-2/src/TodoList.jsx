import React from 'react';
import { useTasks } from './TaskContext';
import TaskItem from './TaskItem';

function TodoList() {
  const { tasks } = useTasks();

  if (tasks.length === 0) {
    return <p>No tasks added yet.</p>;
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem key={task.id} task={task} />
      ))}
    </div>
  );
}

export default TodoList;
