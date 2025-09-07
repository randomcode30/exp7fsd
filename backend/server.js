const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');
const app = express();
const PORT = 5000;
const DATA_FILE = path.join(__dirname, 'data.json'); //double underscores (__)
app.use(cors());
app.use(express.json());
// Get todos
app.get('/todos', (req, res) => {
try {
const data = fs.readFileSync(DATA_FILE);
res.json(JSON.parse(data));
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to read todos.' });
}
});
// Add todo
app.post('/todos', (req, res) => {
try {
const todos = JSON.parse(fs.readFileSync(DATA_FILE));
const newTodo = { id: Date.now(), text: req.body.text };
todos.push(newTodo);
fs.writeFileSync(DATA_FILE, JSON.stringify(todos));
res.json(newTodo);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to add todo.' });
}
});
// Delete todo
app.delete('/todos/:id', (req, res) => {
try {
const todos = JSON.parse(fs.readFileSync(DATA_FILE));

const updatedTodos = todos.filter(todo => todo.id !== parseInt(req.params.id));
fs.writeFileSync(DATA_FILE, JSON.stringify(updatedTodos));
res.json({ success: true });
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Failed to delete todo.' });
}
});
app.listen(PORT, () => {
console.log(`Server running at http://localhost:${PORT}`); //back-quotes remember
});