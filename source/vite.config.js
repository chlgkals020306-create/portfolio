import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' → 빌드 결과물을 어떤 경로(서브폴더, 정적 호스팅)에 올려도 동작하도록 상대 경로 사용
export default defineConfig({
  plugins: [react()],
  base: './',
});
