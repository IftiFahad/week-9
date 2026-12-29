@echo off
cd /d %~dp0
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Starting YSSE Main Portal and mock API...
echo Frontend: http://localhost:5173
echo API: http://localhost:3001/notices and http://localhost:3001/events
call npm run start:all
pause
