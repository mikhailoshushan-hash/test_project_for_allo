import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTodosRequest } from './store/actions';
import TodoList from './components/TodoList';
import AddTodoForm from './components/AddTodoForm';
import './App.css';

function App() {
  const dispatch = useDispatch();
  const { todos, loading, error } = useSelector(state => state);

  useEffect(() => {
    dispatch(fetchTodosRequest());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">
          <h2>Завантаження завдань...</h2>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">
          <h2>Помилка завантаження</h2>
          <p>{error}</p>
          <button onClick={() => dispatch(fetchTodosRequest())}>
            Спробувати знову
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>📋 To Do List з віртуалізацією</h1>
        <p>Всього завдань: {todos.length}</p>
      </header>
      
      <main className="app-main">
        <AddTodoForm />
        <TodoList todos={todos} />
      </main>
    </div>
  );
}

export default App;
