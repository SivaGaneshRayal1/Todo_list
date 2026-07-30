function opensidebar() {
    document.getElementById("sidebar").style.width = "250px";
}
function closesidebar() {
    document.getElementById("sidebar").style.width = "0px";
}
function opennewtaskform() {
    document.getElementById("newtaskoverlay").style.display = "flex";
}
function closenewtaskform() {
    document.getElementById("newtaskoverlay").style.display = "none";
}


const tasksArray = JSON.parse(localStorage.getItem("tasks")) || [];


function Task(title, description, date, time) {
    this.title = title;
    this.description = description;
    this.date = date;
    this.time = time;
    this.completed = false;
}

const taskform = document.getElementById("newtaskform");
const taskcontainer = document.getElementById("task-grid");
const taskoverlay = document.getElementById("newtaskoverlay");


taskform.addEventListener("submit", function (e) {

    e.preventDefault();
    const title = document.getElementById("tasktitle").value;
    const description = document.getElementById("taskdescription").value;
    const date = document.getElementById("taskdate").value;
    const time = document.getElementById("tasktime").value;

    const newtask = new Task(title, description, date, time);

    tasksArray.push(newtask);
    localStorage.setItem("tasks", JSON.stringify(tasksArray));

    displaytasks();
    
    taskoverlay.style.display = "none";
    taskform.reset();

});

function displaytasks() {

    taskcontainer.innerHTML = "";

    for (let ele of tasksArray) {

        const taskelement = document.createElement("div");

        taskelement.classList.add("task-card");

        taskelement.innerHTML = `
            <div class="task-card-header">
                <h3>${ele.title}</h3>
                <button class="delete-task-btn" onclick="this.closest('.task-card').remove()" title="Delete Task">×</button>
            </div>
            <p class="task-card-desc">${ele.description || 'No description provided.'}</p>
            <div class="task-card-footer">
                <span class="task-meta-badge">📅 ${ele.date}</span>
                <span class="task-meta-badge">⏰ ${ele.time}</span>
            </div>
        `;
        
        taskcontainer.appendChild(taskelement);
    }
}
displaytasks();