import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import TodoList from './components/TodoList';
import EditTodo from './components/EditTodo';
import FilterBar from './components/FilterBar';
import './styles/App.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    if (text.trim()) {
      const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false,
      };
      setTodos([newTodo, ...todos]);
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { 
        ...todo, 
        completed: !todo.completed,
      } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const updateTodo = (id, updatedData) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { 
        ...todo, 
        ...updatedData,
      } : todo
    ));
  };

  const getTodoById = (id) => {
    return todos.find(todo => todo.id === parseInt(id));
  };

  const getFilteredTodos = () => {
    let filtered = todos;

    switch (filter) {
      case 'active':
        filtered = filtered.filter(todo => !todo.completed);
        break;
      case 'completed':
        filtered = filtered.filter(todo => todo.completed);
        break;
      default:
        break;
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim();
      filtered = filtered.filter(todo => 
        todo.text.toLowerCase().includes(query)
      );
    }
    return filtered;
  };

  const totalTodos = todos.length;
  const completedTodos = todos.filter(t => t.completed).length;
  const activeTodos = totalTodos - completedTodos;

  return (
    <Router>
      <div className="app">
        <main className="app-main">
          <Routes>
            <Route path="/" element={
              <>
                <FilterBar
                  filter={filter}
                  setFilter={setFilter}
                  search={search}
                  setSearch={setSearch}
                  total={totalTodos}
                  completed={completedTodos}
                  active={activeTodos}
                />

                <TodoList
                  todos={getFilteredTodos()}
                  onAdd={addTodo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                />
              </>
            } />

            <Route path="/edit/:id" element={
              <EditTodo
                getTodoById={getTodoById}
                updateTodo={updateTodo}
              />
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;