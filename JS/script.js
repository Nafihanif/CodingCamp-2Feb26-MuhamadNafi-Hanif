//temporary storage for todos items
let todos = [];

//function to add a new todo item
function addTodo() {
 const todoInput = document.getElementById('todo-Input');
 const todoDate= document.getElementById('todo-Date');

    // simple validation for empty input
    if (todoInput.value.trim() === '' || todoDate.value === '') {
    alert('Please enter a todo and select a date.');
    } else {
        // create a new todo object
    const newTodo ={
        text: todoInput.value.trim(),
        date: todoDate.value};

    // add the new todo to the todos array
    todos.push(newTodo);
    console.log('Todos added:', todos);

    // clear input fields after adding
    todoInput.value = '';
    todoDate.value = '';

    //render the updated todo list
    renderTodos();}

    }

//function to render todo items on the DOM
function renderTodos(){
    const todoList = document.getElementById('todo-list');

    //clear existing list
    todoList.innerHTML = '';

    //render each todo item
    todos.forEach((item,_) => {
        todoList.innerHTML += `
        <li>
        <p class="text-2xl">${item.text} - <span class="text-sm text-gray-500">${item.date}</span></p>
        <hr/>
        </li>
        `;
    });
    }

//function to delete all todo items
function deleteAllTodos() {
    todos= [];
    renderTodos();
}

//function to filter todo items (functionality to be implemented)
function filterTodos() {
    const keyword = prompt("Enter a task name to search:");
    
    if (keyword) {
        // Filters the 'todos' array based on the keyword (case-insensitive)
        const filteredResults = todos.filter(item => 
            item.text.toLowerCase().includes(keyword.toLowerCase())
        );
        
        // Render only the filtered items
        renderFilteredTodos(filteredResults);
    } else {
        // If the prompt is empty or canceled, show all tasks again
        renderTodos();
    }
}

// Helper function to display filtered results
function renderFilteredTodos(data) {
    const todoList = document.getElementById('todo-list'); // Ensure 'l' is lowercase
    todoList.innerHTML = ''; 

    data.forEach((item) => {
        todoList.innerHTML += `
            <li class="p-2 border-b">
                <p class="text-xl font-bold">${item.text}</p>
                <span class="text-sm text-gray-500">${item.date}</span>
            </li>`;
    });
}