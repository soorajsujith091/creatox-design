@echo off
title Creatox CMS Backend Server
cd /d "%~dp0backend"
echo ====================================================
echo Starting Creatox CMS Backend on http://127.0.0.1:8000
echo Database: XAMPP MySQL (creatox)
echo DO NOT CLOSE THIS WINDOW WHILE USING ADMIN PANEL!
echo ====================================================
"C:\xampp\php\php.exe" -S 127.0.0.1:8000 server.php
pause
