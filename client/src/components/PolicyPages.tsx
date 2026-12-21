// client/src/components/PolicyPages.tsx
import React, { useEffect } from 'react';
import { ShieldCheck, FileText, HelpCircle, ArrowLeft, BookOpen } from 'lucide-react';
import { GAME_GUIDES } from '../../../shared/gameGuides';
import { INITIAL_GAMES } from '../../../shared/gamesData';

interface PolicyPageProps {
  type: 'about' | 'privacy' | 'terms';
  onGoHome: () => void;
  onNavigate?: (path: string) => void;
}

export const PolicyPage: React.FC<PolicyPageProps> = ({ type, onGoHome, onNavigate }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (type === 'about') {
      document.title = 'PartyHub 소개 및 20종 디스코드 파티게임 가이드';
    } else if (type === 'privacy') {
      document.title = '개인정보처리방침 (Privacy Policy) - PartyHub';
    } else if (type === 'terms') {
      document.title = '서비스 이용약관 (Terms of Service) - PartyHub';
    }
  }, [type]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };
  return (
    <div style={{
      minHeight: '100vh',
      background: '#0B0F19',
      color: '#E2E8F0',
      fontFamily: "'Outfit', 'Pretendard', sans-serif",
      padding: '40px 20px',
      lineHeight: 1.7
    }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        {/* 상단 네비게이션 */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <button
            onClick={onGoHome}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '10px 18px',
              borderRadius: '10px',
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: '#FFF',
              cursor: 'pointer',
              fontWeight: 600,
              fontSize: '0.9rem'
            }}
          >
            <ArrowLeft size={16} />
            <span>메인 로비로 돌아가기</span>
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '1.4rem' }}>🎮</span>
            <strong style={{ fontSize: '1.2rem', color: '#FFF' }}>PartyHub</strong>
          </div>
        </div>

        {/* 1. 서비스 소개 및 게임 가이드 (/about) */}
        {type === 'about' && (
          <article style={{ background: 'rgba(15, 23, 42, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#818CF8' }}>
              <HelpCircle size={28} />
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', margin: 0 }}>PartyHub 소개 및 이용 안내</h1>
            </div>

            <p style={{ fontSize: '1.05rem', color: '#CBD5E1', marginBottom: '24px' }}>
              <strong>PartyHub(파티허브)</strong>는 디스코드(Discord) 음성 채널 및 웹 브라우저에서 친구들과 링크 하나로 별도의 설치 없이 즉시 즐길 수 있는 <strong>실시간 웹 파티게임 & 미니게임 플랫폼</strong>입니다.
            </p>

            <h2 style={{ fontSize: '1.3rem', color: '#A5B4FC', marginTop: '28px', marginBottom: '12px' }}>🎯 주요 특징</h2>
            <ul style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: '#94A3B8' }}>
              <li><strong>무설치 원클릭 플레이</strong>: 복잡한 다운로드나 회원가입 없이 링크 공유만으로 바로 접속하여 함께 플레이할 수 있습니다.</li>
              <li><strong>20+ 실시간 파티게임 완비</strong>: 라이어 게임, 마피아, 이상형 월드컵, 초성 퀴즈, 성대모사 배틀, 서바이벌 상식 퀴즈 등 다양한 장르 지원.</li>
              <li><strong>디스코드 음성 통화 최적화</strong>: 음성 채널에서 대화하며 즐길 수 있는 심리전, 토론, 퀴즈, 피지컬 게임 중심의 룰 설계.</li>
              <li><strong>커스텀 팩 및 글로벌 지원</strong>: 유저가 직접 질문과 단어를 출제할 수 있는 커스텀 팩 기능 및 8개 국어 다국어 지원.</li>
            </ul>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginTop: '36px', marginBottom: '16px' }}>
              <h2 style={{ fontSize: '1.3rem', color: '#A5B4FC', margin: 0 }}>📖 수록 게임 전체 목록 및 가이드</h2>
              <a
                href="/guides"
                onClick={(e) => go(e, '/guides')}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: '#818CF8', fontSize: '0.9rem', fontWeight: 700, textDecoration: 'none' }}
              >
                <BookOpen size={15} /> 에디토리얼 가이드 모음 보기
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {INITIAL_GAMES.map(game => {
                const guide = GAME_GUIDES[game.id];
                return (
                  <a
                    key={game.id}
                    href={`/games/${game.id}`}
                    onClick={(e) => go(e, `/games/${game.id}`)}
                    style={{ textDecoration: 'none', color: 'inherit', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '12px', padding: '18px', display: 'block' }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px', gap: '8px', flexWrap: 'wrap' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#FFF', margin: 0 }}>{game.title}</h3>
                      <span style={{ fontSize: '0.8rem', color: '#A5B4FC', background: 'rgba(99,102,241,0.15)', padding: '2px 8px', borderRadius: '8px', whiteSpace: 'nowrap' }}>
                        {game.minPlayers === game.maxPlayers ? `${game.minPlayers}인 전용` : `권장 ${game.minPlayers}~${game.maxPlayers}인`}
                      </span>
                    </div>
                    <p style={{ fontSize: '0.9rem', color: '#94A3B8', marginBottom: '8px' }}>{game.description}</p>
                    {guide && (
                      <div style={{ fontSize: '0.85rem', color: '#CBD5E1', background: 'rgba(0,0,0,0.2)', padding: '10px 12px', borderRadius: '8px' }}>
                        🎯 <strong>핵심 목표:</strong> {guide.objective}
                      </div>
                    )}
                  </a>
                );
              })}
            </div>

            <h2 style={{ fontSize: '1.3rem', color: '#A5B4FC', marginTop: '36px', marginBottom: '12px' }}>📬 문의 및 지원</h2>
            <p style={{ color: '#94A3B8' }}>
              버그 제보, 팩 등록 문의, 제휴 및 건의사항은 아래 이메일로 연락해 주시면 빠르게 답변드리겠습니다.<br />
              이메일: <a href="mailto:chanchan6310@gmail.com" style={{ color: '#818CF8' }}>chanchan6310@gmail.com</a>
            </p>
          </article>
        )}

        {/* 2. 개인정보처리방침 (/privacy) */}
        {type === 'privacy' && (
          <article style={{ background: 'rgba(15, 23, 42, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#10B981' }}>
              <ShieldCheck size={28} />
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', margin: 0 }}>개인정보처리방침 (Privacy Policy)</h1>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '24px' }}>최종 수정일: 2026년 9월 23일</p>

            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#CBD5E1' }}>
              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>1. 수집하는 개인정보 항목</h2>
                <p style={{ color: '#94A3B8' }}>
                  PartyHub는 별도의 회원가입이나 로그인을 요구하지 않습니다. 게임 방 생성 및 참여 시 사용자가 자발적으로 입력하는 임시 닉네임과 선택한 아바타 이모지만을 게임 세션 진행 목적으로 실시간 메모리(RAM)에 일시적으로 처리하며, 게임 세션 종료 시 즉시 파기됩니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>2. 서비스 이용 과정에서 자동 수집되는 정보</h2>
                <p style={{ color: '#94A3B8' }}>
                  서비스 안정성 유지 및 통계 분석을 위해 접속 IP 주소, 브라우저 종류, 방문 시간 등의 기술적 로그가 웹 서버에 자동으로 기록될 수 있습니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>3. 쿠키(Cookie) 및 광고/분석 도구 사용</h2>
                <p style={{ color: '#94A3B8' }}>
                  본 사이트는 사이트 트래픽 분석을 위해 Google Analytics와 광고 게재를 위해 Google AdSense를 사용할 수 있습니다. 구글은 사용자의 이전 방문 기록을 바탕으로 관심 기반 광고를 게재하기 위해 쿠키(Cookie)를 활용할 수 있습니다. 사용자는 브라우저 설정을 통해 쿠키 저장을 거부할 수 있습니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>4. 개인정보의 보유 및 파기</h2>
                <p style={{ color: '#94A3B8' }}>
                  게임 중 사용된 인게임 세션 데이터는 방이 해산되거나 모든 참가자가 퇴장하면 메모리에서 즉시 파기됩니다. 별도의 개인 식별 정보는 데이터베이스에 영구 저장되지 않습니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>5. 개인정보 보호책임자 및 문의</h2>
                <p style={{ color: '#94A3B8' }}>
                  개인정보 처리방침과 관련된 문의사항은 담당자(chanchan6310@gmail.com)에게 문의해 주시기 바랍니다.
                </p>
              </div>
            </section>
          </article>
        )}

        {/* 3. 이용약관 (/terms) */}
        {type === 'terms' && (
          <article style={{ background: 'rgba(15, 23, 42, 0.65)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '36px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px', color: '#F59E0B' }}>
              <FileText size={28} />
              <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', margin: 0 }}>서비스 이용약관 (Terms of Service)</h1>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#64748B', marginBottom: '24px' }}>최종 수정일: 2026년 9월 23일</p>

            <section style={{ display: 'flex', flexDirection: 'column', gap: '20px', color: '#CBD5E1' }}>
              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>1. 목적</h2>
                <p style={{ color: '#94A3B8' }}>
                  본 약관은 PartyHub(이하 "서비스")가 제공하는 온라인 파티게임 플랫폼의 이용 조건 및 절차, 이용자와 서비스 제공자의 권리, 의무 및 책임사항을 규정함을 목적으로 합니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>2. 서비스의 성격 및 면책조항</h2>
                <p style={{ color: '#94A3B8' }}>
                  PartyHub는 비공식 서드파티 웹 엔터테인먼트 서비스이며, Discord Inc.와 직접적인 제휴, 승인 또는 후원 관계가 없습니다. 서비스는 무료로 제공되며, 서버 점검, 네트워크 장애 등으로 인한 일시적 중단에 대해 고의나 중과실이 없는 한 책임을 지지 않습니다.
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>3. 이용자의 의무 및 금지행위</h2>
                <p style={{ color: '#94A3B8' }}>
                  이용자는 다음 각 호의 행위를 하여서는 안 됩니다.<br />
                  - 음란, 폭력, 혐오, 불법적인 내용을 담은 커스텀 팩이나 채팅 메시지 등록<br />
                  - 서버를 고의로 마비시키거나 비정상적인 트래픽을 유발하는 행위<br />
                  - 타인의 지적재산권이나 권리를 침해하는 행위
                </p>
              </div>

              <div>
                <h2 style={{ fontSize: '1.15rem', color: '#FFF', marginBottom: '8px' }}>4. 커스텀 팩 및 콘텐츠에 관한 권리</h2>
                <p style={{ color: '#94A3B8' }}>
                  이용자가 서비스 내에 등록한 커스텀 팩의 저작권은 해당 이용자에게 있으며, 타인의 저작권을 침해한 경우 이에 대한 민형사상 책임은 등록자 본인에게 있습니다. 서비스 제공자는 불법적이거나 부적절한 팩을 사전 통보 없이 삭제할 수 있습니다.
                </p>
              </div>
            </section>
          </article>
        )}
      </div>
    </div>
  );
};
