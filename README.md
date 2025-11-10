# 🌈 ColorTool - AI 辅助取色与色彩管理工具

一款轻量级、功能强大的桌面取色工具，基于 Tauri 开发。

## ✨ 功能特性

### 核心功能
- 🎨 **屏幕取色** - 全局快捷键 `Ctrl+Alt+C` 快速取色
- 🔄 **颜色格式转换** - 支持 HEX、RGB、HSL、HSV、CMYK 互转
- 🎡 **色轮选择器** - 可视化色彩选择，支持多种配色模式
- ✨ **主题推荐** - 58+ 专业配色方案，涵盖科技、自然、医疗等多个领域
- 📚 **调色板管理** - 创建、保存和管理自定义调色板
- ⏱️ **历史记录** - 自动保存最近 50 次取色记录

### 配色模式
- 互补色（Complementary）
- 三元色（Triadic）
- 类似色（Analogous）
- 分裂互补（Split-Complementary）
- 四元色（Tetradic）

## 🚀 快速开始

### 环境要求

**仅开发时需要：**
- Node.js 16+ （[下载地址](https://nodejs.org/)）
- Rust（首次运行时会自动安装）

**用户使用时：无需任何依赖！**

### 安装步骤

#### 1. 克隆项目
```bash
git clone <your-repo-url>
cd colortool
```

#### 2. 安装依赖
```bash
npm install
```

#### 3. 开发运行
```bash
npm run dev
```

#### 4. 打包发布
```bash
npm run build
```

打包完成后，安装包位于：
- Windows: `src-tauri/target/release/bundle/msi/ColorTool_1.0.0_x64_en-US.msi`
- 或直接运行: `src-tauri/target/release/ColorTool.exe`

## 📦 打包说明

### Windows
运行 `npm run build` 后会生成：
- **MSI 安装包**：适合分发给其他用户
- **单文件 EXE**：绿色版，解压即用

### 发布给用户
1. 打包后只需分发 `.msi` 或 `.exe` 文件
2. 用户双击安装/运行即可
3. **无需安装 Node.js、Rust 或任何运行时**

## 🎯 使用说明

### 屏幕取色
1. 点击"开始取色"按钮，或按 `Ctrl+Alt+C`
2. 鼠标移动到目标位置
3. 单击鼠标左键拾取颜色
4. 颜色值自动复制到剪贴板

### 颜色转换
1. 在输入框中粘贴或输入任意颜色值
2. 点击"转换"按钮
3. 所有格式的颜色值会实时显示
4. 点击复制按钮快速复制

### 创建调色板
1. 点击"新建调色板"按钮
2. 输入调色板名称
3. 从历史记录或色轮选择颜色添加
4. 调色板自动保存到本地

### 使用主题推荐
1. 选择主题分类（科技、自然、医疗等）
2. 浏览预设配色方案
3. 点击主题卡片保存到调色板

## 📂 项目结构

```
colortool/
├── src/                    # 前端代码
│   ├── index.html         # 主界面
│   ├── style.css          # 样式文件
│   ├── app.js             # 主程序逻辑
│   ├── colorUtils.js      # 颜色转换工具
│   ├── colorWheel.js      # 色轮组件
│   ├── themes.js          # 主题数据
│   └── storage.js         # 本地存储
├── src-tauri/             # Rust 后端
│   ├── src/
│   │   └── main.rs        # 取色、快捷键逻辑
│   ├── Cargo.toml         # Rust 依赖
│   └── build.rs           # 构建脚本
├── icons/                 # 应用图标
├── package.json           # 项目配置
└── tauri.conf.json        # Tauri 配置
```

## 🛠️ 技术栈

### 前端
- HTML5 / CSS3
- Vanilla JavaScript（无框架，轻量快速）
- Canvas API（色轮绘制）

### 后端
- Tauri 1.5（Rust）
- Windows API（Windows 取色）
- screenshots 库（跨平台截图）

### 特点
- ✅ 零运行时依赖
- ✅ 安装包仅 5-8MB
- ✅ 启动速度 < 1 秒
- ✅ 内存占用 < 50MB
- ✅ 跨平台支持

## 🎨 主题分类

项目内置 58+ 专业配色方案：

| 分类 | 数量 | 示例 |
|------|-----|------|
| 科技 | 8 | 科技蓝、赛博朋克、矩阵绿 |
| 自然 | 10 | 森林绿、海洋蓝、樱花粉 |
| 温暖 | 8 | 温暖阳光、红茶、焦糖 |
| 冷峻 | 8 | 冰川、午夜、钢铁 |
| 医疗 | 6 | 医疗蓝、护理绿、纯净白 |
| 金融 | 8 | 商务蓝、财富金、稳健绿 |
| 其他 | 10 | 马卡龙、复古、彩虹 |

## 🔧 常见问题

### 1. 快捷键不生效？
- 检查是否与其他软件冲突
- 尝试以管理员权限运行

### 2. 取色不准确？
- 确保屏幕 DPI 缩放为 100%
- 或在高 DPI 下使用软件内取色功能

### 3. 如何自定义快捷键？
编辑 `src-tauri/src/main.rs` 中的快捷键配置：
```rust
shortcut_manager.register("CommandOrControl+Alt+C", ...)
```

### 4. 如何添加更多主题？
编辑 `src/themes.js`，在 `THEME_PALETTES` 数组中添加：
```javascript
{
    name: "我的主题",
    category: "tech",
    colors: ["#FF0000", "#00FF00", "#0000FF"]
}
```

## 📝 开发计划

- [ ] 支持自定义快捷键
- [ ] 颜色对比度检测
- [ ] 配色方案导出为图片
- [ ] 支持从图片提取主题色
- [ ] 多语言支持

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题或建议，请提交 Issue。

---

**Enjoy ColorTool! 🎨**
