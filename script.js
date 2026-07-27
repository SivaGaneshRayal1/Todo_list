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

const taskform = document.getElementById("newtaskform");
const taskcontainer = document.getElementById("task-grid");
const taskoverlay = document.getElementById("newtaskoverlay");

taskform.addEventListener("submit", function (e) {
    e.preventDefault();
    const title = document.getElementById("tasktitle").value;
    const description = document.getElementById("taskdescription").value;
    const date = document.getElementById("taskdate").value;
    const time = document.getElementById("tasktime").value;

    const task = document.createElement("div");
    task.classList.add("task-card");

    task.innerHTML = `
        <div class="task-card-header">
            <h3>${title}</h3>
            <button class="delete-task-btn" onclick="this.closest('.task-card').remove()" title="Delete Task">×</button>
        </div>
        <p class="task-card-desc">${description || 'No description provided.'}</p>
        <div class="task-card-footer">
            <span class="task-meta-badge">📅 ${date}</span>
            <span class="task-meta-badge">⏰ ${time}</span>
        </div>
    `;

    taskcontainer.appendChild(task);
    taskoverlay.style.display = "none";
    taskform.reset();
});