#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use serde::{Deserialize, Serialize};
use tauri::{Manager, GlobalShortcutManager};
use screenshots::Screen;

#[derive(Debug, Serialize, Deserialize)]
struct ColorInfo {
    hex: String,
    rgb: Vec<u8>,
}

// 获取鼠标位置的颜色
#[tauri::command]
async fn pick_color_at_cursor() -> Result<ColorInfo, String> {
    #[cfg(target_os = "windows")]
    {
        use windows::Win32::UI::WindowsAndMessaging::{GetCursorPos, POINT};
        use windows::Win32::Graphics::Gdi::{GetDC, GetPixel, ReleaseDC};

        unsafe {
            let mut point = POINT { x: 0, y: 0 };
            if GetCursorPos(&mut point).is_ok() {
                let hdc = GetDC(None);
                let color = GetPixel(hdc, point.x, point.y);
                ReleaseDC(None, hdc);

                let r = (color & 0xFF) as u8;
                let g = ((color >> 8) & 0xFF) as u8;
                let b = ((color >> 16) & 0xFF) as u8;

                let hex = format!("#{:02X}{:02X}{:02X}", r, g, b);

                return Ok(ColorInfo {
                    hex,
                    rgb: vec![r, g, b],
                });
            }
        }
    }

    #[cfg(not(target_os = "windows"))]
    {
        // 跨平台方案：使用 screenshots 库
        if let Ok(screens) = Screen::all() {
            if let Some(screen) = screens.get(0) {
                if let Ok(image) = screen.capture() {
                    // 这里需要获取鼠标位置，简化实现
                    let pixel = image.get_pixel(100, 100); // 临时位置
                    let hex = format!("#{:02X}{:02X}{:02X}", pixel[0], pixel[1], pixel[2]);
                    return Ok(ColorInfo {
                        hex,
                        rgb: vec![pixel[0], pixel[1], pixel[2]],
                    });
                }
            }
        }
    }

    Err("无法获取颜色".to_string())
}

// 截取屏幕区域
#[tauri::command]
async fn capture_screen_area(x: i32, y: i32, width: u32, height: u32) -> Result<Vec<u8>, String> {
    if let Ok(screens) = Screen::all() {
        if let Some(screen) = screens.get(0) {
            if let Ok(image) = screen.capture() {
                // 这里可以进一步处理图片裁剪
                return Ok(image.to_vec());
            }
        }
    }
    Err("截屏失败".to_string())
}

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            // 注册全局快捷键
            let handle = app.handle();
            let mut shortcut_manager = app.global_shortcut_manager();

            // 注册 Ctrl+Alt+C 快捷键
            shortcut_manager
                .register("CommandOrControl+Alt+C", move || {
                    handle.emit_all("start-color-pick", {}).unwrap();
                })
                .unwrap_or_else(|err| {
                    eprintln!("快捷键注册失败: {}", err);
                });

            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            pick_color_at_cursor,
            capture_screen_area
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
