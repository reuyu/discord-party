import React from 'react';

export const VoiceBracket: React.FC<{ state: any }> = ({ state }) => {
  const name = (id: string | null) => state.entrants?.find((p: any) => p.id === id)?.name || '대기';
  return <section className="glass-panel" style={{ padding: 20, marginBottom: 20, textAlign: 'left' }}>
    <h3 style={{ marginBottom: 12 }}>🏆 성대모사 토너먼트 대진표</h3>
    <p style={{ color: 'var(--text-secondary)', marginBottom: 12 }}>패자는 탈락 후 투표에 참여합니다. 인원이 맞지 않으면 부전승으로 진출합니다.</p>
    <div style={{ display: 'flex', gap: 16, overflowX: 'auto', paddingBottom: 10 }}>
      {(state.bracket || []).map((round: any[], r: number) => <div key={r} style={{ minWidth: 200, flex: 1 }}>
        <h4>{round.length === 1 ? '결승' : `${round.length * 2}강`}</h4>
        {round.map((m: any) => <div key={m.id} style={{ padding: 12, marginTop: 8, background: 'rgba(255,255,255,.05)', borderRadius: 10, border: state.currentRound === r && state.currentMatch === round.indexOf(m) && ['battle','voting'].includes(state.phase) ? '2px solid #818cf8' : '1px solid var(--border-glass)' }}>
          {[m.playerAId, m.playerBId].map((id, i) => <div key={i} style={{ padding: 4, color: id && m.winnerId === id ? '#6ee7b7' : id && (m.loserId === id || state.departed?.includes(id)) ? '#94a3b8' : 'inherit' }}>
            {id ? name(id) : r === 0 ? '상대 없음' : `이전 라운드 ${round.indexOf(m) * 2 + i + 1}경기 승자`} {id && m.winnerId === id ? (r === state.bracket.length - 1 ? '🏆 우승' : '✓ 진출') : id && m.loserId === id ? '탈락' : ''}
          </div>)}
          {m.status === 'bye' && <small>부전승</small>}{m.status === 'walkover' && <small>상대 퇴장 / 기권</small>}
        </div>)}
      </div>)}
    </div>
  </section>;
};
