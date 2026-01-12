let currentUser = null;

// Function to show/hide UI elements
function showRegisterForm() {
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('register-form').style.display = 'block';
}

function showLoginForm() {
  document.getElementById('register-form').style.display = 'none';
  document.getElementById('login-form').style.display = 'block';
}

function showApp() {
  document.getElementById('auth-container').style.display = 'none';
  document.getElementById('app-container').style.display = 'block';
}

function showAuth() {
  document.getElementById('app-container').style.display = 'none';
  document.getElementById('auth-container').style.display = 'block';
}

// User Management
function register() {
  const username = document.getElementById('register-username').value;
  const password = document.getElementById('register-password').value;

  if (username && password) {
    let users = JSON.parse(localStorage.getItem('users')) || {};
    if (users[username]) {
      alert('Username already exists!');
    } else {
      users[username] = { password: password };
      localStorage.setItem('users', JSON.stringify(users));
      alert('Registration successful! Please login.');
      showLoginForm();
    }
  } else {
    alert('Please enter a username and password.');
  }
}

function login() {
  const username = document.getElementById('login-username').value;
  const password = document.getElementById('login-password').value;
  const users = JSON.parse(localStorage.getItem('users')) || {};

  if (users[username] && users[username].password === password) {
    currentUser = username;
    sessionStorage.setItem('currentUser', currentUser);
    document.getElementById('welcome-message').textContent = `Welcome, ${currentUser}!`;
    showApp();
    renderTasks();
  } else {
    alert('Invalid username or password.');
  }
}

function logout() {
  currentUser = null;
  sessionStorage.removeItem('currentUser');
  showAuth();
}

// Task Management
function getTasks() {
  return JSON.parse(localStorage.getItem(`tasks_${currentUser}`)) || [];
}

function saveTasks(tasks) {
  localStorage.setItem(`tasks_${currentUser}`, JSON.stringify(tasks));
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';
  const tasks = getTasks();

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.textContent = task.text;
    if (task.completed) {
      li.classList.add('completed');
    }

    li.addEventListener('click', () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks(tasks);
      renderTasks();
    });

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'edit-btn';
    editBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      editTask(index);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      deleteTask(index);
    });

    const buttonsDiv = document.createElement('div');
    buttonsDiv.appendChild(editBtn);
    buttonsDiv.appendChild(deleteBtn);
    li.appendChild(buttonsDiv);
    taskList.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById('taskInput');
  const text = taskInput.value.trim();
  if (text !== '') {
    const tasks = getTasks();
    tasks.push({ text: text, completed: false });
    saveTasks(tasks);
    taskInput.value = '';
    renderTasks();
  }
}

function deleteTask(index) {
  const tasks = getTasks();
  tasks.splice(index, 1);
  saveTasks(tasks);
  renderTasks();
}

function editTask(index) {
  const tasks = getTasks();
  const newText = prompt('Edit task:', tasks[index].text);
  if (newText !== null && newText.trim() !== '') {
    tasks[index].text = newText.trim();
    saveTasks(tasks);
    renderTasks();
  }
}

// Initial setup
window.onload = function() {
  currentUser = sessionStorage.getItem('currentUser');
  if (currentUser) {
    document.getElementById('welcome-message').textContent = `Welcome, ${currentUser}!`;
    showApp();
    renderTasks();
  } else {
    showAuth();
  }
};
