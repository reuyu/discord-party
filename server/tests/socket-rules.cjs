// Run against a disposable local server: PARTYHUB_TEST_URL=http://localhost:4107 node tests/socket-rules.cjs
const assert = require('node:assert/strict');
const { io } = require('socket.io-client');
const url = process.env.PARTYHUB_TEST_URL || 'http://localhost:4107';
if (!/^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(url)) throw Error('Tests require a local disposable server');
const clients=[];
const wait = ms => new Promise(r=>setTimeout(r,ms));
async function until(fn, timeout=5000) { const start=Date.now(); while(!fn()) { if(Date.now()-start>timeout) throw Error('Timed out waiting for state'); await wait(20); } }
async function player() {
 const p={socket:io(url,{transports:['websocket'],forceNew:true}), state:null, room:null, id:null}; clients.push(p);
 p.socket.on('room:joined',v=>{p.id=v.myPlayerId;p.room=v.room;});
 p.socket.on('room:updated',v=>{p.room=v;});
 p.socket.on('room:player-left',v=>{p.room=v.room;p.state=v.room.gameState;});
 p.socket.on('game:started',v=>{p.room=v.room;p.state=v.gameState;});
 p.socket.on('game:state-sync',v=>{p.state=v;});
 p.socket.on('game:ended',v=>{p.room=v.room;p.state=v.room.gameState;});
 await until(()=>p.socket.connected); return p;
}
const emit=(p,type,payload)=>p.socket.emit('game:action',{type,payload});
async function setup(gameId,n=4,customPackData) {
 const ps=[];for(let i=0;i<n;i++)ps.push(await player());
 await new Promise((resolve,reject)=>ps[0].socket.emit('room:create',{gameId,playerName:'TestHost',avatar:'🙂',customPackData},r=>r.success?resolve():reject(Error(r.error))));
 for(let i=1;i<n;i++) { await new Promise((resolve,reject)=>ps[i].socket.emit('room:join',{roomCode:ps[0].room.code,playerName:'Test'+i,avatar:'🙂'},r=>r.success?resolve():reject(Error(r.error)))); ps[i].socket.emit('room:toggle-ready'); }
 await until(()=>ps[0].room.players.filter(p=>!p.isHost).every(p=>p.isReady));
 ps[0].socket.emit('room:start-game'); await until(()=>ps.every(p=>p.state)); return ps;
}
(async()=>{
 const ps=await setup('liar-game'), liar=ps.find(p=>p.state.liarId===p.id), citizen=ps.find(p=>p!==liar);
 assert.ok(liar);assert.equal(liar.state.secretWord,undefined);assert.ok(citizen.state.secretWord);assert.equal(citizen.state.liarId,null);
 ps[2].socket.emit('room:toggle-ready');await wait(120);assert.equal(liar.room.gameState.secretWord,undefined);
 ps.find(p=>p!==liar && p!==citizen).socket.emit('room:leave');await until(()=>liar.room.players.length===3);assert.equal(liar.room.gameState.secretWord,undefined);
 emit(liar,'liar_guess',{guess:citizen.state.secretWord});await until(()=>liar.room.status==='ended');assert.equal(liar.state.winner,'liar');console.log('PASS real sockets: personalized state in start/update/leave/end');
 ps.forEach(p=>p.socket.disconnect());
 const a=await setup('five-sec-rule',3,['mission one','mission two']);emit(a[0],'submit_answer',{answer:'one,two,three'});await until(()=>a[0].state.phase==='voting');emit(a[1],'vote_speech',{vote:'pass'});
 const b=await setup('five-sec-rule',3,['mission one','mission two']);const start=Date.now();await until(()=>b[0].state.roundIndex===1,4200);assert.ok(Date.now()-start>=2600);await until(()=>a[0].state.roundIndex===1,3000);assert.equal(a[0].state.scores[a[0].id],10);console.log('PASS real sockets: independent 3-second input and 5-second voting clocks');
 [...a,...b].forEach(p=>p.socket.disconnect());
 const m=await setup('smart-mafia'); await until(()=>m[0].state.phase==='day_announce',32000); console.log('PASS real sockets: living host night ends automatically');
})().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>clients.forEach(p=>p.socket.disconnect()));
