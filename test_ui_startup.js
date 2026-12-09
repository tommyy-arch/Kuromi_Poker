const fs=require('fs'),vm=require('vm');
const nodes={}; for(const id of ['#cpu','#jokers','#setup','#game','#feedback','#turn','#pile','#opponents','#current','#hand','#pass','#play','#start','#restart','#standings','#preview'])nodes[id]={value:id==='#cpu'?'1':id==='#jokers'?'4':'',hidden:false,textContent:'',innerHTML:'',appendChild(){},style:{}};
const sandbox={document:{querySelector:q=>nodes[q],createElement:()=>({})},setTimeout:fn=>fn(),Date:{now:()=>1},console}; vm.createContext(sandbox); vm.runInContext(fs.readFileSync('game.js','utf8'),sandbox);
function check(label){nodes['#start'].onclick();const first=nodes['#current'].textContent;const turn=nodes['#turn'].textContent;if(!/3♥/.test(first)||!/^Turn: YOU/.test(turn))throw Error(label+': '+first+' / '+turn)}
check('initial');nodes['#restart'].onclick();check('restart');console.log('PASS: seeded mocked UI startup/restart: CPU 1 opens 3♥ and turn advances to YOU');
