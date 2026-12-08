const tasks = [
  {
    name: "Do the Dishes",
    due_date: '2026/05/02'
  },
  {
    name: "Clean the Rooms",
    due_date: '2026/05/02'

  }]

displayTasks()

function displayTasks(){
let todo_tasks = '';
tasks.forEach((task, index) => {
  const { name, due_date } = task;
  const html = `<p>${name}: ${due_date}</p> 
<button onclick="tasks.splice(${index}, 1);
  displayTasks()"
  >Delete</button>
  </p>`;
  todo_tasks += html;
})


  document.querySelector('.display').innerHTML = todo_tasks;

}

function add_the_task(){
  const user_input = document.querySelector(".User_input");
  const user_input_value = user_input.value;
  const due_date = document.querySelector(".Date_input");
  const date = due_date.value;
  tasks.push({
    name: user_input_value,
    due_date: date
  });
  user_input.value = "";
  displayTasks();
}

document.body.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    add_the_task();
  }
})

