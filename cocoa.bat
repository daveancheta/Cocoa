@echo off 
cd C:\cocoa
start "dev-server" cmd /k "npm run dev"
timeout /t 3 /nobreak >nul
npx tsx index.tsx