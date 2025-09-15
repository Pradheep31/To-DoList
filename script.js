// Load tasks from localStorage when page loads
    document.addEventListener('DOMContentLoaded', function() {
      loadTasks();
    });

    // Function to add a new task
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
      const id = Date.now(); // Unique ID for the task

      const li = document.createElement("li");
      li.classList.add(`priority-${priority}`);
      li.setAttribute('data-id', id);
      li.innerHTML = `
        <div>
          <input type="checkbox" onchange="markDone(this, ${id})">
          <strong class="task-name">${task}</strong>
          <div class="details">📅 Created on: ${createdDate}</div>
          <div class="details completion" id="completion-${id}"></div>
        </div>
        <div class="actions">
          <button class="edit" onclick="editTask(this, ${id})">Edit</button>
          <button class="delete" onclick="deleteTask(${id})">Delete</button>
        </div>
      `;

      taskList.appendChild(li);

      // Save task to localStorage
      saveTask({
        id: id,
        task: task,
        priority: priority,
        createdDate: createdDate,
        completed: false,
        completionDate: null
      });

      taskInput.value = "";
    }

    // Function to mark task as done
    function markDone(checkbox, id) {
      const li = checkbox.closest("li");
      const taskName = li.querySelector(".task-name");
      const completionDiv = li.querySelector(".completion");

      if (checkbox.checked) {
        taskName.classList.add("completed");
        const now = new Date();
        const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
        const completion = `${now.toDateString()} (${days[now.getDay()]})`;
        completionDiv.textContent = `✔ Completed on: ${completion}`;
        
        // Update localStorage
        updateTaskCompletion(id, true, completion);
      } else {
        taskName.classList.remove("completed");
        completionDiv.textContent = "";
        
        // Update localStorage
        updateTaskCompletion(id, false, null);
      }
    }

    // Function to edit a task
    function editTask(button, id) {
      const li = button.closest("li");
      const taskName = li.querySelector(".task-name");
      const newTask = prompt("Edit your task:", taskName.textContent);
      
      if (newTask !== null && newTask.trim() !== "") {
        taskName.textContent = newTask.trim();
        
        // Update localStorage
        updateTaskText(id, newTask.trim());
      }
    }

    // Function to delete a task
    function deleteTask(id) {
      if (confirm("Are you sure you want to delete this task?")) {
        const taskElement = document.querySelector(`li[data-id="${id}"]`);
        if (taskElement) {
          taskElement.remove();
          
          // Remove from localStorage
          removeTask(id);
        }
      }
    }

    // LocalStorage functions
    function saveTask(task) {
      let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      tasks.push(task);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function loadTasks() {
      const tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      const taskList = document.getElementById('taskList');
      
      taskList.innerHTML = '';
      
      tasks.forEach(task => {
        const li = document.createElement("li");
        li.classList.add(`priority-${task.priority}`);
        li.setAttribute('data-id', task.id);
        
        const completedClass = task.completed ? 'completed' : '';
        const completionText = task.completed ? `✔ Completed on: ${task.completionDate}` : '';
        
        li.innerHTML = `
          <div>
            <input type="checkbox" onchange="markDone(this, ${task.id})" ${task.completed ? 'checked' : ''}>
            <strong class="task-name ${completedClass}">${task.task}</strong>
            <div class="details">📅 Created on: ${task.createdDate}</div>
            <div class="details completion">${completionText}</div>
          </div>
          <div class="actions">
            <button class="edit" onclick="editTask(this, ${task.id})">Edit</button>
            <button class="delete" onclick="deleteTask(${task.id})">Delete</button>
          </div>
        `;
        
        taskList.appendChild(li);
      });
    }

    function updateTaskCompletion(id, completed, completionDate) {
      let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      tasks = tasks.map(task => {
        if (task.id === id) {
          task.completed = completed;
          task.completionDate = completionDate;
        }
        return task;
      });
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function updateTaskText(id, newText) {
      let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      tasks = tasks.map(task => {
        if (task.id === id) {
          task.task = newText;
        }
        return task;
      });
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }

    function removeTask(id) {
      let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
      tasks = tasks.filter(task => task.id !== id);
      localStorage.setItem('tasks', JSON.stringify(tasks));
    }