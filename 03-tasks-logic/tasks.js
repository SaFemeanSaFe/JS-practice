export function addTask(tasks, text) {
  const clean = text.trim();
  if (!clean) return tasks;
  return [...tasks, { id: Date.now(), text: clean, completed: false }];
}
