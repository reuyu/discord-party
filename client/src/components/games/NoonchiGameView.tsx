// client/src/components/games/NoonchiGameView.tsx
import React, { useEffect, useRef } from 'react';
import { Room } from '../../../../shared/types';
import { socket } from '../../socket';
import { CountdownTimer } from '../common/CountdownTimer';
import { sounds } from '../../utils/audio';
import { Sparkles, Heart, ArrowRight, CheckCircle2 } from 'lucide-react';

interface Props {
  room: Room;
  myPlayerId: string;
}

export const NoonchiGameView: React.FC<Props> = ({ room, myPlayerId }) => {
  const state = room.gameState;
  const prevPhaseRef = useRef<string>(state?.phase || 'playing');
  const prevHistoryLenRef = useRef<number>(state?.calledHistory?.length || 0);

  const isAlive = !!state?.alivePlayers?.includes(myPlayerId);
  const myLives = state?.lives?.[myPlayerId] ?? 0;
  const isHost = room.hostId === myPlayerId;
  const myCall = (state?.calledHistory || []).find((c: any) => c.playerId === myPlayerId);
  const hasCalled = !!myCall || !!state?.calledPlayerIds?.includes(myPlayerId);

  // 효과음 동기화
  useEffect(() => {
    if (!state) return;
    const historyLen = state.calledHistory?.length || 0;
    if (historyLen > prevHistoryLenRef.current && state.phase === 'playing') {
      sounds.playCorrect();
    }
    if (prevPhaseRef.current === 'playing' && (state.phase === 'clash' || state.phase === 'round_end')) {
      sounds.playWrong();
    }
    prevPhaseRef.current = state.phase;
    prevHistoryLenRef.current = historyLen;
  }, [state?.phase, state?.calledHistory?.length]);

  // 스페이스바로 숫자 외치기 지원
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && state?.phase === 'playing' && isAlive && !hasCalled) {
        e.preventDefault();
        sounds.playClick();
        socket.emit('game:action', { type: 'call_number' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state?.phase, isAlive, hasCalled]);

  if (!state) return null;

  const handleCallNumber = () => {
    if (state.phase !== 'playing' || !isAlive || hasCalled) return;
    sounds.playClick();
    socket.emit('game:action', { type: 'call_number' });
  };

  const handleNextRound = () => {
    if (!isHost) return;
    sounds.playClick();
    socket.emit('game:action', { type: 'next_round' });
  };

  const loserNames = (state.lastClashPlayers || [])
    .map((id: string) => room.players.find(p => p.id === id)?.name)
    .filter(Boolean)
    .join(', ');

  const reasonTitle =
    state.lastEventReason === 'clash'
      ? '💥 동시 외침 충돌!'
      : state.lastEventReason === 'timeout'
      ? '⏰ 시간 초과!'
      : '🐢 마지막 꼴찌 탈락!';

  return (
    <div
      className="game-container"
      style={{ maxWidth: '850px', width: '100%', overflowX: 'hidden', margin: '0 auto', padding: '16px 12px', textAlign: 'center', boxSizing: 'border-box' }}
    >
      {/* 상단 생존자 & 라운드 & 타이머 & 내 목숨 */}
      <div
        className="glass-panel"
        style={{ padding: '14px 20px', marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <div style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
            <span className="badge-pill" style={{ background: '#F97316', color: '#FFF' }}>
              {state.round || 1}라운드
            </span>
            <span className="badge-pill" style={{ background: 'rgba(255,255,255,0.1)', color: '#E2E8F0' }}>
              생존자: {state.alivePlayers?.length ?? 0} / {room.players.length}명
            </span>
          </div>
          <h3 style={{ marginTop: '6px', fontSize: '1.15rem', fontWeight: 800 }}>🔢 실시간 눈치 숫자 밟기</h3>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>내 하트:</span>
            {Array.from({ length: 3 }).map((_, idx) => (
              <Heart key={idx} size={18} fill={idx < myLives ? '#EF4444' : 'none'} color="#EF4444" />
            ))}
          </div>

          {state.phase === 'playing' && (
            <CountdownTimer
              startedAt={state.startedAt || Date.now()}
              durationSec={state.timerSec || 15}
            />
          )}
        </div>
      </div>

      {/* 중앙 메인 넘버 & 외치기 버튼 */}
      <div className="glass-panel" style={{ padding: '36px 20px', marginBottom: '20px' }}>
        <div style={{ fontSize: '1rem', color: '#A5B4FC', fontWeight: 700, marginBottom: '6px' }}>
          {state.phase === 'playing' ? '지금 외쳐야 할 다음 숫자' : '라운드 결과'}
        </div>
        <div style={{ fontSize: 'clamp(3.2rem, 12vw, 5rem)', fontWeight: 900, color: '#F97316', letterSpacing: '4px', margin: '10px 0 20px' }}>
          {state.currentNumber} !
        </div>

        {/* 지금까지 외쳐진 숫자 히스토리 배지 */}
        {(state.calledHistory || []).length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '24px' }}>
            {(state.calledHistory || []).map((entry: any, idx: number) => {
              const p = room.players.find(pl => pl.id === entry.playerId);
              return (
                <span
                  key={`${entry.playerId}-${idx}`}
                  className="badge-pill"
                  style={{
                    background: 'rgba(16, 185, 129, 0.2)',
                    border: '1px solid #10B981',
                    color: '#6EE7B7',
                    padding: '6px 12px',
                    fontSize: '0.88rem'
                  }}
                >
                  {entry.num}! {p?.avatar} {p?.name || '플레이어'}
                </span>
              );
            })}
          </div>
        )}

        {/* 거대 숫자 외치기 버튼 / 완료 상태 */}
        {state.phase === 'playing' && isAlive && !hasCalled && (
          <div style={{ marginTop: '12px' }}>
            <button
              className="btn btn-primary"
              onClick={handleCallNumber}
              style={{
                padding: '20px 44px',
                maxWidth: '100%',
                fontSize: 'clamp(1.15rem, 4.5vw, 1.4rem)',
                fontWeight: 900,
                background: 'linear-gradient(135deg, #F97316, #EF4444)',
                borderColor: '#F97316',
                boxShadow: '0 0 35px rgba(249, 115, 22, 0.5)',
                borderRadius: '20px',
                touchAction: 'manipulation'
              }}
            >
              <Sparkles size={22} />
              <span>💥 {state.currentNumber}! 외치기!</span>
            </button>
            <p style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              클릭 또는 Space바 · 0.45초 내 동시 클릭 시 동시 피해! 마지막 꼴찌도 하트 -1!
            </p>
          </div>
        )}

        {state.phase === 'playing' && isAlive && hasCalled && (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: 'rgba(16, 185, 129, 0.18)',
              border: '1px solid #10B981',
              padding: '14px 22px',
              borderRadius: '14px',
              color: '#6EE7B7',
              fontWeight: 800,
              fontSize: '0.98rem'
            }}
          >
            <CheckCircle2 size={20} />
            <span>✅ {myCall?.num ?? ''}! 외침 완료! 남은 인원의 눈치싸움을 지켜보세요...</span>
          </div>
        )}

        {state.phase === 'playing' && !isAlive && (
          <p style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>💀 탈락 (관전 중)</p>
        )}

        {/* 충돌 / 꼴찌 / 타임아웃 결과 안내 */}
        {(state.phase === 'clash' || state.phase === 'round_end') && (
          <div
            style={{
              marginTop: '16px',
              background: 'rgba(239, 68, 68, 0.2)',
              border: '1px solid #EF4444',
              padding: '18px',
              borderRadius: '14px',
              color: '#FCA5A5',
              fontWeight: 700
            }}
          >
            <div style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: '6px', color: '#FECACA' }}>
              {reasonTitle}
            </div>
            <div>
              {loserNames ? `${loserNames} 님이 하트 1개를 잃었습니다!` : '아무도 피해를 입지 않았습니다.'}
            </div>

            {isHost ? (
              <button
                className="btn btn-primary"
                onClick={handleNextRound}
                style={{ marginTop: '14px', padding: '12px 28px', background: '#F97316', borderColor: '#F97316' }}
              >
                <span>다음 라운드 시작</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <p style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '0.9rem', fontWeight: 600 }}>
                👑 방장이 다음 라운드를 시작할 수 있습니다.
              </p>
            )}
          </div>
        )}
      </div>

      {/* 실시간 생존 플레이어 카드 그리드 */}
      <div className="glass-panel" style={{ padding: '18px 20px' }}>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, marginBottom: '12px', color: '#A5B4FC' }}>
          👥 참가자 생존 현황
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
          {room.players.map(p => {
            const lives = state.lives?.[p.id] ?? 0;
            const isEliminated = lives <= 0;
            const called = state.calledPlayerIds?.includes(p.id);
            return (
              <div
                key={p.id}
                className="badge-pill"
                style={{
                  background: isEliminated
                    ? 'rgba(255,255,255,0.05)'
                    : called
                    ? 'rgba(16, 185, 129, 0.18)'
                    : 'var(--bg-surface-elevated)',
                  border: isEliminated
                    ? '1px dashed #666'
                    : called
                    ? '1px solid #10B981'
                    : '1px solid var(--border-glass)',
                  padding: '8px 14px',
                  color: isEliminated ? 'var(--text-muted)' : '#FFF'
                }}
              >
                {p.avatar} <strong>{p.name}</strong> ({lives}하트) {isEliminated ? '💀' : called ? '✅' : '🟢'}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
