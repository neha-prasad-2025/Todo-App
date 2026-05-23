let btn = document.querySelector("button");
let inputBox = document.querySelector("#input-box");
let listContainer = document.querySelector("#list-container");
btn.addEventListener("click", function () {
  if (inputBox.value === "") {
    alert("You must enter something!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
});

listContainer.addEventListener("click", function (evt) {
  if (evt.target.tagName === "LI") {
    evt.target.classList.toggle("checked");
    saveData();
  } else if (evt.target.tagName === "SPAN") {
    evt.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem("task", listContainer.innerHTML);
}
function showData() {
  listContainer.innerHTML = localStorage.getItem("task");
}
showData();
