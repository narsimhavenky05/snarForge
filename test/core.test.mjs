import assert from 'node:assert/strict';
import { validatePipeline } from '../src/core.mjs';
assert.deepEqual(validatePipeline({steps:[{id:'build',task:'compile'}]}), [{id:'build',task:'compile'}]);
assert.throws(()=>validatePipeline({steps:[]}),TypeError);
assert.throws(()=>validatePipeline({steps:[{id:'a',task:'x'},{id:'a',task:'y'}]}),TypeError);

assert.throws(() => validatePipeline({ steps: { id: 'build', task: 'compile' } }), TypeError);
for (const id of ['Build', '1build', 'build_job', 42]) {
  assert.throws(() => validatePipeline({ steps: [{ id, task: 'compile' }] }), TypeError);
}
for (const step of [{ id: 'test' }, { id: 'test', task: '   ' }]) {
  assert.throws(() => validatePipeline({ steps: [{ id: 'build', task: 'compile' }, step] }), TypeError);
}
