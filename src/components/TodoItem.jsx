import { Link } from 'react-router-dom';
import '../styles/Todo.css';

const TodoItem = ({ todo, onToggle, onDelete }) => {
  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <div className="todo-checkbox">
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() => onToggle(todo.id)}
            id={`todo-${todo.id}`}
          />
          <label htmlFor={`todo-${todo.id}`}></label>
        </div>
        
        <div className="todo-text-wrapper">
          <Link to={`/edit/${todo.id}`} className="todo-text-link">
            <span className="todo-text">{todo.text}</span>
          </Link>
        </div>
      </div>

      <div className="todo-actions">
        <button 
          className="delete-btn"
          onClick={() => onDelete(todo.id)}
          title="Удалить задачу"
        >
          X
        </button>
      </div>
    </div>
  );
};

export default TodoItem;