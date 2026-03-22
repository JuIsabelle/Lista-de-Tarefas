
const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');



function addTask() {
    const taskText = taskInput.value.trim(); 

    
    if (taskText === "") {
        alert("Por favor, digite uma tarefa!");
        return;
    }


    const li = document.createElement('li');

    
    const taskSpan = document.createElement('span');
    taskSpan.innerText = taskText;
    li.appendChild(taskSpan); 

    
    const checkBtn = document.createElement('button');
    checkBtn.innerText = '✓';
    checkBtn.classList.add('action-btn', 'check-btn');

    const deleteBtn = document.createElement('button');
    deleteBtn.innerText = 'X';
    deleteBtn.classList.add('action-btn', 'delete-btn');

    
    
    
    checkBtn.addEventListener('click', function() {
        li.classList.toggle('completed'); 
    });

    
    deleteBtn.addEventListener('click', function() {
        li.remove(); 
    });


   
    li.appendChild(checkBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    
    taskInput.value = "";
    taskInput.focus(); 
}



addBtn.addEventListener('click', addTask);


taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});