@echo off
echo Starting Vite dev server...
start /B npm run dev
timeout /t 4 /nobreak >nul
echo Opening browser maximized...
start "" "http://localhost:5173"
timeout /t 1 /nobreak >nul
powershell -Command "$wshell = New-Object -ComObject wscript.shell; $wshell.SendKeys('%%{UP}')"
