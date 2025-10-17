let addsection = document.getElementById("add_todo") 
let dispalysection = document.getElementById("display_todo")
//onclick for nav buttons

let taskStorage = []
//storage

function displayTodo() { //func for nav
    
    addsection.style.display = "block"
    dispalysection.style.display = "none"
}

function displayDisplay() { //func for nav
    addsection.style.display = "none"
    dispalysection.style.display = "block"
    displayList()
}

function addTask() { //func for adding items
    let task = document.getElementById("task").value.trim()
    let time = document.getElementById("time").value.trim()
    let desc = document.getElementById("description").value.trim()

    if(task === "" || time === "" || desc === ""){
        alert("Please Complete Your Inputs!!")
    } else {
        let newTask = {
            task: task,
            time: time,
            description: desc
        }

        taskStorage.push(newTask) //adding to the localstorage
        alert("Task Added Successfuly!") //alert the user

        console.log(taskStorage) //log the data

        //clear the input
        document.getElementById("task").value = ""
        document.getElementById("time").value = ""
        document.getElementById("description").value = ""
    }
}

function displayList() {
    let mainDiv = document.getElementById("task_list")
    let taskCount  = document.getElementById("number_task")

    taskCount.textContent = `${taskStorage.length} tasks`

    if(taskStorage.length === 0){
        mainDiv.innerHTML = `
            <div style="text-align: center; display:flex; flex-direction:column; align-items:center; align-self: center">
                <img src="img/list.png">
                <h3>No todos yet</h3>
                <p>Add your first task to get started!</p>
            </div>
        `
        return
    }

    mainDiv.innerHTML = "" //clear in load

    let sortedTasks = [...taskStorage].sort((a, b) => {
        return new Date(a.time) - new Date(b.time);
    });

    sortedTasks.forEach((i, index) => {
        let subDiv = document.createElement("div")
        subDiv.className = "item_container"

        subDiv.innerHTML = `
            <p style="font-weight:bold;">Task Todo: ${i.task} | Due Time: ${i.time}</p>
            <p>${i.description}</p>

            <button onclick="deleteTask(${index})" style="padding: .3rem 1rem; width:6rem; background-color: #5B2333; color:white; border:none; border-radius:.3rem; position:absolute; right: .5rem; bottom: .5rem; font-weight:bold;" >Delete</button>
        `
        
        mainDiv.appendChild(subDiv)
    })
}

function deleteTask(index) {
    taskStorage.splice(index)
    alert("Task Successfuly Deleted")
    displayList()
}