// 主应用程序
class ColorToolApp {
    constructor() {
        this.storage = new StorageManager();
        this.themeManager = new ThemeManager();
        this.colorWheel = null;
        this.imageExtractor = new ImageColorExtractor();
        this.currentColor = '#5B8DEE';
        this.currentHarmonyMode = 'complementary';
        this.isPickerActive = false;
        this.currentTheme = 'light'; // 当前主题

        this.init();
    }

    // 初始化应用
    init() {
        this.loadThemePreference(); // 加载主题偏好
        this.initColorWheel();
        this.initEventListeners();
        this.initKeyboardShortcuts(); // 初始化键盘快捷键
        this.loadHistory();
        this.loadPalettes();
        this.loadThemes();
        this.updateColorDisplay(this.currentColor);
        this.updateContrast(); // 初始化对比度显示
    }

    // 初始化色轮
    initColorWheel() {
        this.colorWheel = new ColorWheel('color-wheel-canvas');
        this.colorWheel.onColorChange = (color) => {
            this.currentColor = color;
            this.updateColorDisplay(color);
            this.updateHarmonyColors();
        };
    }

    // 初始化所有事件监听器
    initEventListeners() {
        // 主题切换按钮
        document.getElementById('theme-toggle-btn').addEventListener('click', () => {
            this.toggleTheme();
        });

        // 取色按钮
        document.getElementById('start-pick-btn').addEventListener('click', () => {
            this.startColorPicker();
        });

        // 颜色转换
        document.getElementById('convert-btn').addEventListener('click', () => {
            this.convertColor();
        });

        document.getElementById('color-input').addEventListener('input', (e) => {
            if (e.target.value.length >= 6) {
                this.convertColor();
            }
        });

        // 和谐色模式选择
        document.getElementById('harmony-mode').addEventListener('change', (e) => {
            this.currentHarmonyMode = e.target.value;
            this.updateHarmonyColors();
        });

        // 保存和谐色为调色板
        document.getElementById('save-harmony-btn').addEventListener('click', () => {
            this.saveHarmonyAsPalette();
        });

        // 主题分类按钮
        document.querySelectorAll('.theme-cat-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.theme-cat-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const category = e.target.dataset.category;
                this.loadThemes(category);
            });
        });

        // 新建调色板
        document.getElementById('new-palette-btn').addEventListener('click', () => {
            this.showNewPaletteModal();
        });

        document.getElementById('confirm-new-palette').addEventListener('click', () => {
            this.createNewPalette();
        });

        document.getElementById('cancel-new-palette').addEventListener('click', () => {
            this.hideNewPaletteModal();
        });

        // 清空历史
        document.getElementById('clear-history-btn').addEventListener('click', () => {
            if (confirm('确定要清空所有历史记录吗？')) {
                this.storage.clearHistory();
                this.loadHistory();
            }
        });

        // 复制按钮
        document.querySelectorAll('.copy-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.copyToClipboard(e.target);
            });
        });

        // 取色器遮罩层 ESC 取消
        document.getElementById('picker-overlay').addEventListener('click', (e) => {
            if (e.target.id === 'picker-overlay') {
                this.cancelColorPicker();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isPickerActive) {
                this.cancelColorPicker();
            }
        });

        // 监听 Tauri 快捷键事件
        if (window.__TAURI__) {
            window.__TAURI__.event.listen('start-color-pick', () => {
                this.startColorPicker();
            });
        }

        // ===== 图片提取颜色事件 =====
        // 点击上传区域
        document.getElementById('image-upload-area').addEventListener('click', () => {
            document.getElementById('image-file-input').click();
        });

        // 文件选择
        document.getElementById('image-file-input').addEventListener('change', (e) => {
            this.handleImageUpload(e.target.files[0]);
        });

        // 拖拽上传
        const uploadArea = document.getElementById('image-upload-area');
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--primary-color)';
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.style.borderColor = 'var(--border-color)';
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.style.borderColor = 'var(--border-color)';
            const file = e.dataTransfer.files[0];
            if (file && file.type.startsWith('image/')) {
                this.handleImageUpload(file);
            }
        });

        // 清除图片
        document.getElementById('clear-image-btn').addEventListener('click', () => {
            this.clearImage();
        });

        // 画布点击取色
        document.getElementById('image-canvas').addEventListener('click', (e) => {
            this.handleCanvasClick(e);
        });

        // 画布鼠标移动显示光标
        document.getElementById('image-canvas').addEventListener('mousemove', (e) => {
            this.handleCanvasMouseMove(e);
        });

        document.getElementById('image-canvas').addEventListener('mouseleave', () => {
            document.getElementById('picker-cursor').classList.add('hidden');
        });

        // ===== 对比度检测事件 =====
        // 前景色选择器
        document.getElementById('fg-color-picker').addEventListener('input', (e) => {
            document.getElementById('fg-color-text').value = e.target.value;
            this.updateContrast();
        });

        // 前景色文本输入
        document.getElementById('fg-color-text').addEventListener('input', (e) => {
            const value = e.target.value.trim();
            if (value.startsWith('#') && (value.length === 4 || value.length === 7)) {
                document.getElementById('fg-color-picker').value = value;
                this.updateContrast();
            }
        });

        // 背景色选择器
        document.getElementById('bg-color-picker').addEventListener('input', (e) => {
            document.getElementById('bg-color-text').value = e.target.value;
            this.updateContrast();
        });

        // 背景色文本输入
        document.getElementById('bg-color-text').addEventListener('input', (e) => {
            const value = e.target.value.trim();
            if (value.startsWith('#') && (value.length === 4 || value.length === 7)) {
                document.getElementById('bg-color-picker').value = value;
                this.updateContrast();
            }
        });

        // ===== 导出为代码事件 =====
        document.getElementById('generate-code-btn').addEventListener('click', () => {
            this.generateCode();
        });

        document.getElementById('copy-code-btn').addEventListener('click', () => {
            this.copyCode();
        });

        // 当导出源选择改变时，如果选择了调色板，动态加载调色板列表
        document.getElementById('export-source-select').addEventListener('change', (e) => {
            if (e.target.value === 'palette') {
                this.showPaletteSelector();
            }
        });
    }

    // ===== 取色功能 =====
    startColorPicker() {
        this.isPickerActive = true;
        document.getElementById('picker-overlay').classList.remove('hidden');

        // 如果是 Tauri 环境，调用后端取色
        if (window.__TAURI__) {
            this.startTauriColorPicker();
        } else {
            // Web 环境的模拟取色
            this.startWebColorPicker();
        }
    }

    async startTauriColorPicker() {
        try {
            const { invoke } = window.__TAURI__.tauri;
            const result = await invoke('pick_color_at_cursor');
            this.handlePickedColor(result.hex);
        } catch (error) {
            console.error('取色失败:', error);
            alert('取色失败，请重试');
        }
    }

    startWebColorPicker() {
        // Web 环境下，提示用户手动输入颜色
        this.cancelColorPicker();

        const color = prompt('Web 版无法直接取色，请输入颜色值：\n支持格式：#FF0000、rgb(255,0,0)、red 等');
        if (color) {
            const result = ColorUtils.convertToAllFormats(color);
            if (result) {
                this.handlePickedColor(result.hex);
            } else {
                alert('无法识别的颜色格式，请重试');
            }
        }
    }

    handlePickedColor(color) {
        this.currentColor = color;
        this.updateColorDisplay(color);
        this.storage.addToHistory(color);
        this.loadHistory();
        this.copyToClipboardDirect(color);
        this.cancelColorPicker();
    }

    cancelColorPicker() {
        this.isPickerActive = false;
        document.getElementById('picker-overlay').classList.add('hidden');
    }

    // ===== 颜色转换 =====
    convertColor() {
        const input = document.getElementById('color-input').value.trim();
        if (!input) return;

        const result = ColorUtils.convertToAllFormats(input);
        if (result) {
            this.currentColor = result.hex;
            this.updateColorDisplay(result.hex);
            this.displayConversionResults(result);
            this.storage.addToHistory(result.hex);
            this.loadHistory();
        } else {
            alert('无法识别的颜色格式，请输入正确的颜色值');
        }
    }

    displayConversionResults(result) {
        document.getElementById('hex-output').textContent = result.hex;
        document.getElementById('rgb-output').textContent = result.rgb;
        document.getElementById('hsl-output').textContent = result.hsl;
        document.getElementById('hsv-output').textContent = result.hsv;
        document.getElementById('cmyk-output').textContent = result.cmyk;
    }

    // ===== 颜色显示更新 =====
    updateColorDisplay(color) {
        // 更新预览框
        document.getElementById('color-preview-box').style.backgroundColor = color;
        document.getElementById('current-color-hex').textContent = color;

        // 更新转换结果
        const result = ColorUtils.convertToAllFormats(color);
        if (result) {
            this.displayConversionResults(result);
        }

        // 更新色轮
        if (this.colorWheel) {
            this.colorWheel.setColor(color);
        }

        // 更新和谐色
        this.updateHarmonyColors();
    }

    // ===== 和谐色生成 =====
    updateHarmonyColors() {
        const harmonyColors = ColorUtils.generateHarmony(this.currentColor, this.currentHarmonyMode);
        const container = document.getElementById('harmony-colors');
        container.innerHTML = '';

        harmonyColors.forEach((color, index) => {
            const item = document.createElement('div');
            item.className = 'harmony-color-item';
            item.innerHTML = `
                <div class="harmony-color-box" style="background-color: ${color}" title="点击复制"></div>
                <div class="harmony-color-label">${color}</div>
            `;

            item.querySelector('.harmony-color-box').addEventListener('click', () => {
                this.copyToClipboardDirect(color);
                this.storage.addToHistory(color);
                this.loadHistory();
            });

            container.appendChild(item);
        });
    }

    saveHarmonyAsPalette() {
        const harmonyColors = ColorUtils.generateHarmony(this.currentColor, this.currentHarmonyMode);
        const name = prompt('请输入调色板名称:', `${this.currentHarmonyMode}-${Date.now()}`);
        if (name) {
            this.storage.addPalette(name, harmonyColors);
            this.loadPalettes();
            alert('调色板已保存！');
        }
    }

    // ===== 主题加载 =====
    loadThemes(category = 'all') {
        const themes = this.themeManager.getThemesByCategory(category);
        const container = document.getElementById('theme-list');
        container.innerHTML = '';

        themes.forEach(theme => {
            const card = document.createElement('div');
            card.className = 'theme-card';
            card.innerHTML = `
                <div class="theme-card-header">
                    <div class="theme-card-name">${theme.name}</div>
                    <div class="theme-card-tag">${this.getCategoryName(theme.category)}</div>
                </div>
                <div class="theme-colors">
                    ${theme.colors.map(color => `
                        <div class="theme-color-swatch" style="background-color: ${color}" title="${color}"></div>
                    `).join('')}
                </div>
            `;

            card.addEventListener('click', () => {
                if (confirm(`是否将"${theme.name}"保存到您的调色板？`)) {
                    this.storage.addPalette(theme.name, theme.colors);
                    this.loadPalettes();
                    alert('已保存到调色板！');
                }
            });

            container.appendChild(card);
        });
    }

    getCategoryName(category) {
        const names = {
            'tech': '科技',
            'nature': '自然',
            'warm': '温暖',
            'cool': '冷峻',
            'medical': '医疗',
            'finance': '金融'
        };
        return names[category] || category;
    }

    // ===== 调色板管理 =====
    loadPalettes() {
        const palettes = this.storage.getPalettes();
        const container = document.getElementById('palette-list');
        container.innerHTML = '';

        if (palettes.length === 0) {
            container.innerHTML = '<p style="color: #999; text-align: center;">暂无调色板，快去创建一个吧！</p>';
            return;
        }

        palettes.forEach(palette => {
            const card = document.createElement('div');
            card.className = 'palette-card';
            card.innerHTML = `
                <div class="palette-card-header">
                    <div class="palette-name">${palette.name}</div>
                    <div class="palette-actions">
                        <button class="copy-btn" title="删除" data-palette-id="${palette.id}">🗑️</button>
                    </div>
                </div>
                <div class="palette-colors">
                    ${palette.colors.map(color => `
                        <div class="palette-color-item" style="background-color: ${color}" title="${color}"></div>
                    `).join('')}
                </div>
            `;

            // 删除调色板
            card.querySelector('[data-palette-id]').addEventListener('click', (e) => {
                e.stopPropagation();
                if (confirm(`确定要删除调色板"${palette.name}"吗？`)) {
                    this.storage.deletePalette(palette.id);
                    this.loadPalettes();
                }
            });

            // 点击颜色复制
            card.querySelectorAll('.palette-color-item').forEach(item => {
                item.addEventListener('click', () => {
                    const color = item.style.backgroundColor;
                    const hex = this.rgbToHex(color);
                    this.copyToClipboardDirect(hex);
                    this.storage.addToHistory(hex);
                    this.loadHistory();
                });
            });

            container.appendChild(card);
        });
    }

    showNewPaletteModal() {
        document.getElementById('new-palette-modal').classList.remove('hidden');
        document.getElementById('palette-name-input').value = '';
        document.getElementById('palette-name-input').focus();
    }

    hideNewPaletteModal() {
        document.getElementById('new-palette-modal').classList.add('hidden');
    }

    createNewPalette() {
        const name = document.getElementById('palette-name-input').value.trim();
        if (!name) {
            alert('请输入调色板名称');
            return;
        }

        this.storage.addPalette(name, [this.currentColor]);
        this.loadPalettes();
        this.hideNewPaletteModal();
        alert('调色板创建成功！');
    }

    // ===== 历史记录 =====
    loadHistory() {
        const history = this.storage.getHistory();
        const favorites = this.storage.getFavorites();
        const container = document.getElementById('history-list');
        container.innerHTML = '';

        if (history.length === 0) {
            container.innerHTML = '<p style="color: #999; text-align: center;">暂无历史记录</p>';
            return;
        }

        history.forEach(item => {
            const div = document.createElement('div');
            div.className = 'history-item';
            div.style.backgroundColor = item.color;
            div.title = item.color;

            if (favorites.includes(item.color)) {
                const fav = document.createElement('span');
                fav.className = 'history-item-fav';
                fav.textContent = '⭐';
                div.appendChild(fav);
            }

            div.addEventListener('click', () => {
                this.currentColor = item.color;
                this.updateColorDisplay(item.color);
                this.copyToClipboardDirect(item.color);
            });

            container.appendChild(div);
        });
    }

    // ===== 剪贴板操作 =====
    async copyToClipboard(button) {
        const parent = button.parentElement;
        const textElement = parent.querySelector('span');
        const text = textElement ? textElement.textContent : '';

        await this.copyToClipboardDirect(text);
    }

    async copyToClipboardDirect(text) {
        try {
            if (window.__TAURI__) {
                await window.__TAURI__.clipboard.writeText(text);
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(text);
            } else {
                // 降级方案
                const textarea = document.createElement('textarea');
                textarea.value = text;
                document.body.appendChild(textarea);
                textarea.select();
                document.execCommand('copy');
                document.body.removeChild(textarea);
            }
            this.showCopyFeedback();
        } catch (error) {
            console.error('复制失败:', error);
        }
    }

    showCopyFeedback() {
        // 可以添加一个临时的提示
        const feedback = document.createElement('div');
        feedback.textContent = '✓ 已复制';
        feedback.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #48C774;
            color: white;
            padding: 12px 24px;
            border-radius: 8px;
            font-size: 14px;
            z-index: 10001;
            animation: fadeIn 0.3s ease;
        `;
        document.body.appendChild(feedback);
        setTimeout(() => {
            feedback.style.animation = 'fadeOut 0.3s ease';
            setTimeout(() => feedback.remove(), 300);
        }, 1500);
    }

    // 辅助函数：RGB 字符串转 HEX
    rgbToHex(rgb) {
        const match = rgb.match(/\d+/g);
        if (match) {
            return ColorUtils.rgbToHex(
                parseInt(match[0]),
                parseInt(match[1]),
                parseInt(match[2])
            );
        }
        return rgb;
    }

    // ===== 图片提取颜色功能 =====
    async handleImageUpload(file) {
        if (!file) return;

        try {
            // 加载图片
            const img = await this.imageExtractor.loadImage(file);

            // 显示预览区域
            document.getElementById('image-upload-area').style.display = 'none';
            document.getElementById('image-preview-container').classList.remove('hidden');

            // 绘制图片到 canvas
            const canvas = document.getElementById('image-canvas');
            this.imageExtractor.drawImageToCanvas(img, canvas);

            // 提取主色调
            const dominantColors = this.imageExtractor.extractDominantColors(img, 8);
            this.displayExtractedColors(dominantColors);

        } catch (error) {
            console.error('图片加载失败:', error);
            alert('图片加载失败，请重试');
        }
    }

    displayExtractedColors(colors) {
        const container = document.getElementById('extracted-colors-list');
        container.innerHTML = '';

        colors.forEach(color => {
            const item = document.createElement('div');
            item.className = 'extracted-color-item';
            item.innerHTML = `
                <div class="extracted-color-box" style="background-color: ${color}"></div>
                <div class="extracted-color-label">${color}</div>
            `;

            item.addEventListener('click', () => {
                this.currentColor = color;
                this.updateColorDisplay(color);
                this.storage.addToHistory(color);
                this.loadHistory();
                this.copyToClipboardDirect(color);
            });

            container.appendChild(item);
        });
    }

    handleCanvasClick(e) {
        const canvas = document.getElementById('image-canvas');
        const rect = canvas.getBoundingClientRect();
        const x = Math.floor(e.clientX - rect.left);
        const y = Math.floor(e.clientY - rect.top);

        const color = this.imageExtractor.getColorAtPosition(x, y);
        if (color) {
            this.currentColor = color;
            this.updateColorDisplay(color);
            this.storage.addToHistory(color);
            this.loadHistory();
            this.copyToClipboardDirect(color);
        }
    }

    handleCanvasMouseMove(e) {
        const canvas = document.getElementById('image-canvas');
        const rect = canvas.getBoundingClientRect();
        const cursor = document.getElementById('picker-cursor');

        cursor.classList.remove('hidden');
        cursor.style.left = (e.clientX - rect.left - 10) + 'px';
        cursor.style.top = (e.clientY - rect.top - 10) + 'px';
    }

    clearImage() {
        document.getElementById('image-upload-area').style.display = 'block';
        document.getElementById('image-preview-container').classList.add('hidden');
        document.getElementById('image-file-input').value = '';
        document.getElementById('extracted-colors-list').innerHTML = '';
    }

    // ===== 对比度检测功能 =====
    updateContrast() {
        const fgColor = document.getElementById('fg-color-picker').value;
        const bgColor = document.getElementById('bg-color-picker').value;

        // 更新文本输入框
        document.getElementById('fg-color-text').value = fgColor;
        document.getElementById('bg-color-text').value = bgColor;

        // 计算对比度
        const ratio = ColorUtils.calculateContrast(fgColor, bgColor);

        if (!ratio) {
            console.error('无法计算对比度');
            return;
        }

        // 更新预览框
        const previewBox = document.getElementById('contrast-preview-box');
        previewBox.style.backgroundColor = bgColor;
        previewBox.style.color = fgColor;

        // 更新对比度值
        const ratioValue = ratio.toFixed(2);
        document.getElementById('contrast-ratio-value').textContent = `${ratioValue}:1`;

        // 检查 WCAG 合规性
        const wcag = ColorUtils.checkWCAG(ratio);

        // 更新 WCAG 状态
        this.updateWCAGStatus('wcag-aa-normal', wcag.aa_normal);
        this.updateWCAGStatus('wcag-aa-large', wcag.aa_large);
        this.updateWCAGStatus('wcag-aaa-normal', wcag.aaa_normal);
        this.updateWCAGStatus('wcag-aaa-large', wcag.aaa_large);
    }

    updateWCAGStatus(elementId, passed) {
        const element = document.getElementById(elementId);
        if (passed) {
            element.textContent = '✓ 通过';
            element.className = 'wcag-status pass';
        } else {
            element.textContent = '✗ 未通过';
            element.className = 'wcag-status fail';
        }
    }

    // ===== 深色模式功能 =====
    loadThemePreference() {
        // 从 localStorage 加载主题偏好
        const savedTheme = localStorage.getItem('color-tool-theme');
        if (savedTheme) {
            this.setTheme(savedTheme);
        } else {
            // 检测系统主题偏好
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            this.setTheme(prefersDark ? 'dark' : 'light');
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.setTheme(newTheme);
    }

    setTheme(theme) {
        this.currentTheme = theme;
        document.documentElement.setAttribute('data-theme', theme);

        // 更新图标
        const icon = document.getElementById('theme-icon');
        icon.textContent = theme === 'light' ? '🌙' : '☀️';

        // 保存偏好
        localStorage.setItem('color-tool-theme', theme);
    }

    // ===== 导出为代码功能 =====
    generateCode() {
        const source = document.getElementById('export-source-select').value;
        const format = document.getElementById('export-format-select').value;

        // 获取要导出的颜色
        const colors = this.getExportColors(source);

        if (!colors || colors.length === 0) {
            alert('没有可导出的颜色');
            return;
        }

        // 根据格式生成代码
        let code = '';
        switch (format) {
            case 'css':
                code = this.exportAsCSS(colors);
                break;
            case 'scss':
                code = this.exportAsSCSS(colors);
                break;
            case 'js':
                code = this.exportAsJS(colors);
                break;
            case 'json':
                code = this.exportAsJSON(colors);
                break;
            case 'tailwind':
                code = this.exportAsTailwind(colors);
                break;
        }

        // 显示代码
        document.getElementById('code-output').textContent = code;
        document.getElementById('export-code-result').classList.remove('hidden');
    }

    getExportColors(source) {
        switch (source) {
            case 'current':
                return [{ name: 'primary', hex: this.currentColor }];

            case 'harmony':
                const harmonyColors = ColorUtils.generateHarmony(this.currentColor, this.currentHarmonyMode);
                return harmonyColors.map((color, index) => ({
                    name: `color-${index + 1}`,
                    hex: color
                }));

            case 'palette':
                // 从用户选择的调色板获取
                const selectedPalette = this.selectedExportPalette;
                if (!selectedPalette) {
                    alert('请先选择一个调色板');
                    return null;
                }
                return selectedPalette.colors.map((color, index) => ({
                    name: `color-${index + 1}`,
                    hex: color
                }));

            default:
                return null;
        }
    }

    exportAsCSS(colors) {
        let code = ':root {\n';
        colors.forEach(color => {
            code += `  --${color.name}: ${color.hex};\n`;
        });
        code += '}';
        return code;
    }

    exportAsSCSS(colors) {
        let code = '// SCSS Variables\n';
        colors.forEach(color => {
            code += `$${color.name}: ${color.hex};\n`;
        });
        return code;
    }

    exportAsJS(colors) {
        let code = '// JavaScript Object\n';
        code += 'const colors = {\n';
        colors.forEach((color, index) => {
            const comma = index < colors.length - 1 ? ',' : '';
            code += `  ${color.name}: '${color.hex}'${comma}\n`;
        });
        code += '};\n\nexport default colors;';
        return code;
    }

    exportAsJSON(colors) {
        const obj = {};
        colors.forEach(color => {
            obj[color.name] = color.hex;
        });
        return JSON.stringify(obj, null, 2);
    }

    exportAsTailwind(colors) {
        let code = '// Tailwind CSS Config\n';
        code += 'module.exports = {\n';
        code += '  theme: {\n';
        code += '    extend: {\n';
        code += '      colors: {\n';
        colors.forEach((color, index) => {
            const comma = index < colors.length - 1 ? ',' : '';
            code += `        '${color.name}': '${color.hex}'${comma}\n`;
        });
        code += '      }\n';
        code += '    }\n';
        code += '  }\n';
        code += '}';
        return code;
    }

    async copyCode() {
        const code = document.getElementById('code-output').textContent;
        await this.copyToClipboardDirect(code);
    }

    showPaletteSelector() {
        const palettes = this.storage.getPalettes();
        if (palettes.length === 0) {
            alert('还没有保存的调色板，请先创建一个调色板');
            document.getElementById('export-source-select').value = 'current';
            return;
        }

        // 显示选择对话框
        const paletteNames = palettes.map((p, index) => `${index + 1}. ${p.name}`).join('\n');
        const choice = prompt(`选择要导出的调色板：\n\n${paletteNames}\n\n请输入序号:`);

        if (choice) {
            const index = parseInt(choice) - 1;
            if (index >= 0 && index < palettes.length) {
                this.selectedExportPalette = palettes[index];
            } else {
                alert('无效的选择');
                document.getElementById('export-source-select').value = 'current';
            }
        } else {
            document.getElementById('export-source-select').value = 'current';
        }
    }

    // ===== 键盘快捷键功能 =====
    initKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcut(e);
        });
    }

    handleKeyboardShortcut(e) {
        // 检测是否按下了 Ctrl (Windows) 或 Cmd (Mac)
        const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const ctrlKey = isMac ? e.metaKey : e.ctrlKey;

        // 如果在输入框中，跳过某些快捷键
        const isInputFocused = ['INPUT', 'TEXTAREA'].includes(e.target.tagName);

        // Esc - 取消取色或关闭弹窗
        if (e.key === 'Escape') {
            if (this.isPickerActive) {
                this.cancelColorPicker();
            } else if (!document.getElementById('new-palette-modal').classList.contains('hidden')) {
                this.hideNewPaletteModal();
            }
            return;
        }

        // 如果在输入框中，跳过以下快捷键
        if (isInputFocused) return;

        // Ctrl/Cmd + K - 开始取色
        if (ctrlKey && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            this.startColorPicker();
            return;
        }

        // Ctrl/Cmd + D - 切换深色模式
        if (ctrlKey && e.key.toLowerCase() === 'd') {
            e.preventDefault();
            this.toggleTheme();
            return;
        }

        // Ctrl/Cmd + E - 导出代码
        if (ctrlKey && e.key.toLowerCase() === 'e') {
            e.preventDefault();
            this.generateCode();
            // 滚动到导出区域
            document.querySelector('.export-code-section').scrollIntoView({ behavior: 'smooth' });
            return;
        }

        // Ctrl/Cmd + C - 复制当前颜色
        if (ctrlKey && e.key.toLowerCase() === 'c' && !e.shiftKey) {
            e.preventDefault();
            this.copyToClipboardDirect(this.currentColor);
            return;
        }

        // Ctrl/Cmd + Shift + C - 复制当前颜色的所有格式
        if (ctrlKey && e.shiftKey && e.key.toLowerCase() === 'c') {
            e.preventDefault();
            const formats = ColorUtils.convertToAllFormats(this.currentColor);
            if (formats) {
                const text = `HEX: ${formats.hex}\nRGB: ${formats.rgb}\nHSL: ${formats.hsl}\nHSV: ${formats.hsv}\nCMYK: ${formats.cmyk}`;
                this.copyToClipboardDirect(text);
            }
            return;
        }

        // ? - 显示快捷键帮助
        if (e.key === '?' && e.shiftKey) {
            e.preventDefault();
            this.showKeyboardHelp();
            return;
        }
    }

    showKeyboardHelp() {
        const isMac = navigator.platform.toUpperCase().indexOf('MAC') >= 0;
        const mod = isMac ? 'Cmd' : 'Ctrl';

        const helpText = `
🎹 键盘快捷键

${mod} + K    开始取色
${mod} + D    切换深色/浅色模式
${mod} + E    导出当前颜色为代码
${mod} + C    复制当前颜色 (HEX)
${mod} + Shift + C    复制当前颜色 (所有格式)
Esc       取消取色/关闭弹窗
?         显示此帮助

提示：Web 版无法使用全局快捷键进行屏幕取色
        `.trim();

        alert(helpText);
    }
}

// 应用启动
document.addEventListener('DOMContentLoaded', () => {
    window.app = new ColorToolApp();
});
