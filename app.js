const StorageService = {
  STORAGE_KEY: 'todos',
  load() {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('StorageService.load error:', e);
      return [];
    }
  },
  save(todos) {
    try {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(todos));
    } catch (e) {
      console.error('StorageService.save error:', e);
    }
  }
};

const TodoStore = {
  todos: [],
  init(todos) {
    this.todos = todos;
  },
  add(title) {
    const todo = {
      id: Date.now().toString(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    this.todos.push(todo);
  },
  toggle(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) todo.completed = !todo.completed;
  },
  remove(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  },
  getAll() {
    return this.todos;
  },
  getActive() {
    return this.todos.filter(t => !t.completed);
  },
  getCompleted() {
    return this.todos.filter(t => t.completed);
  }
};

const TodoRenderer = {
  render(todos) {
    const list = document.getElementById('todo-list');
    const emptyMessage = document.getElementById('empty-message');

    list.innerHTML = '';

    if (todos.length === 0) {
      emptyMessage.style.display = 'block';
      return;
    }

    emptyMessage.style.display = 'none';

    const active = todos.filter(t => !t.completed);
    const completed = todos.filter(t => t.completed);

    active.forEach(todo => list.appendChild(this._createItem(todo)));

    if (completed.length > 0) {
      const separator = document.createElement('li');
      separator.className = 'completed-separator';
      list.appendChild(separator);
      completed.forEach(todo => list.appendChild(this._createItem(todo)));
    }
  },

  _createItem(todo) {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.dataset.id = todo.id;

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = todo.title;

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.dataset.id = todo.id;
    deleteBtn.textContent = '削除';

    li.appendChild(checkbox);
    li.appendChild(title);
    li.appendChild(deleteBtn);

    return li;
  }
};

const TodoApp = {
  init() {
    const todos = StorageService.load();
    TodoStore.init(todos);
    TodoRenderer.render(TodoStore.getAll());

    document.getElementById('add-btn').addEventListener('click', () => this._handleAdd());

    document.getElementById('todo-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this._handleAdd();
    });

    document.getElementById('todo-list').addEventListener('click', (e) => {
      if (e.target.type === 'checkbox') {
        this._handleToggle(e.target.dataset.id);
      } else if (e.target.classList.contains('delete-btn')) {
        this._handleRemove(e.target.dataset.id);
      }
    });
  },

  _handleAdd() {
    const input = document.getElementById('todo-input');
    const title = input.value.trim();
    if (!title) return;
    TodoStore.add(title);
    StorageService.save(TodoStore.getAll());
    TodoRenderer.render(TodoStore.getAll());
    input.value = '';
  },

  _handleToggle(id) {
    TodoStore.toggle(id);
    StorageService.save(TodoStore.getAll());
    TodoRenderer.render(TodoStore.getAll());
  },

  _handleRemove(id) {
    TodoStore.remove(id);
    StorageService.save(TodoStore.getAll());
    TodoRenderer.render(TodoStore.getAll());
  }
};

document.addEventListener('DOMContentLoaded', () => TodoApp.init());
