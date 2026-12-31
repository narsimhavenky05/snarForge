import assert from 'node:assert/strict';
import { validatePipeline } from '../src/core.mjs';
assert.deepEqual(validatePipeline({steps:[{id:'build',task:'compile'}]}), [{id:'build',task:'compile'}]);
assert.throws(()=>validatePipeline({steps:[]}),TypeError);
assert.throws(()=>validatePipeline({steps:[{id:'a',task:'x'},{id:'a',task:'y'}]}),TypeError);
