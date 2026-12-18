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