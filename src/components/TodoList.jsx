import { useState } from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onAdd, onToggle, onDelete }) => {
  const [newTodo, setNewTodo] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(newTodo);
    setNewTodo('');
  };

  return (
    <div className="todo-list-container">
      <form onSubmit={handleSubmit} className="add-form">
        <div className="add-form-row">
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Добавить новую задачу..."
            className="add-input"
          />
          <button 
            type="submit" 
            className="add-button"
            disabled={!newTodo.trim()}
          >
            Добавить
          </button>
        </div>
      </form>

      <div className="todos-container">
        {todos.length === 0 ? (
          <div className="empty-message">
            <p>Задачи не найдены!</p>
            <p>Добавьте новую задачу.</p>
          </div>
        ) : (
          todos.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default TodoList;