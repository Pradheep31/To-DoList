      function addTask() {
        const taskInput = document.getElementById("task");
        const taskList = document.getElementById("taskList");

        const task = taskInput.value.trim();
        const priority = document.querySelector('input[name="priority"]:checked').value;

        if (task === "") {
          alert("Please enter a task!");
          return;
        }

        const now = new Date();
        const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        const createdDate = `${now.toDateString()} (${days[now.getDay()]})`;

        const li = document.createElement("li");
        li.classList.add(`priority-${priority}`);
        li.innerHTML = `
          <div>
            <input type="checkbox" onchange="markDone(this)">
            <strong class="task-name">${task}</strong>
            <div class="details">📅 Created on: ${createdDate}</div>
            <div class="details completion"></div>
          </div>
          <div class="actions">
            <button class="edit" onclick="editTask(this)">Edit</button>
            <button class="delete" onclick="this.closest('li').remove()">Delete</button>
          </div>
        `;

        taskList.appendChild(li);

        taskInput.value = "";
      }

      function markDone(checkbox) {
        const li = checkbox.closest("li");
        const taskName = li.querySelector(".task-name");
        const completionDiv = li.querySelector(".completion");

        if (checkbox.checked) {
          taskName.classList.add("completed");
          const now = new Date();
          const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
          const completion = `${now.toDateString()} (${days[now.getDay()]})`;
          completionDiv.textContent = `✔ Completed on: ${completion}`;
        } else {
          taskName.classList.remove("completed");
          completionDiv.textContent = "";
        }
      }

      function editTask(button) {
        const li = button.closest("li");
        const taskName = li.querySelector(".task-name");
        const newTask = prompt("Edit your task:", taskName.textContent);
        if (newTask !== null && newTask.trim() !== "") {
          taskName.textContent = newTask.trim();
        }
      }