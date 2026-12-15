/**
 * 배경화면 목록. CSS 배경으로 그려서 이미지 없이도 동작합니다.
 * 사진을 쓰고 싶다면 image: './wallpapers/my-photo.jpg' 를 추가하세요 (public/ 기준).
 * tone: 'light' | 'dark' — 바탕화면 아이콘 라벨 색을 결정합니다.
 */
export const wallpapers = [
  {
    id: 'dawn',
    name: 'Dawn',
    tone: 'light',
    css: `radial-gradient(120% 90% at 12% 8%, #ffd9bf 0%, rgba(255,217,191,0) 55%),
          radial-gradient(90% 80% at 92% 18%, #d9d4ff 0%, rgba(217,212,255,0) 60%),
          radial-gradient(110% 90% at 70% 100%, #ffb38a 0%, rgba(255,179,138,0) 60%),
          linear-gradient(160deg, #fbefe6 0%, #f1e6f2 100%)`,
  },
  {
    id: 'mist',
    name: 'Mist',
    tone: 'light',
    css: `radial-gradient(100% 80% at 80% 0%, #dfe9f3 0%, rgba(223,233,243,0) 60%),
          radial-gradient(90% 90% at 0% 100%, #e7e3da 0%, rgba(231,227,218,0) 60%),
          linear-gradient(180deg, #eef1f4 0%, #e4e7ea 100%)`,
  },
  {
    id: 'dusk',
    name: 'Dusk',
    tone: 'dark',
    css: `radial-gradient(90% 70% at 20% 100%, #ff6a2b 0%, rgba(255,106,43,0) 55%),
          radial-gradient(80% 70% at 90% 10%, #5b4bd6 0%, rgba(91,75,214,0) 60%),
          linear-gradient(170deg, #1d1b2e 0%, #2b1f2c 60%, #3a2220 100%)`,
  },
  {
    id: 'ink',
    name: 'Ink',
    tone: 'dark',
    css: `radial-gradient(70% 60% at 50% 110%, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 70%),
          linear-gradient(180deg, #16171a 0%, #1f2125 100%)`,
  },
  {
    id: 'grid',
    name: 'Grid Paper',
    tone: 'light',
    css: `linear-gradient(rgba(30,30,40,0.06) 1px, transparent 1px) 0 0 / 28px 28px,
          linear-gradient(90deg, rgba(30,30,40,0.06) 1px, transparent 1px) 0 0 / 28px 28px,
          #f6f4ef`,
  },
];

export const DEFAULT_WALLPAPER = 'dawn';
