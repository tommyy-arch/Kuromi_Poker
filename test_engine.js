const E=require('./engine.js');let id=0;const c=(r,s=0)=>({id:'x'+id++,r,s}),j=()=>({id:'j'+id++,joker:true}),ok=(n,v)=>{if(!v)throw Error(n)};
let straight=E.evalMove([c(3),c(4,1),c(5,2),c(6,3),c(7)]),flush=E.evalMove([c(1,3),c(3,3),c(5,3),c(7,3),c(9,3)]);ok('cross-tier poker',E.validate(flush.a,straight,false,false).ok);
let stp=[c(1),c(1,3),c(2),c(2,3),c(3),c(3,3)];ok('STP generator/evaluator',E.evalMove(stp)?.kind==='stp');
let s=E.create(1,4,1);while(s.turn!==0){let m=E.legalMoves(s,s.turn)[0];E.applyPlay(s,s.turn,m.cards)};ok('opening advances',s.turn===0);
console.log('PASS: poker tiers, STP, CPU opener transition');
