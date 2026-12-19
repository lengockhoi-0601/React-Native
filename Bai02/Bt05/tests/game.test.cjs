const test=require('node:test');
const assert=require('node:assert/strict');
const {initial,reducer,visibleElapsed,totalXP,getRank,QUESTS,duration}=require('../game.cjs');
const toggle=(s,id,now)=>reducer(s,{type:'toggle',id,now});
const tick=(s,now)=>reducer(s,{type:'tick',now});
test('start, pause, resume, finish and award XP only once',()=>{
 let s=initial();s=toggle(s,'react',1000);assert.equal(visibleElapsed(s,'react',4000),3);
 s=toggle(s,'react',4000);assert.equal(s.active,null);assert.equal(visibleElapsed(s,'react',9000),3);
 s=toggle(s,'react',9000);s=tick(s,18000);assert.equal(s.quests.react.done,true);assert.equal(s.reward.newRank,true);assert.equal(totalXP(s),100);assert.equal(getRank(totalXP(s)),1);
 s=tick(s,30000);s=toggle(s,'react',30000);assert.equal(totalXP(s),100);assert.equal(s.sequence,1);
});
test('switch quest pauses previous and only one timer runs',()=>{
 let s=toggle(initial(),'react',0);s=toggle(s,'book',5000);assert.equal(s.quests.react.elapsed,5);assert.equal(s.active,'book');assert.equal(visibleElapsed(s,'react',9000),5);assert.equal(visibleElapsed(s,'book',9000),4);
});
test('new round preserves earned XP, resets activities and allows higher ranks',()=>{
 let s=initial();for(let i=0;i<QUESTS.length;i++){s=toggle(s,QUESTS[i].id,i*15000);s=tick(s,i*15000+12000);}
 assert.equal(totalXP(s),225);s=reducer(s,{type:'newRound'});assert.equal(s.round,2);assert.equal(totalXP(s),225);assert.ok(QUESTS.every(q=>!s.quests[q.id].done));
 s=toggle(s,'react',50000);s=tick(s,62000);assert.equal(totalXP(s),325);assert.equal(getRank(totalXP(s)),2);
});
test('mode and reset clear XP; real duration matches quest',()=>{
 let s=toggle(initial(),'react',0);s=tick(s,12000);s=reducer(s,{type:'mode',demo:false});assert.equal(totalXP(s),0);assert.equal(duration(QUESTS[0],s.demo),1800);s=toggle(s,'react',0);s=tick(s,12000);assert.equal(s.quests.react.done,false);
 s=reducer(s,{type:'reset'});assert.equal(s.active,null);assert.equal(s.demo,false);
});
