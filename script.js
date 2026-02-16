const input = document.querySelector('#taskInput');
const addBtn = document.querySelector('#addBtn');
const taskList = document.querySelector('#taskList');

addBtn.addEventListener('click', function (){

    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElement('li');
    li.innerText = taskText;

    li.addEventListener('click', function () {
        li.classList.toggle('completed');
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'delete';

    deleteBtn.addEventListener('click', function (){
        li.remove();
    });

    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    input.value = "";
});
