import { execSync } from 'child_process';

console.log('Building production bundle...');
execSync('npm run build', { stdio: 'inherit' });

console.log('Deploying to Vercel (Web)...');
execSync('npx vercel --prod --yes', { stdio: 'inherit' });

console.log('Deployment to Web complete: https://jmaquino.vercel.app');
