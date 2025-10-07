const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', e => {
  if (e.key === 'Enter') addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement('li');
  li.innerHTML = `
    <span>${text}</span>
    <button class="remove">✕</button>
  `;

  li.addEventListener('click', () => li.classList.toggle('completed'));
  li.querySelector('.remove').addEventListener('click', e => {
    e.stopPropagation();
    li.remove();
  });

  taskList.appendChild(li);
  taskInput.value = '';
}
