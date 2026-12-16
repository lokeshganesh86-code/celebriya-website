@echo off
cd /d "%~dp0"
echo Starting Celebriya local preview at http://127.0.0.1:8080/
echo This preview is bound to this computer only. Keep this window open while testing.
where py >nul 2>nul
if %errorlevel%==0 (py -m http.server 8080 --bind 127.0.0.1) else (python -m http.server 8080 --bind 127.0.0.1)
pause
