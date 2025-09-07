import React, { useState, useEffect } from 'react';
import axios from 'axios';
const API = 'http://localhost:5000/todos';
function TodoApp() {
const [todos, setTodos] = useState([]);
const [input, setInput] = useState('');
// Fetch on load
useEffect(() => {
axios.get(API)
.then(res => setTodos(res.data))
.catch(err => console.error(err));

}, []);
const addTodo = () => {
if (!input.trim()) return;
axios.post(API, { text: input })
.then(res => setTodos([...todos, res.data]));
setInput('');
};
const deleteTodo = (id) => {
axios.delete(`${API}/${id}`)
.then(() => setTodos(todos.filter(todo => todo.id !== id)));
};
return (
<div style={{ textAlign: 'center', padding: '20px' }}>
<h2>Todo App (Persistent with JSON)</h2>
<input value={input} onChange={e => setInput(e.target.value)} />
<button onClick={addTodo}>Add</button>
<ul style={{ listStyle: 'none', padding: 0 }}>
{todos.map(todo => (
<li key={todo.id}>
{todo.text}
<button onClick={() => deleteTodo(todo.id)} style={{ marginLeft:
10 }}> </button>
</li>
))}
</ul>
</div>
);
}
export default TodoApp;