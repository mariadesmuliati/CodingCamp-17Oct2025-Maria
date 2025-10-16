let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all"; // untuk melacak filter aktif

function addTask() {
  const taskInput = document.getElementById("todo-input");
  const dateInput = document.getElementById("date-input");

  const taskText = taskInput.value.trim();
  const taskDate = dateInput.value;

  if (taskText === "" || taskDate === "") return alert("Isi task dan tanggal terlebih dahulu!");

  const task = {
    text: taskText,
    date: taskDate,
    status: "pending"
  };

  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();

  taskInput.value = "";
  dateInput.value = "";
}

function renderTasks() {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  // Filter berdasarkan status
  let filteredTasks = tasks;
  if (currentFilter === "done") {
    filteredTasks = tasks.filter(t => t.status === "done");
  } else if (currentFilter === "pending") {
    filteredTasks = tasks.filter(t => t.status === "pending");
  }

  if (filteredTasks.length === 0) {
    list.innerHTML = `<tr><td colspan="4" class="text-center py-3">No task found</td></tr>`;
    return;
  }

  filteredTasks.forEach((task, index) => {
    const row = document.createElement("tr");
    row.classList.add("border-b", "border-gray-700");

    row.innerHTML = `
      <td class="py-2">${task.text}</td>
      <td class="py-2">${task.date}</td>
      <td class="py-2 capitalize">${task.status}</td>
      <td class="py-2">
        <button onclick="toggleStatus(${index})" class="bg-green-600 hover:bg-green-700 px-2 py-1 rounded-md text-sm">Toggle</button>
        <button onclick="deleteTask(${index})" class="bg-red-600 hover:bg-red-700 px-2 py-1 rounded-md text-sm">Delete</button>
      </td>
    `;
    list.appendChild(row);
  });
}

// 🔁 fungsi untuk mengganti filter saat tombol diklik
function cycleFilter() {
  if (currentFilter === "all") currentFilter = "pending";
  else if (currentFilter === "pending") currentFilter = "done";
  else currentFilter = "all";

  document.getElementById("filter-btn").textContent = `Filter: ${capitalize(currentFilter)}`;
  renderTasks();
}

// fungsi bantu agar huruf pertama kapital
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function toggleStatus(index) {
  tasks[index].status = tasks[index].status === "pending" ? "done" : "pending";
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

function deleteAllTasks() {
  tasks = [];
  localStorage.removeItem("tasks");
  renderTasks();
}

// Panggil saat pertama kali
renderTasks();
