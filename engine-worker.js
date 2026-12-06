import {search} from './local-engine.js';import {parseSFEN} from './core.js';
self.onmessage=({data:m})=>{try{if(m.type!=='search')return;const result=search(parseSFEN(m.sfen),m.options,r=>postMessage({type:'info',id:m.id,...r}));postMessage({type:'done',id:m.id,completed:!!result})}catch(e){postMessage({type:'error',id:m.id,message:String(e.message||e)})}};
