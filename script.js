let todoIdCounter = 3;

document.addEventListener('DOMContentLoaded', function() {
    const addBtn = document.getElementById('add-btn');
    const newTodoInput = document.getElementById('new-todo');
    const descriptionInput = document.getElementById('description');
    const todoList = document.getElementById('todo-list');
    
    addBtn.addEventListener('click', addTodo);
    
    newTodoInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTodo();
        }
    });
    
    todoList.addEventListener('click', function(e) {
        const todoItem = e.target.closest('.todo-item');
        if (!todoItem) return;
        
        if (e.target.classList.contains('delete-btn')) {
            deleteTodo(todoItem);
        } else if (e.target.classList.contains('todo-checkbox')) {
            return;
        } else if (e.target.closest('.todo-content')) {
            toggleDescription(todoItem);
        }
    });
    
    function addTodo() {
        const todoText = newTodoInput.value.trim();
        const todoDescription = descriptionInput.value.trim();
        
        if (!todoText) {
            return;
        }
        
        const todoItem = document.createElement('div');
        todoItem.className = 'todo-item';
        todoItem.setAttribute('data-id', todoIdCounter++);
        
        todoItem.innerHTML = `
            <div class="todo-content">
                <input type="checkbox" class="todo-checkbox">
                <span class="todo-text">${escapeHtml(todoText)}</span>
                <button class="delete-btn">delete</button>
            </div>
            <div class="todo-description hidden">${escapeHtml(todoDescription) || 'No description'}</div>
        `;
        
        todoList.appendChild(todoItem);
        
        newTodoInput.value = '';
        descriptionInput.value = '';
    }
    
    function deleteTodo(todoItem) {
        todoItem.remove();
    }
    
    function toggleDescription(todoItem) {
        const description = todoItem.querySelector('.todo-description');
        description.classList.toggle('hidden');
    }
    
    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
});