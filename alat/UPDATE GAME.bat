@echo off
title UPDATE GAME
powershell -NoProfile -ExecutionPolicy Bypass -File "%USERPROFILE%\kampungsri-web\alat\update.ps1" "%~1"
