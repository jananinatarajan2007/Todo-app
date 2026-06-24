var input = document.querySelector(".input-section input");
var addBtn = document.querySelector(".input-section button");
var taskList = document.querySelector(".task-list");
var filterBtns = document.querySelectorAll(".filter-btn");
filterBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        var filterType = btn.getAttribute("data-filter");
        filterTasks(filterType);

    });

});

addBtn.addEventListener("click", function(){

    var text = input.value.trim();

    if(text === ""){
        alert("Enter a task");
        return;
    }

    createTask(text);
    input.value = "";
});

function createTask(text){

    var taskItem = document.createElement("div");
    taskItem.classList.add("task-item");

    taskItem.innerHTML = `
        <div class="left-section">
            <input type="checkbox">
            <div class="text-content">
                <h4>${text}</h4>
                
            </div>
        </div>

        <div class="right-section">
            <span class="status pending">Pending</span>
            <button class="delete-btn">🗑</button>
        </div>
    `;

    taskList.appendChild(taskItem);
     updateCount();

    // ✅ DELETE
    var deleteBtn = taskItem.querySelector(".delete-btn");
    deleteBtn.addEventListener("click", function(){
        taskItem.remove();
         updateCount();
    });

    // ✅ CHECKBOX
    var checkbox = taskItem.querySelector("input");
    var status = taskItem.querySelector(".status");

    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            status.textContent = "Completed";
            status.classList.remove("pending");
            status.classList.add("completed");
        }else{
            status.textContent = "Pending";
            status.classList.remove("completed");
            status.classList.add("pending");
        }
        updateCount();

    });
}
document.querySelectorAll(".task-item").forEach(function(taskItem){

    var checkbox = taskItem.querySelector("input");
    var status = taskItem.querySelector(".status");
        
    checkbox.addEventListener("change", function(){

        if(checkbox.checked){
            status.textContent = "Completed";
            status.classList.remove("pending");
            status.classList.add("completed");
        } else {
            status.textContent = "Pending";
            status.classList.remove("completed");
            status.classList.add("pending");
        }

    });
    updateCount();

});
document.querySelectorAll(".delete-btn").forEach(function(btn){

    btn.addEventListener("click", function(){
        btn.closest(".task-item").remove();
        updateCount();
    });

});
var clearBtn = document.querySelector(".clear-btn");

clearBtn.addEventListener("click", function(){

    var completedTasks = document.querySelectorAll(".status.completed");

    completedTasks.forEach(function(status){
        status.closest(".task-item").remove();
    });

    updateCount();
});

function filterTasks(type){

    var allTasks = document.querySelectorAll(".task-item");

    allTasks.forEach(function(task){

        var status = task.querySelector(".status");

        if(type === "all"){
            task.style.display = "flex";
        }
        else if(type === "pending"){
            if(status.classList.contains("pending")){
                task.style.display = "flex";
                
            } else {
                task.style.display = "none";
            }
        }
        else if(type === "completed"){
            if(status.classList.contains("completed")){
                task.style.display = "flex";
            } else {
                task.style.display = "none";
            }
        }

    });
}

function updateCount(){

    var allTasks = document.querySelectorAll(".task-item");
    var completedTasks = document.querySelectorAll(".status.completed");

    var total = allTasks.length;
    var completed = completedTasks.length;
    var pending = total - completed;

    document.getElementById("total").textContent = total;
    document.getElementById("completed").textContent = completed;
    document.getElementById("pending").textContent = pending;
}
