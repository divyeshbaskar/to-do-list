let tasks = [];
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click',createTask);
function createTask(){
    const title= taskInput.value.trim();
    if (title === '') {
        alert('enter a task');
        return;}
    const task = {
        id: Date.now(),
        title: title,
        completed: false
    };
    tasks.push(task);
    taskInput.value='';
    renderTasks();
}

function renderTasks(){
    taskList.innerHTML='';
    tasks.forEach(task=>{
        const li = document.createElement('li');
        if (task.completed){
            li.classList.add('completed');
        }

        li.innerHTML=`
        <span>${task.title}</span>
        <div class='actions'>
        <button onclick='updateTask(${task.id})'>Edit</button>
        <button onclick='toggleTask(${task.id})'>Done</button>
        <button onclick='deleteTask(${task.id})'>Delete</button>
        </div>
        `;
        taskList.appendChild(li);
        
    });
}

function updateTask(id){
    const task = tasks.find(task => task.id === id);
    const newTitle = prompt('edit task', task.title);
    if (newTitle === null)return;
    task.title = newTitle;
    renderTasks();
}

function toggleTask(id){

    const task = tasks.find(task => task.id === id);

    task.completed = !task.completed;

    renderTasks();

}

function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}