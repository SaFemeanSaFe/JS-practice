function addTask(tasks, text) {
  const trimmed = text.trim();
  if (!ttrimmed) return tasks;

  const newTask = {
    id: Date.now()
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