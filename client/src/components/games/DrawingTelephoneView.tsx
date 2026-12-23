// client/src/components/games/DrawingTelephoneView.tsx
import React, { useEffect, useRef, useState } from 'react';
import { Room } from '../../../../shared/types';
import { socket } from '../../socket';
import { CountdownTimer } from '../common/CountdownTimer';
import { sounds } from '../../utils/audio';
import { Send, Dices, Undo2, Trash2, Eraser, Check, Edit3, Heart, ArrowRight, Sparkles } from 'lucide-react';

interface Props {
  room: Room;
  myPlayerId: string;
}

const RANDOM_PROMPTS = [
  '화장실 급한 아이언맨',
  '치킨 훔쳐 먹는 펭귄',
  '월요일 아침 출근하는 좀비',
  '소개팅 망친 외계인',
  '라면 끓이는 공룡',
  '지하철 놓친 스파이더맨',
  '로또 1등 당첨된 강아지',
  '코딩하다 화난 고양이',
  '배달 늦어서 우는 토끼',
  '시험 망치고 춤추는 오리',
  '노래방 마이크 안 놓는 사자',
  '버스에서 졸다가 역 놓친 기린',
  '다이어트 결심하고 피자 먹는 곰',
  '모기 잡다 선풍기 부순 닌자',
  '런닝머신에서 날아간 판다',
  '양말 짝짝이인 비밀 요원 여우',
  '우주선 주차하다 긁은 로봇',
  '비 오는 날 아이스크림 떨군 유령',
  '카페에서 노트북 쏟은 마법사',
  '단체사진에서 눈 감은 호랑이',
  '수업 시간에 몰래 떡볶이 먹는 학생',
  '엘리베이터에서 방귀 낀 직장인',
  '엄마한테 등짝 맞는 슈퍼맨',
  '번지점프 직전 후회하는 햄스터',
  '헬스장 거울만 보는 개구리',
  '눈사람이랑 싸우는 북극곰',
  '바나나 껍질 밟은 대통령',
  '유튜브 촬영하다 넘어진 고릴라',
  '치과 의자에서 도망치는 드라큘라',
  '배터리 1% 남은 탐험가',
  '짜장면 먹다 흰 티에 튄 백설공주',
  '택시 안 잡혀서 뛰는 산타클로스',
  '와이파이 끊겨서 절규하는 해커',
  '수영장에서 튜브 뒤집힌 아기 코끼리',
  '피아노 치다가 잠든 베토벤',
  '캠핑 갔다가 텐트 날아간 부부'
];

const PALETTE = ['#0F172A', '#EF4444', '#F97316', '#EAB308', '#10B981', '#3B82F6', '#8B5CF6', '#EC4899'];
const BRUSH_SIZES = [
  { label: '얇게', size: 3 },
  { label: '보통', size: 7 },
  { label: '굵게', size: 15 }
];

type Stroke = {
  color: string;
  size: number;
  points: [number, number][];
};

export const DrawingTelephoneView: React.FC<Props> = ({ room, myPlayerId }) => {
  const state = room.gameState;
  const [textInput, setTextInput] = useState('');
  const [color, setColor] = useState(PALETTE[0]);
  const [brushSize, setBrushSize] = useState(7);
  const [isEraser, setIsEraser] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(state?.timerSec || 25);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const isDrawingRef = useRef(false);
  const draftTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prevRevealKeyRef = useRef<string>('');

  const isHost = room.hostId === myPlayerId;
  const step = state?.step || 1;
  const totalSteps = state?.totalSteps || 3;
  const stepKind: 'prompt' | 'draw' | 'guess' = state?.stepKind || 'prompt';
  const mySubmission = state?.currentSubmissions?.[myPlayerId];
  const isSubmitted = mySubmission !== undefined;

  // 현재 스텝에서 나에게 배정된 앨범
  const myAlbumId = Object.keys(state?.schedule || {}).find(
    originId => state.schedule[originId]?.[step - 1] === myPlayerId
  );
  const myAlbum = myAlbumId ? state?.albums?.[myAlbumId] : null;
  const previousEntry = myAlbum?.entries?.length ? myAlbum.entries[myAlbum.entries.length - 1] : null;

  const redrawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const drawStroke = (st: Stroke) => {
      if (st.points.length === 0) return;
      ctx.strokeStyle = st.color;
      ctx.fillStyle = st.color;
      ctx.lineWidth = st.size;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (st.points.length === 1) {
        ctx.beginPath();
        ctx.arc(st.points[0][0], st.points[0][1], st.size / 2, 0, Math.PI * 2);
        ctx.fill();
        return;
      }
      ctx.beginPath();
      ctx.moveTo(st.points[0][0], st.points[0][1]);
      for (let i = 1; i < st.points.length; i++) {
        ctx.lineTo(st.points[i][0], st.points[i][1]);
      }
      ctx.stroke();
    };

    for (const st of strokesRef.current) drawStroke(st);
    if (activeStrokeRef.current) drawStroke(activeStrokeRef.current);
  };

  // 스텝 전환 시 입력/캔버스 초기화
  useEffect(() => {
    setTextInput('');
    strokesRef.current = [];
    activeStrokeRef.current = null;
    isDrawingRef.current = false;
    setIsEraser(false);
    if (draftTimerRef.current) {
      clearTimeout(draftTimerRef.current);
      draftTimerRef.current = null;
    }
    if (stepKind === 'draw') {
      requestAnimationFrame(redrawCanvas);
    }
  }, [step, stepKind]);

  // 패닉 카운트다운 표시 (10초 이하 경고)
  useEffect(() => {
    if (state?.phase !== 'playing') return;
    const tick = () => {
      const elapsed = Math.floor((Date.now() - (state.startedAt || Date.now())) / 1000);
      setSecondsLeft(Math.max(0, (state.timerSec || 25) - elapsed));
    };
    tick();
    const id = setInterval(tick, 250);
    return () => clearInterval(id);
  }, [state?.phase, state?.startedAt, state?.timerSec]);

  // 텍스트 초안 디바운스 전송 (타임아웃 보존)
  useEffect(() => {
    if (state?.phase !== 'playing' || stepKind === 'draw' || isSubmitted) return;
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    const trimmed = textInput.trim();
    if (!trimmed) return;
    const targetStep = step;
    const targetKind = stepKind;
    draftTimerRef.current = setTimeout(() => {
      socket.emit('game:action', {
        type: 'update_draft',
        payload: { content: trimmed, step: targetStep, kind: targetKind }
      });
    }, 350);
    return () => {
      if (draftTimerRef.current) {
        clearTimeout(draftTimerRef.current);
        draftTimerRef.current = null;
      }
    };
  }, [textInput, state?.phase, step, stepKind, isSubmitted]);

  // 쇼케이스 공개 사운드
  useEffect(() => {
    if (state?.phase !== 'showcase') {
      prevRevealKeyRef.current = '';
      return;
    }
    const key = `${state.currentAlbumId}:${state.revealIndex}`;
    if (prevRevealKeyRef.current && prevRevealKeyRef.current !== key) {
      sounds.playCorrect();
    }
    prevRevealKeyRef.current = key;
  }, [state?.phase, state?.currentAlbumId, state?.revealIndex]);

  if (!state) return null;

  const scheduleDrawDraft = () => {
    const canvas = canvasRef.current;
    if (!canvas || isSubmitted || stepKind !== 'draw') return;
    if (draftTimerRef.current) clearTimeout(draftTimerRef.current);
    const targetStep = step;
    const targetKind = stepKind;
    draftTimerRef.current = setTimeout(() => {
      if (!canvasRef.current) return;
      const dataUrl = canvasRef.current.toDataURL('image/jpeg', 0.6);
      socket.emit('game:action', {
        type: 'update_draft',
        payload: { content: dataUrl, step: targetStep, kind: targetKind }
      });
    }, 300);
  };

  const getCanvasCoords = (e: React.PointerEvent<HTMLCanvasElement>): [number, number] | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    return [
      ((e.clientX - rect.left) / rect.width) * canvas.width,
      ((e.clientY - rect.top) / rect.height) * canvas.height
    ];
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (isSubmitted || stepKind !== 'draw') return;
    const pt = getCanvasCoords(e);
    if (!pt) return;
    e.preventDefault();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // 일부 환경 미지원 무시
    }
    isDrawingRef.current = true;
    activeStrokeRef.current = {
      color: isEraser ? '#FFFFFF' : color,
      size: isEraser ? Math.max(16, brushSize * 2) : brushSize,
      points: [pt]
    };
    redrawCanvas();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !activeStrokeRef.current || isSubmitted) return;
    const pt = getCanvasCoords(e);
    if (!pt) return;
    e.preventDefault();
    activeStrokeRef.current.points.push(pt);
    redrawCanvas();
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (activeStrokeRef.current && activeStrokeRef.current.points.length > 0) {
      strokesRef.current.push(activeStrokeRef.current);
      activeStrokeRef.current = null;
      redrawCanvas();
      scheduleDrawDraft();
    }
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    sounds.playClick();
    strokesRef.current.pop();
    redrawCanvas();
    scheduleDrawDraft();
  };

  const handleClear = () => {
    sounds.playClick();
    strokesRef.current = [];
    activeStrokeRef.current = null;
    redrawCanvas();
    scheduleDrawDraft();
  };

  const handleRandomPrompt = () => {
    sounds.playClick();
    const pick = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
    setTextInput(pick);
  };

  const handleSubmitText = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed) return;
    if (draftTimerRef.current) {
      clearTimeout(draftTimerRef.current);
      draftTimerRef.current = null;
    }
    sounds.playClick();
    socket.emit('game:action', {
      type: 'submit_entry',
      payload: { content: trimmed, step, kind: stepKind }
    });
  };

  const handleSubmitDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas || stepKind !== 'draw') return;
    if (draftTimerRef.current) {
      clearTimeout(draftTimerRef.current);
      draftTimerRef.current = null;
    }
    sounds.playClick();
    const dataUrl = canvas.toDataURL('image/jpeg', 0.65);
    socket.emit('game:action', {
      type: 'submit_entry',
      payload: { content: dataUrl, step, kind: stepKind }
    });
  };

  const handleCancelSubmission = () => {
    sounds.playClick();
    socket.emit('game:action', { type: 'cancel_submission', payload: { step, kind: stepKind } });
    if (stepKind === 'draw') {
      requestAnimationFrame(redrawCanvas);
    }
  };

  const isPanic = state.phase === 'playing' && secondsLeft <= 10;
  const submittedCount = Object.keys(state.currentSubmissions || {}).length;
  const stepBadge =
    state.phase === 'showcase'
      ? '🎬 대환장 앨범 극장'
      : stepKind === 'prompt'
      ? `✨ ${step}/${totalSteps}단계: 막장 제시어 작성`
      : stepKind === 'draw'
      ? `🎨 ${step}/${totalSteps}단계: 광속 그림 그리기!`
      : `💬 ${step}/${totalSteps}단계: 도대체 뭘 그린 거야?!`;

  // 쇼케이스 데이터
  const albumList = Object.values(state.albums || {}) as any[];
  const activeAlbum = state.albums?.[state.currentAlbumId] || albumList[0];
  const entries: any[] = activeAlbum?.entries || [];
  const revealIndex = Math.min(state.revealIndex ?? 0, Math.max(0, entries.length - 1));
  const revealedEntries = entries.slice(0, revealIndex + 1);
  const currentLikes: string[] = (activeAlbum && state.albumLikes?.[activeAlbum.originAuthorId]) || [];
  const hasLikedCurrent = currentLikes.includes(myPlayerId);

  return (
    <div
      className="game-container"
      style={{ maxWidth: '860px', width: '100%', overflowX: 'hidden', margin: '0 auto', padding: '16px 12px', textAlign: 'center', boxSizing: 'border-box' }}
    >
      {/* 상단 상태 바 */}
      <div
        className="glass-panel"
        style={{
          padding: '14px 18px',
          marginBottom: '16px',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '10px',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderColor: isPanic ? '#EF4444' : undefined,
          boxShadow: isPanic ? '0 0 24px rgba(239, 68, 68, 0.45)' : undefined
        }}
      >
        <div style={{ textAlign: 'left' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <span className="badge-pill" style={{ background: isPanic ? '#EF4444' : '#EC4899', color: '#FFF' }}>
              {stepBadge}
            </span>
            {state.phase === 'playing' && (
              <span className="badge-pill" style={{ background: 'rgba(255,255,255,0.1)', color: '#E2E8F0' }}>
                제출: {submittedCount} / {room.players.length}명
              </span>
            )}
          </div>
          <h3 style={{ marginTop: '6px', fontSize: '1.15rem', fontWeight: 900 }}>🎨 막장 그림 전화기</h3>
        </div>

        {state.phase === 'playing' && (
          <CountdownTimer
            startedAt={state.startedAt || Date.now()}
            durationSec={state.timerSec || 25}
          />
        )}
      </div>

      {/* 패닉 알림 배너 */}
      {isPanic && !isSubmitted && (
        <div
          style={{
            background: 'rgba(239, 68, 68, 0.25)',
            border: '1px solid #EF4444',
            color: '#FECACA',
            padding: '8px 14px',
            borderRadius: '12px',
            fontWeight: 900,
            fontSize: '0.92rem',
            marginBottom: '14px',
            animation: 'pulse 0.7s infinite'
          }}
        >
          🚨 마감 임박! {secondsLeft}초 남음! 지금 제출 안 하면 그대로 넘어가요!!
        </div>
      )}

      {/* === 1. 플레이 페이즈 === */}
      {state.phase === 'playing' && (
        <div className="glass-panel" style={{ padding: '24px 16px', textAlign: 'center' }}>
          {isSubmitted ? (
            <div style={{ padding: '20px 10px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  background: 'rgba(16, 185, 129, 0.2)',
                  border: '1px solid #10B981',
                  padding: '10px 18px',
                  borderRadius: '14px',
                  color: '#6EE7B7',
                  fontWeight: 800,
                  marginBottom: '16px'
                }}
              >
                <Check size={18} />
                <span>제출 완료! 다른 친구들이 대참사를 만드는 중... ({submittedCount} / {room.players.length}명)</span>
              </div>

              {stepKind === 'draw' ? (
                <div style={{ maxWidth: '420px', margin: '0 auto 16px', borderRadius: '12px', overflow: 'hidden', border: '2px solid #10B981', background: '#FFF' }}>
                  <img src={mySubmission} alt="내 제출 그림" style={{ width: '100%', display: 'block' }} />
                </div>
              ) : (
                <div style={{ fontSize: '1.2rem', fontWeight: 900, color: '#FFF', marginBottom: '16px' }}>
                  "{mySubmission}"
                </div>
              )}

              <button className="btn btn-secondary" onClick={handleCancelSubmission} style={{ padding: '8px 18px' }}>
                <Edit3 size={15} />
                <span>다시 수정하기</span>
              </button>
            </div>
          ) : stepKind === 'prompt' ? (
            <form onSubmit={handleSubmitText} style={{ maxWidth: '520px', margin: '0 auto' }}>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: '8px', color: '#FBBF24' }}>
                친구가 그리다가 멘붕 올 막장 제시어를 적으세요!
              </h2>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '18px' }}>
                상황 + 캐릭터 조합이 가장 웃긴 대참사를 만듭니다.
              </p>

              <input
                type="text"
                className="input-field"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="예: 화장실 급한 아이언맨"
                maxLength={60}
                style={{ width: '100%', fontSize: '1.1rem', padding: '14px 16px', marginBottom: '14px' }}
                autoFocus
                required
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
                <button type="button" className="btn btn-secondary" onClick={handleRandomPrompt}>
                  <Dices size={18} />
                  <span>막장 제시어 랜덤 추천</span>
                </button>
                <button type="submit" className="btn btn-primary" style={{ background: '#EC4899', borderColor: '#EC4899', padding: '12px 28px', fontWeight: 900 }}>
                  <Send size={18} />
                  <span>제시어 확정!</span>
                </button>
              </div>
            </form>
          ) : stepKind === 'draw' ? (
            <div>
              <div
                style={{
                  background: 'rgba(236, 72, 153, 0.2)',
                  border: '1px solid #EC4899',
                  borderRadius: '14px',
                  padding: '12px 16px',
                  maxWidth: '560px',
                  margin: '0 auto 14px'
                }}
              >
                <div style={{ fontSize: '0.8rem', color: '#F9A8D4', fontWeight: 800 }}>
                  🎯 그려야 할 제시어 ({previousEntry?.authorAvatar} {previousEntry?.authorName} 님의 출제)
                </div>
                <div style={{ fontSize: 'clamp(1.2rem, 5vw, 1.55rem)', fontWeight: 900, color: '#FFF', marginTop: '4px', wordBreak: 'keep-all' }}>
                  "{previousEntry?.content || '제시어 없음'}"
                </div>
              </div>

              {/* 캔버스 툴바 */}
              <div
                style={{
                  maxWidth: '560px',
                  margin: '0 auto 10px',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                {PALETTE.map(c => (
                  <button
                    key={c}
                    type="button"
                    aria-label={`색상 ${c}`}
                    onClick={() => { setColor(c); setIsEraser(false); }}
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      background: c,
                      border: !isEraser && color === c ? '3px solid #FFF' : '2px solid rgba(255,255,255,0.25)',
                      cursor: 'pointer',
                      boxShadow: !isEraser && color === c ? '0 0 10px rgba(255,255,255,0.6)' : 'none'
                    }}
                  />
                ))}

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsEraser(prev => !prev)}
                  style={{
                    padding: '6px 10px',
                    fontSize: '0.8rem',
                    borderColor: isEraser ? '#EC4899' : undefined,
                    background: isEraser ? 'rgba(236,72,153,0.3)' : undefined
                  }}
                >
                  <Eraser size={15} />
                  <span>지우개</span>
                </button>

                {BRUSH_SIZES.map(b => (
                  <button
                    key={b.size}
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setBrushSize(b.size)}
                    style={{
                      padding: '6px 10px',
                      fontSize: '0.78rem',
                      borderColor: brushSize === b.size ? '#3B82F6' : undefined,
                      background: brushSize === b.size ? 'rgba(59,130,246,0.3)' : undefined
                    }}
                  >
                    {b.label}
                  </button>
                ))}

                <button type="button" className="btn btn-secondary" onClick={handleUndo} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
                  <Undo2 size={15} />
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleClear} style={{ padding: '6px 10px', fontSize: '0.8rem' }}>
                  <Trash2 size={15} />
                </button>
              </div>

              {/* 반응형 드로잉 캔버스 */}
              <canvas
                ref={canvasRef}
                width={560}
                height={360}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onPointerLeave={handlePointerUp}
                style={{
                  width: '100%',
                  maxWidth: '560px',
                  aspectRatio: '14 / 9',
                  height: 'auto',
                  background: '#FFFFFF',
                  borderRadius: '14px',
                  border: isPanic ? '3px solid #EF4444' : '2px solid rgba(255,255,255,0.2)',
                  touchAction: 'none',
                  cursor: isEraser ? 'cell' : 'crosshair',
                  display: 'block',
                  margin: '0 auto 14px'
                }}
              />

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSubmitDrawing}
                style={{ padding: '14px 36px', fontSize: '1.05rem', fontWeight: 900, background: '#EC4899', borderColor: '#EC4899' }}
              >
                <Send size={18} />
                <span>🎨 그림 제출 완료!</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitText} style={{ maxWidth: '560px', margin: '0 auto' }}>
              <div style={{ fontSize: '0.9rem', color: '#FBBF24', fontWeight: 800, marginBottom: '10px' }}>
                👀 {previousEntry?.authorAvatar} {previousEntry?.authorName} 님이 그린 그림! 도대체 뭔가요?!
              </div>

              {previousEntry?.content ? (
                <div style={{ background: '#FFF', borderRadius: '14px', overflow: 'hidden', border: '2px solid rgba(255,255,255,0.2)', marginBottom: '16px' }}>
                  <img src={previousEntry.content} alt="이전 친구의 그림" style={{ width: '100%', display: 'block' }} />
                </div>
              ) : (
                <div style={{ background: 'rgba(239,68,68,0.18)', border: '1px dashed #EF4444', borderRadius: '14px', padding: '44px 16px', marginBottom: '16px', color: '#FECACA', fontWeight: 900, fontSize: '1.1rem' }}>
                  ⏰ 시간 초과로 백지가 제출되었습니다! 아무 말이나 지어내세요!
                </div>
              )}

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <input
                  type="text"
                  className="input-field"
                  style={{ flex: '1 1 220px', fontSize: '1.05rem' }}
                  value={textInput}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder="이 그림이 무엇인지 상상을 동원해 입력..."
                  maxLength={60}
                  autoFocus
                  required
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', background: '#EC4899', borderColor: '#EC4899', fontWeight: 900 }}>
                  <Send size={18} />
                  <span>정답 추리 제출!</span>
                </button>
              </div>
            </form>
          )}
        </div>
      )}

      {/* === 2. 쇼케이스: 전원 동시 순차 공개 극장 === */}
      {state.phase === 'showcase' && activeAlbum && (
        <div className="glass-panel" style={{ padding: '24px 16px', textAlign: 'center' }}>
          <span className="badge-pill" style={{ background: '#EC4899', color: '#FFF', marginBottom: '10px' }}>
            <Sparkles size={14} /> 대환장 변질 앨범 상영관
          </span>
          <h2 style={{ fontSize: 'clamp(1.3rem, 5vw, 1.7rem)', fontWeight: 900, marginBottom: '6px' }}>
            {activeAlbum.originAuthorAvatar} {activeAlbum.originAuthorName} 님의 앨범
          </h2>
          <p style={{ fontSize: '0.88rem', color: '#A5B4FC', marginBottom: '16px' }}>
            {isHost
              ? '👑 방장이 [다음 장면 공개!]를 눌러 한 장면씩 다 함께 터뜨려 보세요!'
              : '👑 방장이 다음 장면을 공개할 때마다 모두 함께 감상합니다!'}
          </p>

          {/* 앨범 선택 탭 (좋아요 수 표시) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '20px' }}>
            {albumList.map(alb => {
              const selected = alb.originAuthorId === activeAlbum.originAuthorId;
              const likes = (state.albumLikes?.[alb.originAuthorId] || []).length;
              return (
                <button
                  key={alb.originAuthorId}
                  type="button"
                  onClick={() => {
                    if (!isHost) return;
                    sounds.playClick();
                    socket.emit('game:action', { type: 'select_album', payload: { albumId: alb.originAuthorId } });
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '12px',
                    background: selected ? 'linear-gradient(135deg, #EC4899, #8B5CF6)' : 'rgba(255,255,255,0.06)',
                    border: selected ? '2px solid #F9A8D4' : '1px solid var(--border-glass)',
                    color: '#FFF',
                    fontWeight: selected ? 900 : 600,
                    cursor: isHost ? 'pointer' : 'default',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <span>{alb.originAuthorAvatar} {alb.originAuthorName}</span>
                  <span style={{ fontSize: '0.78rem', color: '#FDE047' }}>😂 {likes}</span>
                </button>
              );
            })}
          </div>

          {/* 순차 공개 타임라인 */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', maxWidth: '580px', margin: '0 auto 22px' }}>
            {revealedEntries.map((entry, idx) => {
              const roleLabel =
                entry.kind === 'prompt'
                  ? '💡 원래 제시어'
                  : entry.kind === 'draw'
                  ? '🎨 그림으로 표현'
                  : '💬 보고 추리한 답';
              return (
                <div
                  key={`${activeAlbum.originAuthorId}-${entry.step}-${idx}`}
                  style={{
                    background: 'rgba(0,0,0,0.45)',
                    border: entry.kind === 'prompt' ? '2px solid #F59E0B' : entry.kind === 'draw' ? '2px solid #3B82F6' : '2px solid #EC4899',
                    borderRadius: '16px',
                    padding: '14px 16px',
                    textAlign: 'left',
                    animation: 'slideUp 0.35s ease'
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '6px' }}>
                    <span style={{ fontSize: '0.82rem', fontWeight: 900, color: '#FBBF24' }}>{roleLabel}</span>
                    <span style={{ fontSize: '0.82rem', color: '#CBD5E1', fontWeight: 700 }}>
                      {entry.authorAvatar} {entry.authorName}
                    </span>
                  </div>

                  {entry.kind === 'draw' ? (
                    entry.content ? (
                      <div style={{ background: '#FFF', borderRadius: '10px', overflow: 'hidden' }}>
                        <img src={entry.content} alt={`${entry.authorName}의 그림`} style={{ width: '100%', display: 'block' }} />
                      </div>
                    ) : (
                      <div style={{ background: 'rgba(239,68,68,0.2)', borderRadius: '10px', padding: '24px 12px', textAlign: 'center', color: '#FECACA', fontWeight: 900 }}>
                        ⏰ 시간 초과 백지 대참사!
                      </div>
                    )
                  ) : (
                    <div style={{ fontSize: '1.25rem', fontWeight: 900, color: '#FFF', textAlign: 'center', padding: '8px 4px', wordBreak: 'keep-all' }}>
                      "{entry.content}"
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 좋아요 & 호스트 진행 버튼 */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', alignItems: 'center' }}>
            <button
              type="button"
              className="btn"
              onClick={() => {
                sounds.playClick();
                socket.emit('game:action', { type: 'like_album', payload: { albumId: activeAlbum.originAuthorId } });
              }}
              style={{
                padding: '12px 20px',
                fontWeight: 900,
                background: hasLikedCurrent ? '#F59E0B' : 'rgba(245, 158, 11, 0.2)',
                color: hasLikedCurrent ? '#000' : '#FDE047',
                border: '1px solid #F59E0B'
              }}
            >
              <Heart size={18} fill={hasLikedCurrent ? '#000' : 'none'} />
              <span>😂 이 대참사에 좋아요! ({currentLikes.length})</span>
            </button>

            {isHost && revealIndex < entries.length - 1 && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  sounds.playClick();
                  socket.emit('game:action', { type: 'reveal_next_entry' });
                }}
                style={{ padding: '14px 30px', fontSize: '1.05rem', fontWeight: 900, background: 'linear-gradient(135deg, #EC4899, #8B5CF6)', boxShadow: '0 0 24px rgba(236,72,153,0.45)' }}
              >
                <span>🎬 다음 장면 공개! ({revealIndex + 1} / {entries.length})</span>
                <ArrowRight size={18} />
              </button>
            )}

            {isHost && revealIndex >= entries.length - 1 && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    sounds.playClick();
                    socket.emit('game:action', { type: 'next_album' });
                  }}
                  style={{ padding: '12px 22px', fontWeight: 800 }}
                >
                  <span>📖 다음 참가자 앨범 보기 ➔</span>
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    sounds.playVictory();
                    socket.emit('game:action', { type: 'finish_game' });
                  }}
                  style={{ padding: '14px 28px', fontWeight: 900, background: '#10B981', borderColor: '#10B981' }}
                >
                  <span>🏆 최종 결과 & 베스트 명작 발표</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
