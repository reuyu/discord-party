// client/src/components/AdBanner.tsx
import React, { useEffect, useRef } from 'react';

// ===== 애드센스 설정 =====
const AD_CLIENT = 'ca-pub-6602940684312548';
const AD_SLOT = '8598551995'; // 기본 슬롯 ID

// 구글 애드센스 심사 통과를 위해 심사 기간에는 수동 광고 단위 렌더링을 일시 비활성화합니다.
// 애드센스 승인 완료 후 true로 변경하면 사이트 전역의 광고가 즉시 노출됩니다.
export const ENABLE_ADS = false;

interface AdBannerProps {
  slotId?: string;        // 특정 슬롯을 지정할 때만 사용, 기본값은 AD_SLOT
  format?: 'auto' | 'horizontal' | 'rectangle' | 'vertical';
  style?: React.CSSProperties;
  className?: string;
  height?: number;
}

declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

export const AdBanner: React.FC<AdBannerProps> = ({
  slotId,
  format = 'auto',
  style,
  className = '',
  height,
}) => {
  const pushed = useRef(false);
  const resolvedSlot = slotId || AD_SLOT;

  useEffect(() => {
    if (!ENABLE_ADS || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (_) {
      // 개발 환경 무시
    }
  }, []);

  if (!ENABLE_ADS) {
    return null;
  }

  return (
    <div
      className={`ad-banner-slot ${className}`}
      style={{ textAlign: 'center', overflow: 'hidden', ...style }}
    >
      <span className="ad-label">ADVERTISEMENT</span>
      <ins
        className="adsbygoogle"
        style={{
          display: 'block',
          height: height ? `${height}px` : undefined,
        }}
        data-ad-client={AD_CLIENT}
        data-ad-slot={resolvedSlot}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </div>
  );
};
