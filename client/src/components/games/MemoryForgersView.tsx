// client/src/components/games/MemoryForgersView.tsx
import React, { useEffect, useState } from 'react';
import { Room } from '../../../../shared/types';
import { socket } from '../../socket';
import { CountdownTimer } from '../common/CountdownTimer';
import { sounds } from '../../utils/audio';
import { Send, Check, Eye, ArrowRight, Crown, Sparkles } from 'lucide-react';

interface Props {
  room: Room;
  myPlayerId: string;
}

const INSPIRATION_CHIPS = [
  '아무도 안 볼 줄 알고 혼자 리허설하다 딱 걸렸던 일',
  '졸음 때문에 말도 안 되는 장소에 내려서 패닉 온 일',
  '친구한테 보낼 뒷담화를 본인한테 잘못 보냈던 일',
  '자신만만하게 요리했다가 주방이 초토화된 일'
];

export const MemoryForgersView: React.FC<Props> = ({ room, myPlayerId }) => {
  const state = room.gameState;
  const [text, setText] = useState('');

  const roundIndex = state?.roundIndex ?? 0;
  const phase = state?.phase ?? '';

  // 라운드가 바뀔 때 입력창 초기화
  useEffect(() => {
    setText('');
  }, [roundIndex]);

  // 350ms 디바운스로 비공개 초안 서버 저장 (시간 초과 시 유지)
  useEffect(() => {
    if (phase !== 'writing') return;
    if (state?.submissions?.[myPlayerId]) return;
    const timer = setTimeout(() => {
      socket.emit('game:action', {
        type: 'update_draft',
        payload: { text: text.trim() }
      });
    }, 350);
    return () => clearTimeout(timer);
  }, [text, phase, myPlayerId, state?.submissions]);

  if (!state) return null;

  const isHost = room.hostId === myPlayerId;
  const isProtagonist = state.protagonistId === myPlayerId;
  const protagonist = room.players.find(p => p.id === state.protagonistId);
  const hasSubmitted = Boolean(state.submissions?.[myPlayerId]);
  const submittedCount = Object.keys(state.submissions || {}).length;
  const nonProtagonists = room.players.filter(p => p.id !== state.protagonistId);
  const voteCount = Object.keys(state.votes || {}).length;
  const myVote = state.votes?.[myPlayerId];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = text.trim();
    if (!cleaned || hasSubmitted) return;
    sounds.playClick();
    socket.emit('game:action', {
      type: 'submit_memory',
      payload: { text: cleaned }
    });
  };

  const handleVote = (entryId: string) => {
    if (isProtagonist || state.phase !== 'interrogation') return;
    sounds.playClick();
    socket.emit('game:action', {
      type: 'vote_memory',
      payload: { entryId }
    });
  };

  const handleRevealTruth = () => {
    if (!isHost) return;
    sounds.playVictory();
    socket.emit('game:action', { type: 'host_reveal_truth' });
  };

  const handleNextRound = () => {
    if (!isHost) return;
    sounds.playClick();
    socket.emit('game:action', { type: 'next_round' });
  };

  return (
    <div
      className="game-container"
      style={{
        maxWidth: '940px',
        width: '100%',
        overflowX: 'hidden',
        margin: '0 auto',
        padding: '16px 12px',
        boxSizing: 'border-box'
      }}
    >
      {/* 상단 라운드/타이머 바 */}
      <div
        className="glass-panel"
        style={{
          padding: '16px 20px',
          marginBottom: '20px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}
      >
        <div>
          <span className="badge-pill" style={{ background: '#F59E0B', color: '#000', fontWeight: 800 }}>
            라운드 {state.roundIndex + 1} / {state.totalRounds}
          </span>
          <h3 style={{ marginTop: '6px', fontSize: 'clamp(1.1rem, 3vw, 1.3rem)', fontWeight: 900, color: '#FFF' }}>
            🧠 기억 조작단: 없는 추억 배틀
          </h3>
        </div>

        {(state.phase === 'writing' || state.phase === 'interrogation') && (
          <CountdownTimer
            startedAt={state.startedAt}
            durationSec={state.phase === 'writing' ? (state.writingTimerSec || 35) : (state.interrogationTimerSec || 45)}
          />
        )}
      </div>

      {/* 주제 & 주인공 배너 */}
      <div
        className="glass-panel"
        style={{
          padding: '20px 22px',
          marginBottom: '20px',
          textAlign: 'center',
          background: isProtagonist
            ? 'linear-gradient(135deg, rgba(245,158,11,0.22), rgba(30,27,75,0.92))'
            : 'linear-gradient(135deg, rgba(139,92,246,0.22), rgba(20,24,42,0.95))',
          borderColor: isProtagonist ? '#F59E0B' : '#8B5CF6'
        }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
          <span
            className="badge-pill"
            style={{
              background: isProtagonist ? '#F59E0B' : '#8B5CF6',
              color: isProtagonist ? '#000' : '#FFF',
              fontWeight: 900
            }}
          >
            <Crown size={12} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
            이번 라운드 주인공: {protagonist?.avatar} {protagonist?.name}
          </span>
        </div>
        <h2 style={{ fontSize: 'clamp(1.15rem, 3.2vw, 1.45rem)', fontWeight: 900, color: '#FFF', lineHeight: 1.4, wordBreak: 'keep-all' }}>
          "{state.prompt}"
        </h2>
      </div>

      {/* 1. 동시 기억 작성 / 조작 페이즈 */}
      {state.phase === 'writing' && (
        <div className="glass-panel" style={{ padding: '24px 20px', textAlign: 'center' }}>
          {isProtagonist ? (
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '2.4rem', marginBottom: '6px' }}>👑</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#FBBF24', marginBottom: '6px' }}>
                진짜 당신의 기억 1가지를 들려주세요!
              </h3>
              <p style={{ color: '#CBD5E1', fontSize: '0.9rem', lineHeight: 1.55 }}>
                친구들이 당신인 척 가짜 추억을 지어내고 있습니다. 너무 뻔하지 않지만 솔직한 진짜 기억을 적으세요!
              </p>
            </div>
          ) : (
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '2.4rem', marginBottom: '6px' }}>🕵️</div>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 900, color: '#C4B5FD', marginBottom: '6px' }}>
                {protagonist?.name}님인 척 그럴듯한 가짜 추억을 조작하세요!
              </h3>
              <p style={{ color: '#CBD5E1', fontSize: '0.9rem', lineHeight: 1.55 }}>
                평소 {protagonist?.name}님의 말투와 성격을 떠올려 친구들이 속을 만한 가짜 기억을 지어내면 +120점!
              </p>
            </div>
          )}

          {!hasSubmitted ? (
            <form onSubmit={handleSubmit} style={{ maxWidth: '640px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <textarea
                className="input-field"
                value={text}
                onChange={(e) => setText(e.target.value.slice(0, 140))}
                placeholder={
                  isProtagonist
                    ? '실제로 겪었던 황당한 기억을 한두 문장으로 적어주세요...'
                    : `${protagonist?.name}님이 진짜 했을 것 같은 가짜 썰을 적어주세요...`
                }
                rows={3}
                maxLength={140}
                style={{ width: '100%', resize: 'vertical', fontSize: '0.98rem', lineHeight: 1.5, padding: '14px' }}
                autoFocus
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', justifyContent: 'center' }}>
                {INSPIRATION_CHIPS.map((chip, idx) => (
                  <button
                    type="button"
                    key={idx}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.75rem', padding: '5px 10px', opacity: 0.85 }}
                    onClick={() => setText(chip)}
                  >
                    <Sparkles size={12} /> {chip.slice(0, 18)}...
                  </button>
                ))}
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{text.length} / 140자 · 미제출 시 초안 자동 반영</span>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={!text.trim()}
                  style={{
                    background: isProtagonist ? '#F59E0B' : '#8B5CF6',
                    color: isProtagonist ? '#000' : '#FFF',
                    fontWeight: 900,
                    padding: '12px 26px'
                  }}
                >
                  <Send size={16} />
                  <span>{isProtagonist ? '진짜 기억 제출하기' : '가짜 기억 제출하기'}</span>
                </button>
              </div>
            </form>
          ) : (
            <div style={{ color: '#6EE7B7', fontWeight: 800, fontSize: '1.05rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '18px 0' }}>
              <Check size={20} />
              <span>제출 완료! 다른 친구들이 기억을 조작 중입니다...</span>
            </div>
          )}

          <div style={{ marginTop: '18px', fontSize: '0.9rem', color: '#FDE68A', fontWeight: 700 }}>
            현재 제출 완료: {submittedCount} / {room.players.length}명
          </div>
        </div>
      )}

      {/* 2. 동시 공개 & 음성 추궁·투표 페이즈 */}
      {state.phase === 'interrogation' && (
        <div>
          <div
            className="glass-panel"
            style={{
              padding: '14px 18px',
              marginBottom: '18px',
              textAlign: 'center',
              background: 'rgba(236,72,153,0.16)',
              borderColor: 'rgba(236,72,153,0.5)'
            }}
          >
            <div style={{ fontWeight: 900, color: '#F9A8D4', fontSize: '1rem' }}>
              {isProtagonist
                ? '👑 포커페이스를 유지하며 친구들의 날카로운 질문에 대답하세요!'
                : `🗣️ ${protagonist?.name}님에게 꼬치꼬치 캐물어 진짜 기억을 찾아 투표하세요!`}
            </div>
            <div style={{ fontSize: '0.84rem', color: '#E2E8F0', marginTop: '4px' }}>
              투표 진행: {voteCount} / {nonProtagonists.length}명 (본인이 조작한 기억에는 투표할 수 없습니다)
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '20px' }}>
            {(state.shuffledEntries || []).map((entry: any, idx: number) => {
              const isSelected = myVote === entry.entryId;
              const isMine = Boolean(entry.isMine);

              return (
                <div
                  key={entry.entryId}
                  className="glass-panel"
                  style={{
                    padding: '18px',
                    borderRadius: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '14px',
                    border: isSelected ? '2px solid #F59E0B' : isMine ? '1px dashed #8B5CF6' : '1px solid var(--border-glass)',
                    background: isSelected ? 'rgba(245,158,11,0.18)' : 'var(--bg-surface)',
                    animation: 'slideUp 0.35s ease'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '8px' }}>
                      <span className="badge-pill" style={{ background: 'rgba(255,255,255,0.12)', color: '#FFF', fontWeight: 800 }}>
                        기억 #{idx + 1}
                      </span>
                      {isMine && (
                        <span className="badge-pill" style={{ background: isProtagonist ? '#F59E0B' : '#8B5CF6', color: isProtagonist ? '#000' : '#FFF', fontSize: '0.7rem' }}>
                          {isProtagonist ? '내 진짜 기억' : '내가 조작한 기억'}
                        </span>
                      )}
                    </div>
                    <p style={{ color: '#F8FAFC', fontSize: '1rem', lineHeight: 1.6, fontWeight: 600, wordBreak: 'keep-all' }}>
                      "{entry.text}"
                    </p>
                  </div>

                  {!isProtagonist && (
                    <button
                      className="btn"
                      disabled={isMine}
                      onClick={() => handleVote(entry.entryId)}
                      style={{
                        width: '100%',
                        padding: '10px',
                        background: isMine ? 'rgba(255,255,255,0.06)' : isSelected ? '#F59E0B' : 'var(--bg-surface-elevated)',
                        color: isSelected ? '#000' : '#FFF',
                        fontWeight: 800,
                        border: isSelected ? '2px solid #FDE68A' : '1px solid var(--border-glass)'
                      }}
                    >
                      {isMine ? '내 조작 기억 (투표 불가)' : isSelected ? '✓ 진짜 기억으로 선택됨' : '이 기억이 진짜다!'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {isHost && (
            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={handleRevealTruth} style={{ background: '#EC4899', padding: '12px 28px' }}>
                <Eye size={16} />
                <span>지금 바로 진실 공개하기</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* 3. 진실 공개 & 점수 정산 페이즈 */}
      {state.phase === 'round_result' && state.roundBreakdown && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', marginBottom: '22px' }}>
            {(state.roundBreakdown.entries || []).map((entry: any, idx: number) => {
              const author = room.players.find(p => p.id === entry.authorId);
              const voters = (entry.voterIds || [])
                .map((vid: string) => room.players.find(p => p.id === vid))
                .filter(Boolean);

              return (
                <div
                  key={entry.entryId}
                  className="glass-panel"
                  style={{
                    padding: '18px',
                    borderRadius: '16px',
                    border: entry.isReal ? '2px solid #10B981' : '1px solid rgba(168,85,247,0.45)',
                    background: entry.isReal ? 'rgba(16,185,129,0.16)' : 'var(--bg-surface)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '10px',
                    animation: 'slideUp 0.35s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '6px' }}>
                    <span
                      className="badge-pill"
                      style={{
                        background: entry.isReal ? '#10B981' : '#8B5CF6',
                        color: '#FFF',
                        fontWeight: 900
                      }}
                    >
                      {entry.isReal ? `✅ 진짜 기억 (#${idx + 1})` : `🎭 조작된 기억 (#${idx + 1})`}
                    </span>
                    <span style={{ fontSize: '0.82rem', color: '#FDE68A', fontWeight: 700 }}>
                      작성: {author?.avatar} {author?.name}
                    </span>
                  </div>

                  <p style={{ color: '#FFF', fontSize: '0.98rem', lineHeight: 1.55, fontWeight: 600 }}>
                    "{entry.text}"
                  </p>

                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1', background: 'rgba(0,0,0,0.28)', borderRadius: '10px', padding: '8px 10px' }}>
                    {voters.length > 0 ? (
                      <>
                        {entry.isReal ? '🎯 맞힌 명탐정: ' : '🤣 완벽하게 속은 친구: '}
                        <strong>{voters.map((v: any) => `${v.avatar} ${v.name}`).join(', ')}</strong>
                      </>
                    ) : (
                      <span>{entry.isReal ? '😱 아무도 진짜 기억을 못 맞혔습니다!' : '👀 속은 친구 없음'}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 라운드 누적 점수 */}
          <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px' }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: 800, color: '#FDE68A', marginBottom: '10px' }}>
              📊 현재 누적 점수
            </h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              {[...room.players]
                .sort((a, b) => (state.scores?.[b.id] || 0) - (state.scores?.[a.id] || 0))
                .map(p => {
                  const delta = state.roundBreakdown?.deltas?.[p.id] || 0;
                  return (
                    <span key={p.id} className="badge-pill" style={{ background: 'rgba(255,255,255,0.08)', color: '#FFF', padding: '6px 12px', fontSize: '0.86rem' }}>
                      {p.avatar} {p.name}: <strong>{state.scores?.[p.id] || 0}점</strong>
                      {delta > 0 && <span style={{ color: '#6EE7B7', marginLeft: '5px' }}>(+{delta})</span>}
                    </span>
                  );
                })}
            </div>
          </div>

          {isHost ? (
            <div style={{ textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={handleNextRound} style={{ padding: '14px 32px', fontSize: '1rem' }}>
                <span>{state.roundIndex + 1 >= state.totalRounds ? '최종 결과 보기 🏆' : '다음 주인공으로 이동'}</span>
                <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              👑 방장이 다음 라운드로 진행할 수 있습니다.
            </p>
          )}
        </div>
      )}
    </div>
  );
};
