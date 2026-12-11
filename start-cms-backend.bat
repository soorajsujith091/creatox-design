@echo off
title Creatox CMS Backend Server
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\start-cms.ps1"
if errorlevel 1 pause
