let items = [];
let requests = [];

function login() {
  document.getElementById("auth").classList.add("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

function signup() {
  alert("Account created!");
}

function logout() {
  location.reload();
}

function showSection(id) {
  document.querySelectorAll("section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  document.getElementById("dashboard").classList.remove("hidden");
}

function addItem() {
  let item = {
    name: document.getElementById("itemName").value,
    desc: document.getElementById("itemDesc").value,
    price: document.getElementById("itemPrice").value,
    location: document.getElementById("itemLocation").value
  };

  items.push(item);
  displayItems();
  alert("Item added!");
}

function displayItems() {
  let container = document.getElementById("items");
  container.innerHTML = "";

  items.forEach((item, index) => {
    container.innerHTML += `
      <div>
        <h4>${item.name}</h4>
        <p>${item.desc}</p>
        <p>₱${item.price}</p>
        <button onclick="requestItem(${index})">Borrow</button>
      </div>
    `;
  });

  let myItems = document.getElementById("myItems");
  myItems.innerHTML = container.innerHTML;
}

function requestItem(index) {
  requests.push(items[index]);
  displayRequests();
  alert("Request sent!");
}

function displayRequests() {
  let container = document.getElementById("requestList");
  container.innerHTML = "";

  requests.forEach((req, index) => {
    container.innerHTML += `
      <div>
        <p>${req.name}</p>
        <button onclick="acceptRequest(${index})">Accept</button>
      </div>
    `;
  });
}

function acceptRequest(index) {
  document.getElementById("payment").classList.remove("hidden");
}

function pay() {
  document.getElementById("payment").classList.add("hidden");
  document.getElementById("receipt").classList.remove("hidden");
}