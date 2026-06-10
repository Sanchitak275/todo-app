let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "dashboard";

let currentEditIndex = null;

/* SAVE TASKS */

function saveTasks(){

  localStorage.setItem(
    "tasks",
    JSON.stringify(tasks)
  );
}

/* GREETING */

function updateGreeting(){

  const hour = new Date().getHours();

  const username =
    localStorage.getItem("tasknovaUsername");

  let greeting = "";

  if(hour >= 4 && hour < 12){

    greeting = "Good Morning";

  }else if(hour >= 12 && hour < 17){

    greeting = "Good Afternoon";

  }else if(hour >= 17 && hour < 20){

    greeting = "Good Evening";

  }else{

    greeting = "Good Night";
  }

  if(username){

    const formattedName =
      username
      .toLowerCase()
      .split(" ")
      .map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
      )
      .join(" ");

    document.getElementById("greeting").innerHTML =
    `${greeting}, <span class="userName">${formattedName} 👋</span>`;

  }else{

    document.getElementById("greeting").innerText =
    greeting;
  }
}

/* SAVE USERNAME */

function saveUsername(){

  const username =
    document.getElementById("usernameInput").value
    .toLowerCase()
    .split(" ")
    .map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join(" ");

  if(username.trim() === ""){

    alert("Please enter your name");
    return;
  }

  localStorage.setItem(
    "tasknovaUsername",
    username
  );

  document.getElementById("profileName").innerText =
    username;

  document.getElementById("profileLetter").innerText =
    username.charAt(0).toUpperCase();

  document.getElementById("namePopup").style.display =
    "none";

  updateGreeting();
}

/* ADD TASK */

function addTask(){

  const taskInput =
    document.getElementById("taskInput");

  const taskDate =
    document.getElementById("taskDate");

  const taskTime =
    document.getElementById("taskTime");

  if(taskInput.value.trim() === ""){

    alert("Please enter a task");
    return;
  }

  tasks.push({

    text:taskInput.value,

    completed:false,

    important:false,

    date:taskDate.value || "No Date",

    time:taskTime.value || "No Time"

  });

  taskInput.value = "";

  taskDate.value = "";

  taskTime.value = "";

  saveTasks();

  renderTasks();
}

/* RENDER TASKS */

function renderTasks(){

  const container =
    document.getElementById("taskContainer");

  const emptyBox =
    document.getElementById("emptyBox");

  const search =
    document.getElementById("searchInput")
    .value
    .toLowerCase();

  container.innerHTML = "";

  let filteredTasks = tasks;

  if(currentFilter === "completed"){

    filteredTasks =
      tasks.filter(task => task.completed);

  }else if(currentFilter === "pending"){

    filteredTasks =
      tasks.filter(task => !task.completed);

  }else if(currentFilter === "important"){

    filteredTasks =
      tasks.filter(task => task.important);

  }else if(currentFilter === "dashboard"){

    filteredTasks =
      tasks.slice(0,5);
  }

  filteredTasks =
    filteredTasks.filter(task =>
      task.text.toLowerCase().includes(search)
    );

  if(filteredTasks.length === 0){

    emptyBox.style.display = "flex";

  }else{

    emptyBox.style.display = "none";
  }

  filteredTasks.forEach((task,index)=>{

    const realIndex =
      tasks.indexOf(task);

    container.innerHTML += `

      <div class="task">

        <div class="left">

          <input
          type="checkbox"
          ${task.completed ? "checked" : ""}
          onchange="toggleTask(${realIndex})"
          >

          <div class="taskInfo">

            <h3 class="${
              task.completed ? 'completedTask' : ''
            }">

              ${task.text}

            </h3>

            <p>
              📅 ${task.date}
              &nbsp;&nbsp;
              ⏰ ${task.time}
            </p>

          </div>

        </div>

        <div class="right">

          <button
          class="starBtn"
          onclick="toggleImportant(${realIndex})"
          >

            ${
              task.important ? "⭐" : "☆"
            }

          </button>

          <span class="status ${
            task.completed
            ? 'completed'
            : 'pending'
          }">

            ${
              task.completed
              ? 'Completed'
              : 'Pending'
            }

          </span>

          <button
          class="editBtn"
          onclick="openEditModal(${realIndex})"
          >
            Edit
          </button>

          <button
          class="deleteBtn"
          onclick="deleteTask(${realIndex})"
          >
            Delete
          </button>

        </div>

      </div>

    `;
  });

  /* COUNTS */

  document.getElementById("totalTasks").innerText =
    tasks.length;

  document.getElementById("completedTasks").innerText =
    tasks.filter(task => task.completed).length;

  document.getElementById("pendingTasks").innerText =
    tasks.filter(task => !task.completed).length;

  const todayDate =
    new Date().toISOString().split("T")[0];

  document.getElementById("todayTasks").innerText =
    tasks.filter(task =>
      task.date === todayDate
    ).length;
}

/* TOGGLE COMPLETE */

function toggleTask(index){

  tasks[index].completed =
    !tasks[index].completed;

  saveTasks();

  renderTasks();
}

/* IMPORTANT */

function toggleImportant(index){

  tasks[index].important =
    !tasks[index].important;

  saveTasks();

  renderTasks();
}

/* DELETE */

function deleteTask(index){

  tasks.splice(index,1);

  saveTasks();

  renderTasks();
}

/* EDIT */

function openEditModal(index){

  currentEditIndex = index;

  document.getElementById("editTaskInput").value =
    tasks[index].text;

  document.getElementById("editTaskDate").value =
    tasks[index].date;

  document.getElementById("editTaskTime").value =
    tasks[index].time;

  document.getElementById("editModal").style.display =
    "flex";
}

/* CLOSE MODAL */

function closeModal(){

  document.getElementById("editModal").style.display =
    "none";
}

/* SAVE EDIT */

function saveEdit(){

  tasks[currentEditIndex].text =
    document.getElementById("editTaskInput").value;

  tasks[currentEditIndex].date =
    document.getElementById("editTaskDate").value;

  tasks[currentEditIndex].time =
    document.getElementById("editTaskTime").value;

  saveTasks();

  renderTasks();

  closeModal();
}

/* FILTER */

function filterTasks(type,element){

  currentFilter = type;

  document.querySelectorAll(".menu div")
  .forEach(btn=>{

    btn.classList.remove("activeMenu");

  });

  element.classList.add("activeMenu");

  renderTasks();
}

/* DASHBOARD */

function showDashboard(element){

  currentFilter = "dashboard";

  document.querySelectorAll(".menu div")
  .forEach(btn=>{

    btn.classList.remove("activeMenu");

  });

  element.classList.add("activeMenu");

  renderTasks();
}

/* DARK LIGHT MODE */

function toggleMode(){

  const app =
    document.getElementById("app");

  const btn =
    document.getElementById("modeBtn");

  app.classList.toggle("lightMode");

  if(app.classList.contains("lightMode")){

    btn.innerHTML =
      "🌙 Dark Mode";

  }else{

    btn.innerHTML =
      "☀️ Light Mode";
  }
}

/* PROFILE MENU */

function toggleProfileMenu(){

  const menu =
    document.getElementById("profileMenu");

  if(menu.style.display === "flex"){

    menu.style.display = "none";

  }else{

    menu.style.display = "flex";
  }
}

/* CHANGE NAME */

function changeName(){

  const newName =
    prompt("Enter your new name");

  if(newName && newName.trim() !== ""){

    const formattedName =
      newName
      .toLowerCase()
      .split(" ")
      .map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
      )
      .join(" ");

    localStorage.setItem(
      "tasknovaUsername",
      formattedName
    );

    document.getElementById(
      "profileName"
    ).innerText =
      formattedName;

    document.getElementById(
      "profileLetter"
    ).innerText =
      formattedName.charAt(0).toUpperCase();

    updateGreeting();
  }
}

/* CLEAR ALL TASKS */

function clearAllTasks(){

  const confirmDelete =
    confirm("Delete all tasks?");

  if(confirmDelete){

    tasks = [];

    saveTasks();

    renderTasks();

    document.getElementById(
      "profileMenu"
    ).style.display =
      "none";
  }
}

/* CLOSE MENU */

window.addEventListener("click",function(e){

  const profile =
    document.querySelector(".profile");

  const menu =
    document.getElementById("profileMenu");

  if(
    !profile.contains(e.target) &&
    !menu.contains(e.target)
  ){

    menu.style.display = "none";
  }
});

/* WINDOW LOAD */

window.onload = function(){

  const savedName =
    localStorage.getItem("tasknovaUsername");

  if(savedName){

    document.getElementById("profileName").innerText =
      savedName;

    document.getElementById("profileLetter").innerText =
      savedName.charAt(0).toUpperCase();

    document.getElementById("namePopup").style.display =
      "none";

  }else{

    document.getElementById("namePopup").style.display =
      "flex";
  }

  updateGreeting();

  renderTasks();
}
/* PROFILE MENU */

function toggleProfileMenu(){

  const menu =
    document.getElementById("profileMenu");

  if(menu.style.display === "flex"){

    menu.style.display = "none";

  }else{

    menu.style.display = "flex";
  }
}

/* CHANGE NAME */

function changeName(){

  const newName =
    prompt("Enter your new name");

  if(newName && newName.trim() !== ""){

    const formattedName =
      newName
      .toLowerCase()
      .split(" ")
      .map(word =>
        word.charAt(0).toUpperCase() +
        word.slice(1)
      )
      .join(" ");

    localStorage.setItem(
      "tasknovaUsername",
      formattedName
    );

    document.getElementById(
      "profileName"
    ).innerText =
      formattedName;

    document.getElementById(
      "profileLetter"
    ).innerText =
      formattedName.charAt(0).toUpperCase();

    updateGreeting();
  }
}

/* STATS */

function showStats(){

  const total =
    tasks.length;

  const completed =
    tasks.filter(task =>
      task.completed
    ).length;

  const important =
    tasks.filter(task =>
      task.important
    ).length;

  const todayDate =
    new Date().toISOString().split("T")[0];

  const todayTasks =
    tasks.filter(task =>
      task.date === todayDate
    ).length;

  const completionRate =
    total === 0
    ? 0
    : Math.round((completed / total) * 100);

  const statsBox =
    document.createElement("div");

  statsBox.className =
    "statsPopup";

  statsBox.innerHTML = `

    <div class="statsContent">

      <h2>
        📊 Productivity Insights
      </h2>

      <div class="insightRow">

        <span>
          Completion Rate
        </span>

        <strong>
          ${completionRate}%
        </strong>

      </div>

      <div class="progressBar">

        <div
        class="progressFill"
        style="
        width:${completionRate}%
        ">
        </div>

      </div>

      <div class="statsMiniGrid">

        <div class="miniCard">

          <h3>
            ⭐ ${important}
          </h3>

          <p>
            Important
          </p>

        </div>

        <div class="miniCard">

          <h3>
            📅 ${todayTasks}
          </h3>

          <p>
            Today's
          </p>

        </div>

        <div class="miniCard">

          <h3>
            ✅ ${completed}
          </h3>

          <p>
            Completed
          </p>

        </div>

      </div>

      <div class="motivationLine">

        ${
          completionRate >= 70
          ? "You're doing amazing ✨"
          : "Keep going, you're improving 🚀"
        }

      </div>

      <button onclick="closeStatsPopup()">
        Close
      </button>

    </div>

  `;

  document.body.appendChild(
    statsBox
  );
}

/* CLOSE POPUP */

function closeStatsPopup(){

  document.querySelector(
    ".statsPopup"
  ).remove();
}

/* MOTIVATION */

function showMotivation(){

  const quotes = [

    "Small progress is still progress ✨",

    "Discipline beats motivation 💜",

    "One task at a time 🚀",

    "Your future self will thank you 🌸"

  ];

  const randomQuote =
    quotes[
      Math.floor(Math.random() * quotes.length)
    ];

  alert(randomQuote);
}

/* CLEAR TASKS */

function clearAllTasks(){

  const confirmDelete =
    confirm("Delete all tasks?");

  if(confirmDelete){

    tasks = [];

    saveTasks();

    renderTasks();

    document.getElementById(
      "profileMenu"
    ).style.display =
      "none";
  }
}

/* CLOSE MENU */

window.addEventListener("click",function(e){

  const profile =
    document.querySelector(".profile");

  const menu =
    document.getElementById("profileMenu");

  if(
    !profile.contains(e.target) &&
    !menu.contains(e.target)
  ){

    menu.style.display = "none";
  }
});