import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Manraj Chauhan — Full Stack Developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const BAND_COLORS = ['#2440ff', '#0a7d5a', '#ff7ac0', '#e8431f'];

export default async function OpengraphImage() {
  const archivo = await readFile(join(process.cwd(), 'assets/Archivo-ExpandedBlack.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#ffd43b',
          color: '#14120b',
          fontFamily: 'Archivo',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', padding: '44px 56px 0' }}>
          <div style={{ fontSize: 196, lineHeight: 0.9, letterSpacing: -10 }}>Manraj</div>
          <div style={{ fontSize: 196, lineHeight: 0.9, letterSpacing: -10 }}>Chauhan</div>
          <div style={{ fontSize: 40, letterSpacing: -1, marginTop: 40 }}>Full Stack Developer</div>
        </div>
        <div style={{ display: 'flex', height: 88 }}>
          {BAND_COLORS.map((color) => (
            <div key={color} style={{ flex: 1, background: color }} />
          ))}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: 'Archivo', data: archivo, weight: 900 }] },
  );
}
