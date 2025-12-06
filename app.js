const todoForm = document.querySelector('form');
const todoInput = document.getElementById('todo-input');
const todoListUl = document.getElementById('todo-list');

let allTodos = loadTodos();
updateTodoList();

todoForm.addEventListener('submit', function(event) {
    event.preventDefault();
    addTodo();
});

function addTodo() {
    const todoText = todoInput.value.trim();
    if(todoText.length > 0) {
        const todoObject = {
            text: todoText,
            completed: false

        };
        allTodos.push(todoObject);
        updateTodoList();
        saveTodos();
        todoInput.value = '';
    }

}
function updateTodoList() {
    todoListUl.innerHTML = '';
    allTodos.forEach(function(todo, index) {
        todoItem = createTodoItem(todo, index);
        todoListUl.append(todoItem);
    });
}
function createTodoItem(todo, index) {
    const todoId = "todo-" + index;
    const todoLI = document.createElement('li');
    const todoText = todo.text;
    todoLI.className = 'todo';
    todoLI.innerHTML = `
                <input type="checkbox" id="${todoId}" />
                <label for="${todoId}" class="custome-checkbox">
                <span class="material-symbols-outlined">
                    check
                </span>
                </label>
                <label for="${todoId}" class="todo-text">
                    ${todoText}
                </label>
                <button class="delete-button">
                <span class="material-symbols-outlined">
                    delete
                </span>
                </button>
    `
    const deleteButton = todoLI.querySelector('.delete-button');
    deleteButton.addEventListener('click',()=> {
        deleteTodoItem(index);
    } )
    const checkbox = todoLI.querySelector('input');
    checkbox.addEventListener('change', ()=> {
        allTodos[index].completed = checkbox.checked;
        saveTodos();
    });
    checkbox.checked = todo.completed;
    return todoLI;
}
function deleteTodoItem(index) {
    allTodos = allTodos.filter((_, i) => i !== index);
    saveTodos();
    updateTodoList();
}
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(allTodos));
}
function loadTodos() {
    const todos = localStorage.getItem('todos') || '[]';
    return JSON.parse(todos);
}