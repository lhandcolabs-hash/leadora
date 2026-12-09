@echo off
setlocal
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Install Node.js 24 LTS and then open this file again.
  pause
  exit /b 1
)
echo Keep this window open while reviewing LEADORA. Press Ctrl+C to stop.
node "%~dp0preview.mjs"
if errorlevel 1 pause
