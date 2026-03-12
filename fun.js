const username = "admin"
const password = "1234"

function login(){

let user = document.getElementById("user").value
let pass = document.getElementById("pass").value

if(user === username && pass === password){

localStorage.setItem("login","true")

document.getElementById("loginPage").style.display="none"
document.getElementById("app").style.display="block"

loadTasks()

}else{

document.getElementById("error").innerText="Invalid Login"

}

}

function logout(){

localStorage.removeItem("login")
location.reload()

}

function addTask(){

let input = document.getElementById("taskInput")

if(input.value==="") return

let li = document.createElement("li")

li.innerHTML = `
<span onclick="toggleTask(this)">${input.value}</span>
<div>
<button onclick="editTask(this)">Edit</button>
<button onclick="deleteTask(this)">Delete</button>
</div>
`

document.getElementById("taskList").appendChild(li)

input.value=""

saveTasks()

}

function toggleTask(el){

el.classList.toggle("completed")

saveTasks()

}

function deleteTask(btn){

btn.parentElement.parentElement.remove()

saveTasks()

}

function editTask(btn){

let span = btn.parentElement.parentElement.querySelector("span")

let newTask = prompt("Edit task", span.innerText)

if(newTask){
span.innerText=newTask
saveTasks()
}

}

function saveTasks(){

localStorage.setItem("tasks",
document.getElementById("taskList").innerHTML)

}

function loadTasks(){

let data = localStorage.getItem("tasks")

if(data){
document.getElementById("taskList").innerHTML=data
}

}

if(localStorage.getItem("login") === "true"){

document.getElementById("loginPage").style.display="none"
document.getElementById("app").style.display="block"

loadTasks()

}