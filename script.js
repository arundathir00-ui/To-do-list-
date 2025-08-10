const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === '') return;

  const li = document.createElement('li');

  // Tick button
  const tickBtn = document.createElement('span');
tickBtn.textContent = '✔';
tickBtn.className = 'tick-btn';
tickBtn.onclick = function(e) {
  e.stopPropagation();
  li.classList.toggle('completed');
  tickBtn.classList.toggle('completed');
};

  // Task text
  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;
  taskSpan.style.flex = '1';

  // Delete button (wrong mark)
  const delBtn = document.createElement('button');
  delBtn.textContent = '✖';
  delBtn.className = 'delete-btn';
  delBtn.onclick = function(e) {
    e.stopPropagation();
    li.remove();
  };

  li.style.display = 'flex';
  li.style.alignItems = 'center';
  li.appendChild(tickBtn);
  li.appendChild(taskSpan);
  li.appendChild(delBtn);
  taskList.appendChild(li);
  taskInput.value = '';
}