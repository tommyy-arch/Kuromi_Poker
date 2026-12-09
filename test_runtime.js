const {deck,shuffle,rng,evaluate,validate,makeCandidates}=require('./game.js');
let failed=[]; const ok=(name,cond)=>{if(!cond)failed.push(name)};
const c=(r,s=0)=>({id:Math.random()+'',r,s}), j=()=>({id:Math.random()+'',joker:true});
ok('single ordering',validate([c(4,0)],evaluate([c(3,3)]),false,false).ok);
ok('joker cannot single',!evaluate([j()]));
ok('joker pair ceiling',evaluate([c(7,1),j()])?.cat==='pair');
ok('STP overrides royal',validate([c(1),c(1,3),c(2),c(2,3),c(3),c(3,3)],evaluate([c(8,3),c(9,3),c(10,3),c(11,3),c(12,3)]),false,false).ok);
ok('STP final rejected',!validate([c(1),c(1,3),c(2),c(2,3),c(3),c(3,3)],null,false,true).ok);
ok('straight with joker',evaluate([c(4,0),c(5,1),c(6,2),c(7,3),j()])?.cat==='straight');
ok('royal natural two',evaluate([c(8,3),c(9,3),c(10,3),c(11,3),c(12,3)])?.cat==='royal');
function sim(seed,n,jokers){let random=rng(seed), d=shuffle(deck(jokers),random), ps=[];for(let i=0;i<n;i++)ps.push({hand:d.splice(0,13),place:0});let current=null,turn=0,passes=0,moves=0,played=0;while(ps.filter(p=>!p.place).length>1&&moves++<20000){let p=ps[turn];if(p.place){turn=(turn+1)%n;continue}let cs=makeCandidates(p.hand,current),pick=cs[0];if(pick){p.hand=p.hand.filter(x=>!pick.x.includes(x));played+=pick.x.length;current=pick.v.move;passes=0;if(!p.hand.length)p.place=ps.filter(x=>x.place).length+1;turn=(turn+1)%n}else if(current){p.hand.push(...d.splice(0,Math.min(2,d.length)));passes++;if(passes>=ps.filter(x=>!x.place).length-1){current=null;passes=0}turn=(turn+1)%n}else throw Error('freebie has no legal move');}let remaining=ps.filter(x=>!x.place);if(remaining.length===1)remaining[0].place=ps.filter(x=>x.place).length+1;let ids=new Set([...d,...ps.flatMap(p=>p.hand)] .map(x=>x.id));return {done:moves<20000, unique:ids.size===d.length+ps.reduce((a,p)=>a+p.hand.length,0), placements:new Set(ps.map(p=>p.place)).size===n,moves}}
for(let n=2;n<=8;n++)for(let j=4;j<=6;j++)for(let seed=1;seed<=10;seed++){try{let x=sim(seed,n,j);if(!x.done||!x.unique||!x.placements)failed.push(`seed ${seed} players ${n} jokers ${j}: ${JSON.stringify(x)}`)}catch(e){failed.push(`seed ${seed} players ${n} jokers ${j}: ${e.message}`)}}
console.log(failed.length?'FAIL\n'+failed.join('\n'):'PASS: rule checks and 210 seeded CPU simulations'); process.exitCode=failed.length?1:0;
