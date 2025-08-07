import React, { useState } from 'react';
import { useTasks } from './TaskContext';

function TaskItem({ task }) {
  const { dispatch } = useTasks();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);
  const [editedPriority, setEditedPriority] = useState(task.priority);

  const handleSave = () => {
    dispatch({
      type: 'EDIT_TASK',
      payload: {
        id: task.id,
        data: {
          title: editedTitle,
          description: editedDescription,
          priority: editedPriority
        }
      }
    });
    setIsEditing(false);
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      {isEditing ? (
        <>
          <input value={editedTitle} onChange={e => setEditedTitle(e.target.value)} />
          <input value={editedDescription} onChange={e => setEditedDescription(e.target.value)} />
          <select value={editedPriority} onChange={e => setEditedPriority(e.target.value)}>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          <h3 style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>
            {task.title} <span>({task.priority})</span>
          </h3>
          <p>{task.description}</p>
          <button onClick={() => dispatch({ type: 'TOGGLE_COMPLETE', payload: task.id })}>
            {task.completed ? 'Undo' : 'Complete'}
          </button>
          <button onClick={() => setIsEditing(true)}>Edit</button>
          <button onClick={() => dispatch({ type: 'DELETE_TASK', payload: task.id })}>Delete</button>
        </>
      )}
    </div>
  );
}

export default TaskItem;
