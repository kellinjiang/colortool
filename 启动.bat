@echo off
chcp 65001 > nul
title ColorTool - 本地服务器

echo.
echo ========================================
echo   ColorTool Web 版
echo ========================================
echo.
echo 正在启动本地服务器...
echo.
echo 服务器地址: http://localhost:8080
echo.
echo 提示: 按 Ctrl+C 可停止服务器
echo ========================================
echo.

:: 切换到 src 目录
cd /d "%~dp0src"

:: 等待 1 秒后自动打开浏览器
timeout /t 1 /nobreak > nul
start http://localhost:8080

:: 使用 npx 启动服务器（无需全局安装）
npx http-server -p 8080

pause
