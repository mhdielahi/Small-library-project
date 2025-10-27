let result;

const input1 = document.querySelector("#add-book input");
const adbtn = document.querySelector("#add-book .button");
const ul1 = document.querySelector("ul");
const checkBox = document.querySelector("#hide input");
const searchBox = document.querySelector("#search-books input");

const spandelete = `<span class="delete">حذف</span>`;
adbtn.addEventListener("click", (e) => {
  if (input1.value !== "") {
    storeToLocalStorage(input1.value);
    const spanName = document.createElement("span");
    spanName.className = "name";
    spanName.textContent = input1.value;

    const li = document.createElement("li");
    li.appendChild(spanName);
    li.innerHTML += spandelete;

    ul1.appendChild(li);
    input1.value = "";
    e.preventDefault();
  }
});

ul1.addEventListener("click", (e) => {
  if (e.target.className === "delete") {
    e.target.parentElement.remove();
    removeFromeLocalStorage(e.target.parentElement.children[0].textContent);
  }
});

function removeFromeLocalStorage(task) {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = localStorage.getItem("tasks").split(",");
  }
  for (let i = 0; i < tasks.length; i++) {
    if (tasks[i] === task) {
      tasks.splice(i, 1);
    }
  }

  if (tasks.length === 0) {
    localStorage.clear();
  } else {
    localStorage.setItem("tasks", tasks);
  }
}

checkBox.addEventListener("change", (e) => {
  if (checkBox.checked === true) {
    ul1.style.display = "none";
  } else {
    ul1.style.display = "block";
  }
});

document.addEventListener("DOMContentLoaded", (e) => {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = localStorage.getItem("tasks").split(",");
  }
  for (let item of tasks) {
    const spanName = document.createElement("span");
    spanName.className = "name";
    spanName.textContent = item;

    const li = document.createElement("li");
    li.appendChild(spanName);
    li.innerHTML += spandelete;

    ul1.appendChild(li);
  }
});

function storeToLocalStorage(task) {
  let tasks;
  if (localStorage.getItem("tasks") === null) {
    tasks = [];
  } else {
    tasks = localStorage.getItem("tasks").split(",");
  }
  tasks.push(task);
  localStorage.setItem("tasks", tasks);
}

searchBox.addEventListener("keyup", (e) => {
  for (let book of ul1.children) {
    if (book.firstElementChild.textContent.indexOf(searchBox.value) !== -1) {
      book.style.display = "block";
    } else {
      book.style.display = "none";
    }
  }
});
