import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function resolveBasePath() {
  if (process.env.GITHUB_ACTIONS === 'true' && process.env.GITHUB_REPOSITORY) {
    const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
    if (repo && repo !== `${owner}.github.io`) {
      return `/${repo}/`;
    }
  }
  return '/';
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [react()],
});
