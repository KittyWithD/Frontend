import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../styles/EditTodo.css';

const EditTodo = ({ getTodoById, updateTodo }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [todo, setTodo] = useState(null);
  const [text, setText] = useState('');
  const [completed, setCompleted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const foundTodo = getTodoById(id);
    if (foundTodo) {
      setTodo(foundTodo);
      setText(foundTodo.text);
      setCompleted(foundTodo.completed);
    } else {
      setError('Задача не найдена');
    }
  }, [id, getTodoById]);

  const handleSave = () => {
    if (!text.trim()) {
      setError('Текст задачи не может быть пустым');
      return;
    }

    setIsSaving(true);
    setError('');

    updateTodo(parseInt(id), {
      text: text.trim(),
      completed: completed
    });
    navigate('/');
  };

  const handleCancel = () => {
    navigate('/');
  };

  if (error) {
    return (
      <div className="edit-container">
        <div className="error-state">
          <h2>Ошибка</h2>
          <p>{error}</p>
          <button onClick={() => navigate('/')} className="back-btn">
            ← Вернуться к списку
          </button>
        </div>
      </div>
    );
  }

  if (!todo) {
    return (
      <div className="edit-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Загрузка задачи...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="edit-container">
      <div className="edit-header">
        <button onClick={handleCancel} className="back-button">
          ← Назад
        </button>
        <h2>Редактирование задачи</h2>
        <button 
          onClick={handleSave} 
          className="save-button"
          disabled={isSaving || !text.trim()}
        >
          {isSaving ? 'Сохранение...' : 'Сохранить'}
        </button>
      </div>

      <div className="edit-form">
        <div className="form-group">
          <label htmlFor="todo-text" className="form-label">
            Текст задачи
          </label>
          <textarea
            id="todo-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={`text-input ${error ? 'error' : ''}`}
            rows="4"
            placeholder="Введите текст задачи..."
            autoFocus
          />
          {error && <p className="error-message">{error}</p>}
          <div className="char-counter">
            Символов: {text.length} {text.length > 500 ? '(максимум 500)' : ''}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditTodo;