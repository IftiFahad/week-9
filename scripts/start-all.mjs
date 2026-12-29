import { spawn } from 'node:child_process';

const isWindows = process.platform === 'win32';
const npm = isWindows ? 'npm.cmd' : 'npm';
const children = [
  spawn(npm, ['run', 'server'], { stdio: 'inherit', shell: isWindows }),
  spawn(npm, ['run', 'dev'], { stdio: 'inherit', shell: isWindows }),
];

function shutdown() {
  for (const child of children) child.kill('SIGTERM');
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
for (const child of children) {
  child.on('exit', (code) => {
    if (code && code !== 0) {
      shutdown();
      process.exitCode = code;
    }
  });
}
