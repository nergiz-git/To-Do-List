let inputBox = document.querySelector(".input-box");
let listContainer = document.querySelector(".list-container");
const searchBox = document.querySelector("#searchBox");


function addTask() {
    if (inputBox.value.trim() === "") {
        alert("You must write something");
        return;
    }

  else{ let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);

    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; 
    li.appendChild(span);
  }
    inputBox.value = ""; 
    saveData();
}

listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
    }
}, false);

function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";

}

searchBox.addEventListener("keyup", function () {
    let searchText = searchBox.value.toLowerCase();

    let items = listContainer.querySelectorAll("li"); 

    items.forEach(li => {
        let taskText = li.textContent.toLowerCase().trim();

        if (taskText.includes(searchText)) {
            li.style.display = "flex"; 
        } else {
            li.style.display = "none";
        }
    });
});
