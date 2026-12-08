@echo off
title Our Little Love Story
cd /d "%~dp0"
echo Starting Our Little Love Story...
echo.
call npm run dev -- --open
pause
