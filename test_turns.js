const nodes={};for(const id of ['#cpu','#jokers','#setup','#game','#feedback','#turn','#pile','#opponents','#current','#hand','#pass','#play','#start','#restart','#standings','#preview'])nodes[id]={value:'1',appendChild(){}};global.document={querySelector:q=>nodes[q],createElement:()=>({})};
const g=require('./game.js')._test;let id=0;const c=r=>({id:'c'+id++,r,s:0}),p=(hand,cpu=false)=>({name:cpu?'CPU':'YOU',cpu,hand,place:null});
function state(players,turn,current,last){return {players,pile:[c(9),c(10),c(11),c(12)],current,lastPlaySeat:last,turn,opening:false,openingCardId:null,passes:0,placements:[],selected:new Set(),busy:false,epoch:1}}
function same(label,actual,want){if(actual!==want)throw Error(label+': expected '+want+', got '+actual)}
// Human passes twice on separate cycles; both passes advance clockwise exactly once.
let a=c(0),b=c(1),h0=p([a]),cpu1=p([b,c(2)],true);g.setGame(state([h0,cpu1],0,{cat:'single',a:[c(0)],key:[0,0]},1));same('human pass 1',g.pass(0).ok,true);same('seat after pass 1',g.getGame().turn,1);same('CPU accepted play',g.play(1,[b]).ok,true);same('seat after CPU play',g.getGame().turn,0);same('human pass 2',g.pass(0).ok,true);same('seat after pass 2',g.getGame().turn,1);
// Human last played seat receives Freebie after every opponent passes.
let x=c(0),y=c(1),z=c(2),human=p([x,c(5)]),cpuA=p([y],true),cpuB=p([z],true);g.setGame(state([human,cpuA,cpuB],0,null,null));same('human accepted lead',g.play(0,[x]).ok,true);same('first opponent pass',g.pass(1).ok,true);same('second opponent pass',g.pass(2).ok,true);same('Freebie recipient',g.getGame().turn,0);same('Freebie clears current',g.getGame().current,null);
// A CPU hand advances to the active human seat; CPU autoplay must stop there.
let human2=p([c(7)]),cpu2=p([c(4),c(8)],true);g.setGame(state([human2,cpu2],1,{cat:'single',a:[c(3)],key:[3,0]},0));same('CPU accepted play',g.play(1,[cpu2.hand[0]]).ok,true);same('human receives next turn',g.getGame().turn,0);
console.log('PASS: deterministic turn and Freebie regressions');
