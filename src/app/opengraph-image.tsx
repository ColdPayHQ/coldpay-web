import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ColdPay';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0B1220',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '18px',
          }}
        >
          <span
            style={{
              fontFamily: 'Georgia, serif',
              fontWeight: 700,
              fontSize: '96px',
              color: '#E8ECF5',
              letterSpacing: '-1px',
              lineHeight: 1,
            }}
          >
            ColdPay
          </span>
          <div
            style={{
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              background: '#F7931A',
              flexShrink: 0,
            }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
