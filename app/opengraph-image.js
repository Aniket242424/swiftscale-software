import { ImageResponse } from 'next/og';
import { MARK } from '@/lib/site';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'SwiftScale Software';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: '#fff', padding: 80, color: '#00244a' }}>
        <svg width="526" height="274" viewBox="0 0 526 274">
          <path d={MARK.bird} fill="#00244a" />
          <path d={MARK.bars} fill="#fd6604" />
        </svg>
        <div style={{ fontSize: 60, lineHeight: 1.1, display: 'flex' }}>We build AI for the work nobody gets to.</div>
      </div>
    ),
    size
  );
}
