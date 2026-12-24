// client/src/components/games/ClickerClashView.tsx
import React, { useState, useEffect } from 'react';
import { Room } from '../../../../shared/types';
import { socket } from '../../socket';
import { CountdownTimer } from '../common/CountdownTimer';
import { sounds } from '../../utils/audio';
import { Flame, Keyboard, MousePointerClick } from 'lucide-react';

interface Props {
  room: Room;
  myPlayerId: string;
}

export const ClickerClashView: React.FC<Props> = ({ room, myPlayerId }) => {
  const state = room.gameState;
  const [countdown, setCountdown] = useState(3);
  const lastPlayedRef = React.useRef<number>(4);

  // 서버 startedAt 기준 3-2-1 카운트다운 동기화 (start_battle은 서버 Clock 소유)
  useEffect(() => {
    if (state?.phase !== 'countdown') {
      lastPlayedRef.current = 4;
      return;
    }
    const update = () => {
      const remaining = Math.max(0, Math.ceil(((state.startedAt || Date.now()) - Date.now()) / 1000));
      setCountdown(remaining);
      if (remaining < lastPlayedRef.current) {
        lastPlayedRef.current = remaining;
        sounds.playCountdown(remaining === 0);
      }
    };
    update();
    const timer = setInterval(update, 100);
    return () => clearInterval(timer);
  }, [state?.phase, state?.startedAt]);

  // 스페이스바 전용 키보드 리스너 바인딩 (키 꾹 누르기 auto-repeat 치트 차단)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !e.repeat && state?.phase === 'battle') {
        e.preventDefault();
        sounds.playClick();
        socket.emit('game:action', { type: 'click' });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state?.phase]);

  if (!state) return null;

  const myClicks = state.clicks?.[myPlayerId] || 0;

  const handleManualPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (state.phase !== 'battle') return;
    e.preventDefault();
    sounds.playClick();
    socket.emit('game:action', { type: 'click' });
  };

  // 최대 클릭 수 기준 프로그레스 계산
  const maxClicks = Math.max(1, ...Object.values(state.clicks || {}).map((v: any) => Number(v) || 0));

  return (
    <div className="game-container" style={{ maxWidth: '850px', width: '100%', overflowX: 'hidden', margin: '0 auto', padding: '16px 12px', textAlign: 'center', boxSizing: 'border-box' }}>
      {/* 상단 라운드 정보 & 타이머 */}
      <div className="glass-panel" style={{ padding: '16px 20px', marginBottom: '20px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ textAlign: 'left' }}>
          <span className="badge-pill" style={{ background: '#EF4444', color: '#FFF' }}>
            10초 광속 스피드전
          </span>
          <h3 style={{ marginTop: '6px', fontSize: '1.2rem', fontWeight: 800 }}>⚡ 초광속 연타 배틀</h3>
        </div>

        {state.phase === 'battle' && (
          <CountdownTimer
            startedAt={state.startedAt}
            durationSec={state.timeLimitSec || 10}
          />
        )}
      </div>

      {/* 1. 카운트다운 페이즈 */}
      {state.phase === 'countdown' && (
        <div className="glass-panel" style={{ padding: '48px 20px', marginBottom: '20px' }}>
          <div style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '16px', wordBreak: 'keep-all' }}>
            키보드 <strong style={{ color: '#FBBF24' }}>[스페이스바]</strong> 또는 화면 터치 준비!
          </div>
          <div style={{ fontSize: 'clamp(4rem, 16vw, 7rem)', fontWeight: 900, color: '#EF4444', animation: 'pulse 1s infinite' }}>
            {countdown > 0 ? countdown : 'GO!'}
          </div>
        </div>
      )}

      {/* 2. 배틀 페이즈 */}
      {state.phase === 'battle' && (
        <div>
          {/* 내 연타 점수 & 스페이스바/화면 터치 버튼 */}
          <div
            className="glass-panel"
            onPointerDown={handleManualPointerDown}
            style={{
              padding: '36px 16px',
              marginBottom: '24px',
              cursor: 'pointer',
              touchAction: 'manipulation',
              background: 'radial-gradient(circle, rgba(239,68,68,0.25) 0%, rgba(18,16,38,0.95) 80%)',
              border: '2px solid #EF4444',
              userSelect: 'none'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', color: '#F87171', fontWeight: 800 }}>
              <Flame size={24} />
              <span>내 실시간 연타 횟수</span>
            </div>

            <div style={{ fontSize: 'clamp(3.6rem, 14vw, 5.5rem)', fontWeight: 900, color: '#FFF', margin: '10px 0' }}>
              {myClicks}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px', color: '#A5B4FC', fontSize: '0.95rem', fontWeight: 700 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Keyboard size={18} /> [SPACEBAR 연타]
              </span>
              <span>또는</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MousePointerClick size={18} /> [이 영역 마구 터치/클릭!]
              </span>
            </div>
          </div>

          {/* 실시간 전체 랭킹 게이지 바 */}
          <div className="glass-panel" style={{ padding: '20px', textAlign: 'left' }}>
            <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#A5B4FC', marginBottom: '16px' }}>
              📊 실시간 연타 순위
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[...room.players]
                .sort((a, b) => (state.clicks?.[b.id] || 0) - (state.clicks?.[a.id] || 0))
                .map((p, idx) => {
                  const clicks = state.clicks?.[p.id] || 0;
                  const ratio = Math.min(100, Math.round((clicks / maxClicks) * 100));
                  const isMe = p.id === myPlayerId;

                  return (
                    <div key={p.id}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', fontWeight: 800, marginBottom: '4px' }}>
                        <span style={{ color: isMe ? '#FBBF24' : '#FFF' }}>
                          {idx + 1}위: {p.avatar} {p.name} {isMe && '(나)'}
                        </span>
                        <span style={{ color: '#EF4444' }}>{clicks}회 (CPS: {(clicks / 10).toFixed(1)})</span>
                      </div>
                      <div style={{ width: '100%', height: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '5px', overflow: 'hidden' }}>
                        <div
                          style={{
                            width: `${ratio}%`,
                            height: '100%',
                            background: isMe ? 'linear-gradient(90deg, #F59E0B, #EF4444)' : '#6366F1',
                            transition: 'width 0.1s ease'
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
