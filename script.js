// 1. View Study Notes
function showNote(subject) {
    const message = document.getElementById("noteMessage");

    const notes = {
        "Operating System":
            "OS manages computer hardware, processes, memory and files.",
        "Python":
            "Python is a programming language used for software development and data science.",
        "Web Development":
            "HTML creates structure, CSS designs pages and JavaScript adds interactivity."
    };

    message.textContent = notes[subject];
}

// 2. Search Notes
document.getElementById("noteSearch").addEventListener("input", function() {
    let searchValue = this.value.toLowerCase();

    document.querySelectorAll(".note").forEach(function(card) {
        let subject = card.querySelector("h3").textContent.toLowerCase();

        card.style.display = subject.includes(searchValue)
            ? "block"
            : "none";
    });
});

// 3. To-Do List
let tasks = JSON.parse(localStorage.getItem("campusTasks")) || [];

function saveTasks() {
    localStorage.setItem("campusTasks", JSON.stringify(tasks));
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach(function(task, index) {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("done");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        span.onclick = function() {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            displayTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    saveTasks();
    displayTasks();

    input.value = "";
}

document.getElementById("taskInput").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// 4. Contact Form
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("contactStatus").textContent =
        "Thank you, " + name + "! Your demo message has been received.";

    this.reset();
});

// Load saved tasks when website opens
displayTasks();