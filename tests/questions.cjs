// Run from the repository root with node tests/questions.cjs.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const html = fs.readFileSync("index.html", "utf8");
const definitions = html.slice(html.indexOf("const CATS ="),html.indexOf("];",html.indexOf("const BANK ="))+2);
const shuffle = html.match(/^function shuffle.*$/m)[0];
const context = vm.createContext({});
vm.runInContext([shuffle,fs.readFileSync("questions.js","utf8"),definitions].join("\n"),context);
const credits = fs.readFileSync("wildlife/credits.txt","utf8");
const sortLetters = s => [...s.toLowerCase()].sort().join("");
for (let run=0;run<10;run++){
  const {cats,questions} = vm.runInContext("(()=>{const questions=[...BANK];expandQuestions(questions);return {cats:CATS,questions}})()",context);
  assert.equal(questions.length, cats.length*100);
  for (const {id} of cats){
    const group = questions.filter(q=>q.c===id);
    assert.equal(group.length,100,id);
    assert.equal(new Set(group.map(q=>q.animal ?? q.f ?? q.e ?? q.q)).size,100,id);
    for(const q of group){
      assert.equal(q.o.length,4,q.q);
      assert.equal(new Set(q.o).size,4,q.q);
      assert.ok(q.o[q.a] && q.o.every(x=>typeof x==="string" && x.trim()),q.q);
      if(id==="words"){
        const clue = sortLetters(q.q.match(/“(.+)”/)[1]);
        assert.equal(sortLetters(q.o[q.a]),clue);
        assert.equal(q.o.filter(x=>sortLetters(x)===clue).length,1);
      }
      if(run) continue;
      if(id==="emoji") assert.ok(q.e);
      if(id==="flags") assert.ok(fs.existsSync(`flags/${q.f}.svg`),q.f);
      if(id.startsWith("animals")){
        assert.ok(Number.isInteger(q.animal));
        if(q.animal<20) assert.ok(fs.existsSync("animals.png"));
        else {
          assert.ok(fs.existsSync(`wildlife/${q.animal}.jpg`));
          assert.ok(credits.includes(`\n${q.animal}.jpg | ${q.o[q.a]} |`));
        }
      }
    }
  }
}
console.log("Question bank checks passed.");
