// Select DOM elements
const input = document.getElementById('todo-input');
const addbtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const searchInput = document.getElementById('search-input');
const clearCompletedBtn = document.getElementById('clear-completed');
const themeToggle = document.getElementById('theme-toggle');

// Try to load saved todos
const saved = localStorage.getItem('todos');
const todos = saved ? JSON.parse(saved) : [];

// Save todos to localStorage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}

// Create todo element
function createTodoNode(todo, index) {
  const li = document.createElement('li');

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = !!todo.completed;
  checkbox.addEventListener('change', () => {
    todo.completed = checkbox.checked;
    render();
    saveTodos();
  });

  const textspan = document.createElement('span');
  textspan.textContent = todo.text;
  if (todo.completed) textspan.style.textDecoration = 'line-through';

  textspan.addEventListener('dblclick', () => {
    const newText = prompt('Edit todo', todo.text);
    if (newText !== null && newText.trim() !== '') {
      todo.text = newText.trim();
      render();
      saveTodos();
    }
  });

  const delbtn = document.createElement('button');
  delbtn.textContent = 'Delete';
  delbtn.addEventListener('click', () => {
    todos.splice(index, 1);
    render();
    saveTodos();
  });

  li.appendChild(checkbox);
  li.appendChild(textspan);
  li.appendChild(delbtn);
  return li;
}

// Render todos
function render(filterText = '') {
  list.innerHTML = '';
  todos.forEach((todo, index) => {
    if (todo.text.toLowerCase().includes(filterText.toLowerCase())) {
      const node = createTodoNode(todo, index);
      list.appendChild(node);
    }
  });
}

// Add new todo
function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, completed: false });
  input.value = '';
  render();
  saveTodos();
}

// Event listeners
addbtn.addEventListener('click', addTodo);
input.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTodo();
});

searchInput.addEventListener('input', e => {
  render(e.target.value);
});

clearCompletedBtn.addEventListener('click', () => {
  for (let i = todos.length - 1; i >= 0; i--) {
    if (todos[i].completed) todos.splice(i, 1);
  }
  render();
  saveTodos();
});

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Initial render
render();
