import assert from 'node:assert/strict';
import { getGameEngine } from '../src/games/GameEngineRegistry';
import { dispatchAction, advanceClock, handleDeparture } from '../src/games/GameRuntime';
import { publicRoom, publicState } from '../src/games/PublicState';
import { INITIAL_GAMES } from '../../shared/gamesData';
const originalNow = Date.now;
let now = 1000000, count = 0;
Date.now = () => now;
const packets: any[] = [];
const io: any = { to: (socketId: string) => ({ emit: (event: string, data: any) => packets.push({ socketId, event, data: JSON.parse(JSON.stringify(data)) }) }) };
function room(gameId: string, n = 4, rounds = 2, pack?: any): any {
  const r: any = { code: `R${count++}`, gameId, gameInfo: INITIAL_GAMES.find(g => g.id === gameId), hostId: 'p0', status: 'playing', settings: { rounds, timeLimitSec: 30, maxPlayers: n, extraOptions: { customPackData: pack } }, players: Array.from({ length: n }, (_, i) => ({ id: `p${i}`, socketId: `s${i}`, name: `P${i}`, avatar: '🙂' })) };
  getGameEngine(gameId).onStart(r, pack); return r;
}
function act(r: any, id: string, type: string, payload?: any) { dispatchAction(r, id, { type, payload }, io); }
function leave(r: any, id: string) { r.players = r.players.filter((p: any) => p.id !== id); if (r.hostId === id) r.hostId = r.players[0]?.id; handleDeparture(r, id, io); }
let passed = 0;
function test(name: string, fn: () => void) { fn(); passed++; console.log(`PASS ${name}`); }
try {
  test('Liar configured rounds, real vote action, early guess and private roles', () => {
    const r = room('liar-game', 4, 3), s = r.gameState;
    assert.equal(s.maxQuestionTurns, 12);
    assert.equal(publicState(r, s.liarId).secretWord, undefined);
    assert.equal(publicRoom(r, 'p0').settings.extraOptions.customPackData, undefined);
    const citizen = r.players.find((p: any) => p.id !== s.liarId).id;
    assert.equal(publicState(r, citizen).liarId, null);
    for (let i = 0; i < 12; i++) act(r, s.currentSpeakerId, 'pass_turn', { targetPlayerId: r.players.find((p: any) => p.id !== s.currentSpeakerId).id });
    assert.equal(s.phase, 'voting');
    for (const p of r.players) act(r, p.id, 'submit_vote', { targetPlayerId: s.liarId });
    assert.equal(s.phase, 'liarGuess'); act(r, s.liarId, 'liar_guess', { guess: s.secretWord }); assert.equal(s.winner, 'liar');
    const r2 = room('liar-game'); act(r2, r2.gameState.liarId, 'liar_guess', { guess: r2.gameState.secretWord }); assert.equal(r2.status, 'ended');
  });
  test('Mafia server night clock and one investigation', () => {
    const r = room('smart-mafia'), s = r.gameState, police = Object.keys(s.roles).find(id => s.roles[id] === 'police')!;
    act(r, police, 'police_inspect', { targetId: 'p0' }); act(r, police, 'police_inspect', { targetId: 'p1' }); assert.equal(s.nightActions.policeTarget, 'p0');
    assert.equal(Object.keys(publicState(r, police).roles).length, 1);
    act(r, 'p0', 'finish_night'); assert.equal(s.phase, 'night'); now += 30000; advanceClock(r, io); assert.equal(s.phase, 'day_announce');
  });
  test('3 seconds typing, 5 seconds voting and independent rooms', () => {
    const a = room('five-sec-rule', 4, 2, ['a','b']); now += 2999; act(a,'p0','submit_answer',{answer:'a,b,c'}); assert.equal(a.gameState.phase, 'voting');
    const b = room('five-sec-rule', 4, 2, ['a','b']);
    act(a,'p0','vote_speech',{vote:'pass'}); assert.deepEqual(a.gameState.votes, {}); act(a,'p1','vote_speech',{vote:'pass'});
    now += 3000; advanceClock(b, io); assert.equal(b.gameState.roundIndex, 1); assert.equal(a.gameState.phase, 'voting');
    now += 2000; advanceClock(a, io); assert.equal(a.gameState.scores.p0, 10); assert.equal(a.gameState.roundIndex, 1);
    now += 3000; act(a,'p1','submit_answer',{answer:'late'}); assert.equal(a.status,'ended');
  });
  test('Trivia 10 seconds, individual only, hides questions and answers', () => {
    const r = room('trivia-quiz',4,1,[{question:'Q',options:['a','b','c','d'],answerIndex:1,explanation:'secret'}]);
    assert.equal(r.gameState.timerSec,10); assert.equal(r.gameState.teamMap, undefined);
    act(r,'p0','submit_choice',{choice:1}); const view = publicState(r,'p1'); assert.equal(view.questions,undefined); assert.equal(view.currentQuestion.answerIndex,undefined); assert.equal(view.currentQuestion.explanation,undefined); assert.deepEqual(view.answers,{});
    now += 9999; advanceClock(r,io); assert.equal(r.gameState.phase,'question'); now++; advanceClock(r,io); assert.equal(r.gameState.phase,'answer_reveal'); assert.ok(r.gameState.scores.p0 > 100);
  });
  test('Client cannot explode bomb, fast-forward ticks or override elapsed time', () => {
    const r = room('bomb-party'); act(r,'p1','explode_bomb'); assert.equal(r.gameState.lives.p0,1);
    const duel = room('high-noon-duel'); act(duel,'p0','shoot',{clientElapsedMs:10000,targetPlayerId:'p1'}); assert.ok(!duel.gameState.alivePlayers.includes('p0')); assert.ok(duel.gameState.alivePlayers.includes('p1'));
    now += 10000; advanceClock(r,io); assert.equal(r.gameState.lives.p0,0);
  });
  test('Fake artist guess authorization and anonymous comment secrecy', () => {
    const r = room('fake-artist'), s = r.gameState; s.phase = 'fake_guess';
    act(r,r.players.find((p:any)=>p.id!==s.fakeArtistId).id,'fake_guess',{guess:'wrong'}); assert.equal(r.status,'playing');
    assert.equal(publicState(r,s.fakeArtistId).secretWord,undefined);
    const a = room('anonymous-exposed'); act(a,'p0','submit_expose',{targetId:'p1',reason:'secret reason'}); assert.equal(publicState(a,'p1').submissions.p0,true);
    now+=45000; advanceClock(a,io); assert.equal(publicState(a,'p1').submissions.p0,true);
  });
  test('Chosung partial pass still awards balanced presenter score', () => {
    const r = room('chosung-quiz',5); act(r,'p0','submit_quiz',{category:'food',answer:'사과'});
    for (const id of ['p1','p2']) act(r,id,'submit_answer',{answer:'사과'});
    for (const id of ['p3','p4']) act(r,id,'vote_pass'); assert.equal(r.gameState.scores.p0,120);
  });
  test('Worldcup supports 128 and enforces majority', () => {
    const r = room('worldcup',4,128,Array.from({length:128},(_,i)=>({name:String(i)}))); assert.equal(r.gameState.currentCandidates.length,128);
    const a=r.gameState.candidateA; for(const p of r.players) act(r,p.id,'vote_candidate',{choice:'A'}); act(r,'p0','confirm_match_winner',{choice:'B'}); assert.deepEqual(r.gameState.nextRoundCandidates[0],a);
  });
  test('Snake population maps, safe spawns, reverse prevention, shrinking and no body drops', () => {
    for(let n=2;n<=12;n++) {
      const r=room('snake-royale',n),s=r.gameState; assert.equal(s.gridSize,n<=4?22:n<=8?30:38);
      const occupied=new Set(); for(const snake of Object.values(s.snakes) as any[]) for(const p of snake.body) { const key=`${p.x},${p.y}`; assert.ok(!occupied.has(key), `spawn overlap n=${n}`); occupied.add(key); }
      const snake=s.snakes.p0,dir=snake.direction; act(r,'p0','change_dir',{dir:({UP:'DOWN',DOWN:'UP',LEFT:'RIGHT',RIGHT:'LEFT'} as any)[dir]}); assert.equal(snake.nextDirection,dir);
    }
    const r=room('snake-royale'),s=r.gameState; now+=3000; advanceClock(r,io); assert.equal(s.phase,'playing');
    const x=s.snakes.p0.body[0].x; act(r,'p0','game_tick'); assert.equal(s.snakes.p0.body[0].x,x);
    now+=20000; advanceClock(r,io); assert.equal(s.zoneInset,1);
    now+=1000000; advanceClock(r,io); assert.equal(r.status,'ended'); assert.equal(s.winnerId,null);
  });
  test('Tournament full brackets and one champion for 3 through 30 entrants', () => {
    for (const n of [3,4,5,7,8,12,17,30]) {
      const r=room('voice-battle',n),s=r.gameState; assert.equal(s.phase,'bracket'); act(r,'p0','start_tournament'); let guard=0;
      while(r.status==='playing' && guard++<100) {
        if(s.phase==='battle') { act(r,s.playerAId,'finish_voice'); act(r,s.playerBId,'finish_voice'); }
        if(s.phase==='voting') for(const p of r.players.filter((p:any)=>![s.playerAId,s.playerBId].includes(p.id))) act(r,p.id,'vote_voice',{choice:'A'});
        if(s.phase==='result') act(r,'p0','next_match');
      }
      assert.equal(r.status,'ended',`n=${n}`); assert.equal(s.bracket.at(-1)[0].winnerId,s.winnerId); assert.equal(s.eliminatedPlayers.length,n-1); assert.equal(s.bracket.flat().filter((m:any)=>m.status==='done').length,n-1);
    }
  });
  test('Departed speaker recovery, liar forfeit and tournament walkover', () => {
    const r=room('liar-game'); const speaker=r.players.find((p:any)=>p.id!==r.gameState.liarId).id; r.gameState.currentSpeakerId=speaker; leave(r,speaker); assert.notEqual(r.gameState.currentSpeakerId,speaker); leave(r,r.gameState.liarId); assert.equal(r.status,'ended');
    const t=room('voice-battle'); act(t,'p0','start_tournament'); const id=t.gameState.playerAId; leave(t,id); assert.equal(t.gameState.phase,'result'); assert.equal(t.gameState.bracket[0][0].status,'walkover');
  });
  test('Black and white private number and usable turn actions', () => {
    const r=room('black-and-white',2); act(r,'p0','play_lead_tile',{tileNum:4}); assert.equal(publicState(r,'p1').leadPlayedTile.num,undefined); assert.equal(publicState(r,'p1').tiles.p0,undefined); act(r,'p1','play_follow_tile',{tileNum:5}); assert.equal(r.gameState.scores.p1,1); act(r,'p0','next_round'); assert.equal(r.gameState.leadPlayerId,'p1');
  });
  test('Relay novel draft secrecy, timeout preservation, leave advance, and Story Roulette permissions', () => {
    const rn = room('relay-novel', 3);
    act(rn, 'p0', 'update_draft', { sentence: '임시 초안 문장' });
    assert.equal(publicState(rn, 'p1').drafts, undefined);
    assert.equal(publicState(rn, 'p0').drafts, undefined);
    act(rn, 'p0', 'submit_sentence', { sentence: '첫 제출 문장' });
    act(rn, 'p1', 'update_draft', { sentence: 'p1 작성 중 초안' });
    now += 40000; advanceClock(rn, io);
    assert.equal(rn.gameState.step, 2);
    const p1NovelTexts = Object.values(rn.gameState.novels).flatMap((n: any) => n.sentences.map((st: any) => st.text));
    assert.ok(p1NovelTexts.includes('p1 작성 중 초안'));
    act(rn, 'p0', 'submit_sentence', { sentence: '2단계 p0' });
    act(rn, 'p1', 'submit_sentence', { sentence: '2단계 p1' });
    leave(rn, 'p2');
    assert.equal(rn.gameState.step, 3);

    const sr = room('story-roulette', 3, 2, { topics: [], penalties: [] });
    assert.ok(sr.gameState.topics.length > 0 && sr.gameState.penalties.length > 0);
    sr.gameState.speakerId = 'p1';
    act(sr, 'p1', 'start_telling');
    assert.equal(sr.gameState.phase, 'telling');
    act(sr, 'p1', 'finish_story');
    assert.equal(sr.gameState.phase, 'voting');
    act(sr, 'p0', 'vote_story', { vote: 'invalid' });
    assert.equal(Object.keys(sr.gameState.votes).length, 0);
    act(sr, 'p0', 'vote_story', { vote: 'fun' });
    act(sr, 'p2', 'vote_story', { vote: 'fun' });
    assert.equal(sr.gameState.phase, 'roundEnd');
    act(sr, 'p1', 'next_round');
    assert.equal(sr.gameState.phase, 'roundEnd');
    act(sr, 'p0', 'next_round');
    assert.equal(sr.gameState.phase, 'spinning');
    sr.gameState.roundIndex = sr.gameState.totalRounds - 1;
    sr.gameState.phase = 'roundEnd';
    act(sr, 'p0', 'next_round');
    assert.equal(sr.status, 'ended');
  });
  test('Fake artist tie vote gives fake winReason and drawer departure keeps round monotonic', () => {
    const fa = room('fake-artist', 4, 3);
    const s = fa.gameState;
    s.phase = 'voting';
    act(fa, 'p0', 'submit_vote', { targetPlayerId: 'p0' });
    act(fa, 'p1', 'submit_vote', { targetPlayerId: 'p0' });
    act(fa, 'p2', 'submit_vote', { targetPlayerId: 'p1' });
    act(fa, 'p3', 'submit_vote', { targetPlayerId: 'p1' });
    assert.equal(fa.status, 'ended');
    assert.equal(s.winner, 'fake');
    assert.ok(typeof s.winReason === 'string' && s.winReason.length > 0);

    const fa2 = room('fake-artist', 4, 3);
    fa2.gameState.currentTurnPlayerIndex = 5;
    fa2.gameState.currentRound = 2;
    fa2.gameState.currentDrawerId = 'p1';
    leave(fa2, 'p1');
    assert.ok(fa2.gameState.currentRound >= 2);
  });
  test('Chosung quiz rejects chosung-only, hides answer safely, auto-advances roundEnd, preserves timeLimitSec', () => {
    const cq = room('chosung-quiz', 3, 2);
    cq.settings.timeLimitSec = 25;
    act(cq, 'p0', 'submit_quiz', { category: '음식', answer: 'ㅊㅋ' });
    assert.equal(cq.gameState.phase, 'presenting');
    act(cq, 'p0', 'submit_quiz', { category: '음식', answer: '치킨' });
    assert.equal(cq.gameState.phase, 'guessing');
    assert.equal(publicState(cq, 'p1').answer, undefined);
    act(cq, 'p1', 'submit_answer', { answer: '피자' });
    assert.equal(cq.gameState.correctPlayers.length, 0);
    act(cq, 'p1', 'submit_answer', { answer: '치킨' });
    act(cq, 'p2', 'submit_answer', { answer: '치킨' });
    assert.equal(cq.gameState.phase, 'roundEnd');
    now += 3500;
    advanceClock(cq, io);
    assert.equal(cq.gameState.phase, 'presenting');
    assert.equal(cq.gameState.currentRound, 2);
    assert.equal(cq.gameState.timerSec, 25);
  });
  test('Balance debate host skip buttons and vote2 phase transitions', () => {
    const bd = room('balance-debate', 2, 2, []);
    assert.ok(bd.gameState.items.length > 0);
    act(bd, 'p0', 'vote_phase1', { choice: 'A' });
    act(bd, 'p1', 'vote_phase1', { choice: 'B' });
    assert.equal(bd.gameState.phase, 'debate');
    // Non-host blocked
    act(bd, 'p1', 'host_start_vote2');
    assert.equal(bd.gameState.phase, 'debate');
    act(bd, 'p0', 'host_start_vote2');
    assert.equal(bd.gameState.phase, 'vote2');
    act(bd, 'p1', 'vote_phase2', { choice: 'A' });
    assert.equal(bd.gameState.votesPhase2.p1, 'A');
    act(bd, 'p1', 'host_finish_round');
    assert.equal(bd.gameState.phase, 'vote2');
    act(bd, 'p0', 'host_finish_round');
    assert.equal(bd.gameState.phase, 'roundEnd');
  });
  test('Anonymous exposed draft secrecy, timeout commit, and leave auto-reveal', () => {
    const ae = room('anonymous-exposed', 3, 2, []);
    act(ae, 'p0', 'update_draft', { targetId: 'p1', reason: '임시 폭로 내용' });
    assert.equal(publicState(ae, 'p1').drafts, undefined);
    assert.equal(publicState(ae, 'p0').drafts, undefined);
    now += 45000;
    advanceClock(ae, io);
    assert.equal(ae.gameState.phase, 'revealing');
    assert.equal(ae.gameState.shuffledExposes.length, 1);
    assert.equal(ae.gameState.shuffledExposes[0].reason, '임시 폭로 내용');

    act(ae, 'p0', 'next_round');
    act(ae, 'p0', 'submit_expose', { targetId: 'p1', reason: '하나' });
    act(ae, 'p1', 'submit_expose', { targetId: 'p0', reason: '둘' });
    leave(ae, 'p2');
    assert.equal(ae.gameState.phase, 'revealing');
  });
  test('Clicker clash server deadlines, macro cap, scores leaderboard, and tie draw', () => {
    const cc = room('clicker-clash', 2);
    now += 3000;
    advanceClock(cc, io);
    assert.equal(cc.gameState.phase, 'battle');
    act(cc, 'p0', 'click');
    act(cc, 'p0', 'click'); // blocked (<25ms)
    assert.equal(cc.gameState.clicks.p0, 1);
    now += 30;
    act(cc, 'p0', 'click');
    assert.equal(cc.gameState.clicks.p0, 2);
    act(cc, 'p1', 'click');
    now += 10000;
    advanceClock(cc, io);
    assert.equal(cc.status, 'ended');
    assert.equal(cc.gameState.winnerId, 'p0');
    assert.equal(cc.gameState.scores.p0, 2);
    assert.equal(cc.gameState.scores.p1, 1);

    const ccTie = room('clicker-clash', 2);
    now += 3000;
    advanceClock(ccTie, io);
    act(ccTie, 'p0', 'click');
    act(ccTie, 'p1', 'click');
    now += 10000;
    advanceClock(ccTie, io);
    assert.equal(ccTie.status, 'ended');
    assert.equal(ccTie.gameState.winnerId, null);
  });
  test('Memory forgers draft secrecy, timeout commit, self-vote block, scoring, and leave recovery', () => {
    const mf = room('memory-forgers', 3, 2);
    const s = mf.gameState;
    const prot = s.protagonistId;
    const others = mf.players.filter((p: any) => p.id !== prot).map((p: any) => p.id);
    act(mf, prot, 'update_draft', { text: '진짜 임시 초안' });
    assert.equal(publicState(mf, others[0]).drafts, undefined);
    assert.equal(publicState(mf, prot).drafts, undefined);
    act(mf, others[0], 'submit_memory', { text: '가짜 추억 A' });
    act(mf, others[1], 'submit_memory', { text: '가짜 추억 B' });
    assert.equal(s.phase, 'writing');
    now += 35000;
    advanceClock(mf, io);
    assert.equal(s.phase, 'interrogation');
    const hidden = publicState(mf, others[0]);
    assert.equal(hidden.shuffledEntries[0].authorId, undefined);
    assert.equal(hidden.shuffledEntries[0].isReal, undefined);
    const realEntry = s.shuffledEntries.find((e: any) => e.isReal);
    const fake0 = s.shuffledEntries.find((e: any) => e.authorId === others[0]);
    // Protagonist cannot vote; forger cannot vote for own fake
    act(mf, prot, 'vote_memory', { entryId: realEntry.entryId });
    assert.equal(Object.keys(s.votes).length, 0);
    act(mf, others[0], 'vote_memory', { entryId: fake0.entryId });
    assert.equal(Object.keys(s.votes).length, 0);
    // others[0] guesses real (+100), others[1] gets fooled by fake0 (others[0] +120)
    act(mf, others[0], 'vote_memory', { entryId: realEntry.entryId });
    act(mf, others[1], 'vote_memory', { entryId: fake0.entryId });
    assert.equal(s.phase, 'round_result');
    assert.equal(s.scores[others[0]], 220);
    assert.equal(s.scores[prot], 80);
    act(mf, 'p0', 'next_round');
    assert.equal(s.phase, 'writing');
    assert.equal(s.roundIndex, 1);
    act(mf, 'p0', 'submit_memory', { text: 'r2 p0' });
    act(mf, 'p1', 'submit_memory', { text: 'r2 p1' });
    leave(mf, 'p2');
    assert.equal(s.phase, 'interrogation');
  });
  test('Day 4 fixes: taboo dead reporter blocked, worldcup fallback, mafia tie skips execution & night secrecy', () => {
    const tt = room('taboo-talk', 3);
    tt.players.forEach((p: any) => {
      const target = Object.entries(tt.gameState.tabooAssignments).find(([_, c]) => c === p.id)![0];
      act(tt, p.id, 'submit_custom_taboo', { targetPlayerId: target, word: `word_${p.id}` });
    });
    assert.equal(tt.gameState.phase, 'talking');
    tt.gameState.alivePlayers = ['p0', 'p1']; // p2 eliminated
    act(tt, 'p2', 'report_taboo', { victimPlayerId: 'p0', word: tt.gameState.userTaboos.p0[0] });
    assert.equal(tt.gameState.alivePlayers.length, 2);

    const wc = room('worldcup', 2, 4, [{ name: 'only-one' }]);
    assert.ok(wc.gameState.currentCandidates.length >= 2);

    const sm = room('smart-mafia', 4);
    const roles = sm.gameState.roles;
    const mafiaId = Object.keys(roles).find(id => roles[id] === 'mafia')!;
    const doctorId = Object.keys(roles).find(id => roles[id] === 'doctor')!;
    const victimId = Object.keys(roles).find(id => id !== mafiaId && id !== doctorId)!;
    act(sm, mafiaId, 'mafia_kill', { targetId: victimId });
    act(sm, doctorId, 'doctor_heal', { targetId: doctorId });
    assert.equal(publicState(sm, doctorId).nightActions.mafiaTarget, undefined);
    assert.equal(publicState(sm, mafiaId).nightActions.doctorTarget, undefined);
    assert.equal(publicState(sm, mafiaId).nightActions.mafiaTarget, victimId);
    now += 30000; advanceClock(sm, io);
    act(sm, 'p0', 'start_vote_trial');
    // Force a 2-2 tie in trial voting
    sm.gameState.alivePlayers = ['p0', 'p1', 'p2', 'p3'];
    act(sm, 'p0', 'submit_trial_vote', { targetId: 'p1' });
    act(sm, 'p1', 'submit_trial_vote', { targetId: 'p0' });
    act(sm, 'p2', 'submit_trial_vote', { targetId: 'p1' });
    act(sm, 'p3', 'submit_trial_vote', { targetId: 'p0' });
    assert.equal(sm.gameState.phase, 'day_result');
    assert.equal(sm.gameState.trialTie, true);
    assert.equal(sm.gameState.trialTarget, null);
  });
  test('Day 5 fixes: zoom-quiz empty fallback & leave reveal, blind-drawing empty guess & draw cap & timeout', () => {
    const zq = room('zoom-quiz', 3, 2, []);
    assert.ok(zq.gameState.items.length >= 24);
    assert.ok(zq.gameState.currentItem && typeof zq.gameState.currentItem.answer === 'string');
    const ans = zq.gameState.currentItem.answer;
    act(zq, 'p0', 'submit_answer', { answer: ans });
    act(zq, 'p1', 'submit_answer', { answer: ans });
    assert.equal(zq.gameState.phase, 'zooming');
    leave(zq, 'p2');
    assert.equal(zq.gameState.phase, 'reveal');

    const bd = room('blind-drawing', 3, 2, ['사과']);
    act(bd, 'p1', 'submit_guess', { guess: '   ' });
    assert.equal(bd.gameState.phase, 'drawing');
    act(bd, bd.gameState.drawerId, 'draw_line', { line: { fromX: NaN, fromY: 0, toX: 10, toY: 10 } });
    assert.equal(bd.gameState.drawPaths.length, 0);
    for (let i = 0; i < 2005; i++) bd.gameState.drawPaths.push({ fromX: 0, fromY: 0, toX: 1, toY: 1 });
    act(bd, bd.gameState.drawerId, 'draw_line', { line: { fromX: 0, fromY: 0, toX: 5, toY: 5 } });
    assert.equal(bd.gameState.drawPaths.length, 2005); // blocked once >= 2000
    now += 45000;
    advanceClock(bd, io);
    assert.equal(bd.gameState.phase, 'round_result');
    assert.equal(bd.gameState.correctPlayerId, null);

    const bp = room('bomb-party', 3);
    const syl = bp.gameState.currentSyllable;
    act(bp, 'p0', 'submit_word', { word: syl.repeat(45) });
    assert.equal(bp.gameState.currentHolderId, 'p0'); // >40 chars rejected
    act(bp, 'p0', 'submit_word', { word: `${syl}방` });
    assert.equal(bp.gameState.currentHolderId, 'p1');
    act(bp, 'p1', 'challenge_word');
    act(bp, 'p2', 'challenge_word');
    assert.equal(bp.gameState.lives.p0, 0);
    assert.equal(bp.gameState.lastWord, '');
    assert.equal(bp.gameState.lastWordSubmitterId, '');
  });
  console.log(`${passed} rule suites passed.`);
} finally { Date.now = originalNow; }
