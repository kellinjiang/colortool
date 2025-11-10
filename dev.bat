@echo off
echo === ColorTool 诊断脚本 ===
echo.

echo [1] 检查目录结构...
if exist "src\index.html" (
    echo   ✓ src\index.html 存在
) else (
    echo   ✗ src\index.html 不存在
    exit /b 1
)

if exist "src-tauri\Cargo.toml" (
    echo   ✓ src-tauri\Cargo.toml 存在
) else (
    echo   ✗ src-tauri\Cargo.toml 不存在
    exit /b 1
)

if exist "src-tauri\tauri.conf.json" (
    echo   ✓ src-tauri\tauri.conf.json 存在
) else (
    echo   ✗ src-tauri\tauri.conf.json 不存在
    exit /b 1
)

echo.
echo [2] 检查 Node.js...
node --version
if errorlevel 1 (
    echo   ✗ Node.js 未安装
    exit /b 1
) else (
    echo   ✓ Node.js 已安装
)

echo.
echo [3] 检查 Rust...
rustc --version 2>nul
if errorlevel 1 (
    echo   ✗ Rust 未安装，将自动下载...
) else (
    echo   ✓ Rust 已安装
)

echo.
echo [4] 尝试启动开发服务器...
echo.
npm run dev
