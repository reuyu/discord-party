// client/src/components/GameCard.tsx
import React from 'react';
import { Users, Clock, Play, Package, Zap, BookOpen } from 'lucide-react';
import { GameInfo } from '../../../shared/types';
import { getLocalizedGame } from '../../../shared/gamesData';
import { useLanguage } from '../i18n/LanguageContext';

interface GameCardProps {
  game: GameInfo;
  onSelectGame: (game: GameInfo) => void;
  onNavigate?: (path: string) => void;
}

function stripLeadingEmoji(text: string): string {
  return text.replace(/^[\p{Emoji_Presentation}\p{Extended_Pictographic}\s]+/u, '').trim();
}

export const GameCard: React.FC<GameCardProps> = ({ game, onSelectGame, onNavigate }) => {
  const { language, t } = useLanguage();
  const localized = getLocalizedGame(game, language);
  const count = localized.playCount || 0;
  const playLabel = language === 'en'
    ? (count === 1 ? '1 Play' : `${count.toLocaleString()} Plays`)
    : t('playCount', { count: count.toLocaleString() });
  const playersLabel = localized.minPlayers === localized.maxPlayers
    ? (language === 'ko' ? `${localized.minPlayers}명 전용` : `${localized.minPlayers} Players`)
    : t('minMaxPlayers', { min: localized.minPlayers, max: localized.maxPlayers });

  return (
    <div 
      className="game-card" 
      onClick={() => onSelectGame(localized)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-thumbnail-wrap">
        <img
          src={localized.thumbnail}
          alt={localized.title}
          className="card-thumbnail"
          loading="lazy"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src = '/images/worldcup_thumb.jpg';
          }}
        />
        <div className="card-badges-top">
          {localized.isNew && <span className="badge-pill badge-new">NEW</span>}
          {localized.isPopular && <span className="badge-pill badge-popular">{stripLeadingEmoji(t('hotBadge')) || t('hotBadge')}</span>}
          {localized.hasCustomPack ? (
            <span className="badge-pill" style={{ background: 'rgba(99, 102, 241, 0.85)', color: '#FFF', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Package size={11} />
              <span>{stripLeadingEmoji(t('packBadge'))}</span>
            </span>
          ) : (
            <span className="badge-pill" style={{ background: 'rgba(16, 185, 129, 0.85)', color: '#FFF', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Zap size={11} />
              <span>{stripLeadingEmoji(t('ruleBadge'))}</span>
            </span>
          )}
        </div>
      </div>

      <div className="card-body">
        <h3 className="card-title">{localized.title}</h3>

        <div className="card-meta-row">
          <div className="meta-item">
            <Users size={14} color="#A5B4FC" />
            <span>{playersLabel}</span>
          </div>
          <div className="meta-item">
            <Clock size={14} color="#FBBF24" />
            <span>{t('estimatedMinutes', { min: localized.estimatedMinutes })}</span>
          </div>
          <div className="meta-item" style={{ marginLeft: 'auto', color: '#94A3B8', fontSize: '0.8rem', fontWeight: 600 }}>
            <span>{playLabel}</span>
          </div>
        </div>

        <p
          className="card-description"
          style={{
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {localized.description}
        </p>

        <div className="card-tags">
          {localized.tags.map((tag, idx) => (
            <span key={idx} className="tag-badge">#{tag}</span>
          ))}
        </div>

        <div className="card-actions" style={{ gridTemplateColumns: '1fr auto', gap: '8px' }}>
          <button
            className="btn btn-primary"
            style={{ width: '100%' }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectGame(localized);
            }}
          >
            {localized.hasCustomPack ? <Package size={16} /> : <Play size={16} />}
            <span>{t('createRoomBtn')}</span>
          </button>

          <a
            href={`/games/${game.id}`}
            className="btn btn-secondary"
            style={{ padding: '10px 12px', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
            onClick={(e) => {
              e.stopPropagation();
              if (onNavigate) {
                e.preventDefault();
                onNavigate(`/games/${game.id}`);
              }
            }}
            title={language === 'ko' ? '게임 규칙 및 공략 가이드 보기' : 'View game guide'}
          >
            <BookOpen size={15} />
            <span>{language === 'ko' ? '가이드' : 'Guide'}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
