function addTask(tasks, text) {
  const trimmed = text.trim();
  if (!trimmed) return tasks;

  const newTask = {
    id: Date.now(),
    text: trimmed,
    completed: false,
  };

  return [...tasks, newTask];
}

function removeTask(tasks, id) {
  return tasks.filter((task) => task.id !== id);
}

function toggleTask(tasks, id) {
  return tasks.map((task) =>
    task.id === id ? {...task, completed: !task.completed } : task 
  );
}

function editTask(tasks, id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return tasks;

  return tasks.map((task) => 
    task.id === id ? {...task, text: trimmed } : task 
  );
}

function countActive(tasks) {
  return tasks.filter((task) => !task.completed).length;
}

function clearCompleted(tasks) {
  return tasks.filter((task) => !task.completed);
}

let tasks = [];
tasks = addTask(tasks, "   Купить кофе   ");
const firstId = tasks[0].id;
tasks = addTask(tasks, "   "); // проигнорируется

console.log("После добавления:", tasks);
console.log("Активных:", countActive(tasks));

tasks = toggleTask(tasks, firstId);
console.log("После toggle:", tasks);

tasks = editTask(tasks, firstId, "Купить зерновой кофе");
console.log("После edit:", tasks);

tasks = clearCompleted(tasks);
console.log("После clearCompleted:", tasks);

tasks = removeTask(tasks, firstId);
console.log("После remove:", tasks);
