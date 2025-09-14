// Switch between sections
function showSection(sectionId) {
  document.querySelectorAll('.page').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(sectionId).classList.remove('hidden');
}

// ---------------- To-Do App ----------------
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const taskList = document.getElementById("taskList");

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;
    let btn = document.createElement("button");
    btn.textContent = "❌";
    btn.style.marginLeft = "10px";
    btn.onclick = () => { deleteTask(index); };
    li.appendChild(btn);
    taskList.appendChild(li);
  });
}
function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value.trim() !== "") {
    tasks.push(input.value);
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    renderTasks();
  }
}
function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}
renderTasks();

// ---------------- Product Listing ----------------
let products = [
  { name: "Laptop", category: "electronics", price: 600 },
  { name: "Headphones", category: "electronics", price: 50 },
  { name: "Shirt", category: "clothes", price: 20 },
  { name: "Jeans", category: "clothes", price: 40 },
];

function renderProducts(items) {
  const container = document.getElementById("productList");
  container.innerHTML = "";
  items.forEach(p => {
    let div = document.createElement("div");
    div.classList.add("product");
    div.innerHTML = <h4>${p.name}</h4><p>Category: ${p.category}</h4><p>Price: ${p.price}</p>;
    container.appendChild(div);
  });
}
function filterProducts() {
  const filter = document.getElementById("filter").value;
  let filtered = filter === "all" ? products : products.filter(p => p.category === filter);
  renderProducts(filtered);
}
function sortProducts() {
  const sort = document.getElementById("sort").value;
  let sorted = [...products].sort((a, b) => sort === "asc" ? a.price - b.price : b.price - a.price);
  renderProducts(sorted);
}
// initial render
renderProducts(products);