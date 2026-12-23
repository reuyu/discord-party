// client/src/components/games/SnakeRoyaleView.tsx
import React, { useEffect, useRef } from 'react';
import { Room } from '../../../../shared/types';
import { socket } from '../../socket';
import { useLanguage } from '../../i18n/LanguageContext';

interface Props {
  room: Room;
  myPlayerId: string;
}

export const SnakeRoyaleView: React.FC<Props> = ({ room, myPlayerId }) => {
  const { language } = useLanguage();
  const state = room.gameState;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const sendDirection = (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => {
    socket.emit('game:action', { type: 'change_dir', payload: { dir } });
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartRef.current = { x: t.clientX, y: t.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const t = e.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) sendDirection(dx > 0 ? 'RIGHT' : 'LEFT');
    else sendDirection(dy > 0 ? 'DOWN' : 'UP');
  };

  useEffect(() => {
    // 키보드 방향키 이벤트 리스너
    const handleKeyDown = (e: KeyboardEvent) => {
      let dir = '';
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') dir = 'UP';
      else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') dir = 'DOWN';
      else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') dir = 'LEFT';
      else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') dir = 'RIGHT';

      if (dir) {
        e.preventDefault();
        socket.emit('game:action', { type: 'change_dir', payload: { dir } });
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [room.hostId, myPlayerId, state?.phase]);

  // Canvas 렌더링 루프
  useEffect(() => {
    if (!canvasRef.current || !state) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const gridSize = state.gridSize || 26;
    const cellSize = canvas.width / gridSize;
    const isCountdown = state.phase === 'countdown';

    // 배경 지우기 (우주/사이버 네온 다크)
    ctx.fillStyle = '#070913';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 그리드 선 그리기
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= gridSize; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    const inset = (state.zoneInset || 0) * cellSize;
    ctx.fillStyle = 'rgba(239,68,68,.42)';
    ctx.fillRect(0, 0, canvas.width, inset);
    ctx.fillRect(0, canvas.height - inset, canvas.width, inset);
    ctx.fillRect(0, inset, inset, canvas.height - inset * 2);
    ctx.fillRect(canvas.width - inset, inset, inset, canvas.height - inset * 2);
    ctx.strokeStyle = '#ef4444'; ctx.lineWidth = 2;
    ctx.strokeRect(inset, inset, canvas.width - inset * 2, canvas.height - inset * 2);

    // 사과 렌더링 (글로우 효과가 있는 빨간 사과)
    (state.apples || []).forEach((apple: any) => {
      ctx.fillStyle = '#EF4444';
      ctx.shadowColor = '#EF4444';
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(
        apple.x * cellSize + cellSize / 2,
        apple.y * cellSize + cellSize / 2,
        cellSize / 2.6,
        0,
        Math.PI * 2
      );
      ctx.fill();
      ctx.shadowBlur = 0; // 초기화
    });

    // 지렁이 렌더링
    const snakes = Object.values(state.snakes || {}) as any[];

    snakes.forEach(snake => {
      if (!snake.alive) return;
      const isMe = snake.id === myPlayerId;

      snake.body.forEach((part: any, idx: number) => {
        if (idx === 0) {
          // 머리
          ctx.fillStyle = isMe ? '#FBBF24' : '#FFFFFF';
          ctx.shadowColor = isMe ? '#F59E0B' : 'rgba(255,255,255,0.5)';
          ctx.shadowBlur = isMe ? 12 : 4;
          ctx.beginPath();
          ctx.roundRect(
            part.x * cellSize + 1,
            part.y * cellSize + 1,
            cellSize - 2,
            cellSize - 2,
            4
          );
          ctx.fill();
          ctx.shadowBlur = 0;

          // 머리 눈 렌더링
          ctx.fillStyle = '#000';
          ctx.beginPath();
          ctx.arc(part.x * cellSize + cellSize * 0.35, part.y * cellSize + cellSize * 0.35, 2, 0, Math.PI * 2);
          ctx.arc(part.x * cellSize + cellSize * 0.65, part.y * cellSize + cellSize * 0.35, 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // 몸통
          ctx.fillStyle = snake.color || '#10B981';
          ctx.beginPath();
          ctx.roundRect(
            part.x * cellSize + 1.5,
            part.y * cellSize + 1.5,
            cellSize - 3,
            cellSize - 3,
            3
          );
          ctx.fill();
        }
      });
    });

    // 닉네임 핀 및 하이라이트 렌더링 (카운트다운 및 인게임 공통 지원)
    snakes.forEach(snake => {
      if (!snake.alive || !snake.body[0]) return;
      const head = snake.body[0];
      const isMe = snake.id === myPlayerId;
      const hX = head.x * cellSize + cellSize / 2;
      const hY = head.y * cellSize;

      if (isMe) {
        // [내 뱀 머리 위] 커다란 네온 옐로우 화살표 핀 및 닉네임 박스
        ctx.save();

        // 펄스 링 애니메이션
        const time = Date.now() / 300;
        const pulseRadius = cellSize * (1.2 + Math.sin(time) * 0.2);
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#F59E0B';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(hX, hY + cellSize / 2, pulseRadius, 0, Math.PI * 2);
        ctx.stroke();

        // 화살표 핀 (▼)
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath();
        ctx.moveTo(hX, hY - 3);
        ctx.lineTo(hX - 6, hY - 11);
        ctx.lineTo(hX + 6, hY - 11);
        ctx.closePath();
        ctx.fill();

        // 라벨 배경 박스
        const label = `★ 나 (${snake.name})`;
        ctx.font = 'bold 12px sans-serif';
        const textWidth = ctx.measureText(label).width;
        const padX = 8;
        const boxW = textWidth + padX * 2;
        const boxH = 20;
        const boxX = hX - boxW / 2;
        const boxY = hY - 11 - boxH;

        ctx.fillStyle = '#F59E0B';
        ctx.shadowColor = 'rgba(245, 158, 11, 0.6)';
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 6);
        ctx.fill();

        // 라벨 텍스트
        ctx.fillStyle = '#000';
        ctx.shadowBlur = 0;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, hX, boxY + boxH / 2);

        ctx.restore();
      } else if (isCountdown) {
        // 카운트다운 동안 상대방 머리 위에도 닉네임 라벨 렌더링
        ctx.save();
        const label = `${snake.name}`;
        ctx.font = 'bold 11px sans-serif';
        const textWidth = ctx.measureText(label).width;
        const boxW = textWidth + 12;
        const boxH = 18;
        const boxX = hX - boxW / 2;
        const boxY = hY - 8 - boxH;

        ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
        ctx.strokeStyle = snake.color || '#94A3B8';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(boxX, boxY, boxW, boxH, 5);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#FFF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, hX, boxY + boxH / 2);
        ctx.restore();
      }
    });
  }, [state, myPlayerId]);

  if (!state) return null;

  const mySnake = state.snakes?.[myPlayerId];
  const isCountdown = state.phase === 'countdown';

  return (
    <div className="game-container" style={{ maxWidth: '850px', width: '100%', overflowX: 'hidden', margin: '0 auto', padding: '16px 12px', textAlign: 'center', boxSizing: 'border-box' }}>
      <div className="glass-panel" style={{ padding: '14px 18px', marginBottom: '16px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
            <span className="badge-pill" style={{ background: '#10B981', color: '#FFF' }}>
              🐍 꼬리잡기 ({state.gridSize}×{state.gridSize})
            </span>
            <span className="badge-pill" style={{ background: 'rgba(255,255,255,0.1)', color: '#E2E8F0' }}>
              생존: {state.alivePlayers?.length ?? 0} / {room.players.length}명
            </span>
            {(state.zoneInset || 0) > 0 && (
              <span className="badge-pill" style={{ background: 'rgba(239,68,68,0.25)', color: '#FCA5A5', border: '1px solid #EF4444' }}>
                🔥 자기장 축소 {state.zoneInset}단계
              </span>
            )}
          </div>
          <h3 style={{ marginTop: '6px', fontSize: '1.05rem', fontWeight: 800 }}>
            {isCountdown
              ? '⏳ 게임 시작 준비! 내 지렁이 위치를 확인하세요!'
              : mySnake?.alive
              ? '🟢 생존 중! 사과를 먹고 상대를 들이받으세요!'
              : '💀 탈락 (관전 중)'}
          </h3>
        </div>
        <div style={{ color: '#FBBF24', fontWeight: 800 }}>
          🍎 먹은 사과: {state.appleStats?.[myPlayerId] || 0}개
        </div>
      </div>

      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ position: 'relative', width: '100%', maxWidth: '612px', margin: '0 auto', touchAction: 'none' }}
      >
        <div className="glass-panel" style={{ padding: '12px', borderRadius: '16px', background: '#07090E', width: '100%', boxSizing: 'border-box' }}>
          <canvas
            ref={canvasRef}
            width={580}
            height={580}
            style={{
              width: '100%',
              maxWidth: '580px',
              aspectRatio: '1 / 1',
              height: 'auto',
              display: 'block',
              margin: '0 auto',
              touchAction: 'none',
              borderRadius: '12px',
              border: '2px solid rgba(99, 102, 241, 0.4)',
              boxShadow: '0 0 30px rgba(0,0,0,0.9)'
            }}
          />
        </div>

        {/* 3-2-1 카운트다운 오버레이 */}
        {isCountdown && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 10
          }}>
            <div style={{
              fontSize: 'clamp(3.2rem, 12vw, 6rem)',
              fontWeight: 900,
              color: '#FBBF24',
              textShadow: '0 0 30px #F59E0B, 0 0 60px #F59E0B',
              animation: 'bounce 0.8s infinite'
            }}>
              {state.countdownSec > 0 ? state.countdownSec : 'START!'}
            </div>
            <div style={{
              background: 'rgba(0,0,0,0.75)',
              padding: '8px 16px',
              borderRadius: '20px',
              border: '1px solid #FBBF24',
              color: '#FFF',
              fontWeight: 800,
              fontSize: '0.9rem',
              marginTop: '10px',
              whiteSpace: 'nowrap'
            }}>
              {language === 'ko' ? '📍 노란색 ★ 핀이 당신의 지렁이입니다!' : '📍 Yellow ★ pin marks your snake!'}
            </div>
          </div>
        )}
      </div>

      {/* 모바일/마우스 조작 지원 버튼 (터치 스와이프도 지원) */}
      <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
        <button
          className="btn btn-secondary"
          onClick={() => sendDirection('UP')}
          style={{ width: '64px', height: '48px', fontWeight: 900, fontSize: '1.2rem', touchAction: 'manipulation' }}
        >
          ▲
        </button>
        <div style={{ display: 'flex', gap: '14px' }}>
          <button
            className="btn btn-secondary"
            onClick={() => sendDirection('LEFT')}
            style={{ width: '64px', height: '48px', fontWeight: 900, fontSize: '1.2rem', touchAction: 'manipulation' }}
          >
            ◀
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => sendDirection('DOWN')}
            style={{ width: '64px', height: '48px', fontWeight: 900, fontSize: '1.2rem', touchAction: 'manipulation' }}
          >
            ▼
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => sendDirection('RIGHT')}
            style={{ width: '64px', height: '48px', fontWeight: 900, fontSize: '1.2rem', touchAction: 'manipulation' }}
          >
            ▶
          </button>
        </div>
      </div>
    </div>
  );
};
