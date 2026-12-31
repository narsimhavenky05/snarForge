export function validatePipeline(value) {
  if (!value || !Array.isArray(value.steps) || value.steps.length === 0) throw new TypeError('steps must be a nonempty array');
  const ids = new Set();
  for (const step of value.steps) {
    if (!step || typeof step.id !== 'string' || !/^[a-z][a-z0-9-]*$/.test(step.id) || ids.has(step.id)) throw new TypeError('invalid or duplicate step id');
    if (typeof step.task !== 'string' || !step.task.trim()) throw new TypeError('task required');
    ids.add(step.id);
  }
  return value.steps.map(({id,task}) => ({id,task}));
}
