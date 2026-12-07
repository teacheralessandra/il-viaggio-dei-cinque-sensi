@echo off
title Il Viaggio dei Cinque Sensi
powershell -ExecutionPolicy Bypass -File "%~dp0server.ps1" -Port 8080
pause
