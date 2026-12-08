const assert=require('node:assert/strict');const {allocate,days}=require('./planner');
assert.equal(days.length,14);assert.equal(new Set(days.map(x=>x[0])).size,14);
for(const n of [15,30,45,60]){const a=allocate(n);assert.equal(a.warmup+a.practice+a.review,n);assert.ok(Object.values(a).every(x=>Number.isInteger(x)&&x>0));}
assert.throws(()=>allocate(20),RangeError);console.log('All study planner checks passed.');
