// 颜色格式转换工具类
class ColorUtils {
    // HEX 转 RGB
    static hexToRgb(hex) {
        // 移除 # 号
        hex = hex.replace(/^#/, '');

        // 处理 3 位简写
        if (hex.length === 3) {
            hex = hex.split('').map(c => c + c).join('');
        }

        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);

        return { r, g, b };
    }

    // RGB 转 HEX
    static rgbToHex(r, g, b) {
        const toHex = (n) => {
            const hex = Math.round(n).toString(16);
            return hex.length === 1 ? '0' + hex : hex;
        };
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
    }

    // RGB 转 HSL
    static rgbToHsl(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // 灰色
        } else {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r:
                    h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                    break;
                case g:
                    h = ((b - r) / d + 2) / 6;
                    break;
                case b:
                    h = ((r - g) / d + 4) / 6;
                    break;
            }
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }

    // HSL 转 RGB
    static hslToRgb(h, s, l) {
        h /= 360;
        s /= 100;
        l /= 100;

        let r, g, b;

        if (s === 0) {
            r = g = b = l; // 灰色
        } else {
            const hue2rgb = (p, q, t) => {
                if (t < 0) t += 1;
                if (t > 1) t -= 1;
                if (t < 1/6) return p + (q - p) * 6 * t;
                if (t < 1/2) return q;
                if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
                return p;
            };

            const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
            const p = 2 * l - q;

            r = hue2rgb(p, q, h + 1/3);
            g = hue2rgb(p, q, h);
            b = hue2rgb(p, q, h - 1/3);
        }

        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }

    // RGB 转 HSV
    static rgbToHsv(r, g, b) {
        r /= 255;
        g /= 255;
        b /= 255;

        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const d = max - min;
        let h, s = max === 0 ? 0 : d / max;
        const v = max;

        if (max === min) {
            h = 0;
        } else {
            switch (max) {
                case r:
                    h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
                    break;
                case g:
                    h = ((b - r) / d + 2) / 6;
                    break;
                case b:
                    h = ((r - g) / d + 4) / 6;
                    break;
            }
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            v: Math.round(v * 100)
        };
    }

    // HSV 转 RGB
    static hsvToRgb(h, s, v) {
        h /= 360;
        s /= 100;
        v /= 100;

        let r, g, b;
        const i = Math.floor(h * 6);
        const f = h * 6 - i;
        const p = v * (1 - s);
        const q = v * (1 - f * s);
        const t = v * (1 - (1 - f) * s);

        switch (i % 6) {
            case 0: r = v; g = t; b = p; break;
            case 1: r = q; g = v; b = p; break;
            case 2: r = p; g = v; b = t; break;
            case 3: r = p; g = q; b = v; break;
            case 4: r = t; g = p; b = v; break;
            case 5: r = v; g = p; b = q; break;
        }

        return {
            r: Math.round(r * 255),
            g: Math.round(g * 255),
            b: Math.round(b * 255)
        };
    }

    // RGB 转 CMYK
    static rgbToCmyk(r, g, b) {
        let c = 1 - (r / 255);
        let m = 1 - (g / 255);
        let y = 1 - (b / 255);
        let k = Math.min(c, m, y);

        if (k === 1) {
            c = m = y = 0;
        } else {
            c = Math.round(((c - k) / (1 - k)) * 100);
            m = Math.round(((m - k) / (1 - k)) * 100);
            y = Math.round(((y - k) / (1 - k)) * 100);
        }
        k = Math.round(k * 100);

        return { c, m, y, k };
    }

    // CMYK 转 RGB
    static cmykToRgb(c, m, y, k) {
        c /= 100;
        m /= 100;
        y /= 100;
        k /= 100;

        const r = Math.round(255 * (1 - c) * (1 - k));
        const g = Math.round(255 * (1 - m) * (1 - k));
        const b = Math.round(255 * (1 - y) * (1 - k));

        return { r, g, b };
    }

    // 解析任意颜色字符串
    static parseColor(colorString) {
        colorString = colorString.trim();

        // HEX 格式
        if (/^#?([0-9A-F]{3}|[0-9A-F]{6})$/i.test(colorString)) {
            return { type: 'hex', value: colorString };
        }

        // RGB 格式
        const rgbMatch = colorString.match(/rgb\s*\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
        if (rgbMatch) {
            return {
                type: 'rgb',
                value: {
                    r: parseInt(rgbMatch[1]),
                    g: parseInt(rgbMatch[2]),
                    b: parseInt(rgbMatch[3])
                }
            };
        }

        // HSL 格式
        const hslMatch = colorString.match(/hsl\s*\(\s*(\d+)\s*,\s*(\d+)%?\s*,\s*(\d+)%?\s*\)/i);
        if (hslMatch) {
            return {
                type: 'hsl',
                value: {
                    h: parseInt(hslMatch[1]),
                    s: parseInt(hslMatch[2]),
                    l: parseInt(hslMatch[3])
                }
            };
        }

        // HSV 格式
        const hsvMatch = colorString.match(/hsv\s*\(\s*(\d+)\s*,\s*(\d+)%?\s*,\s*(\d+)%?\s*\)/i);
        if (hsvMatch) {
            return {
                type: 'hsv',
                value: {
                    h: parseInt(hsvMatch[1]),
                    s: parseInt(hsvMatch[2]),
                    v: parseInt(hsvMatch[3])
                }
            };
        }

        // CMYK 格式
        const cmykMatch = colorString.match(/cmyk\s*\(\s*(\d+)%?\s*,\s*(\d+)%?\s*,\s*(\d+)%?\s*,\s*(\d+)%?\s*\)/i);
        if (cmykMatch) {
            return {
                type: 'cmyk',
                value: {
                    c: parseInt(cmykMatch[1]),
                    m: parseInt(cmykMatch[2]),
                    y: parseInt(cmykMatch[3]),
                    k: parseInt(cmykMatch[4])
                }
            };
        }

        return null;
    }

    // 转换为所有格式
    static convertToAllFormats(colorString) {
        const parsed = this.parseColor(colorString);
        if (!parsed) return null;

        let rgb;

        // 先转换为 RGB
        switch (parsed.type) {
            case 'hex':
                rgb = this.hexToRgb(parsed.value);
                break;
            case 'rgb':
                rgb = parsed.value;
                break;
            case 'hsl':
                rgb = this.hslToRgb(parsed.value.h, parsed.value.s, parsed.value.l);
                break;
            case 'hsv':
                rgb = this.hsvToRgb(parsed.value.h, parsed.value.s, parsed.value.v);
                break;
            case 'cmyk':
                rgb = this.cmykToRgb(parsed.value.c, parsed.value.m, parsed.value.y, parsed.value.k);
                break;
        }

        // 从 RGB 转换为其他格式
        const hex = this.rgbToHex(rgb.r, rgb.g, rgb.b);
        const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
        const hsv = this.rgbToHsv(rgb.r, rgb.g, rgb.b);
        const cmyk = this.rgbToCmyk(rgb.r, rgb.g, rgb.b);

        return {
            hex: hex,
            rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
            hsl: `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`,
            hsv: `hsv(${hsv.h}, ${hsv.s}%, ${hsv.v}%)`,
            cmyk: `cmyk(${cmyk.c}, ${cmyk.m}, ${cmyk.y}, ${cmyk.k})`,
            rgbObj: rgb,
            hslObj: hsl,
            hsvObj: hsv,
            cmykObj: cmyk
        };
    }

    // 生成和谐色（配色方案）
    static generateHarmony(baseHex, mode) {
        const rgb = this.hexToRgb(baseHex);
        const hsl = this.rgbToHsl(rgb.r, rgb.g, rgb.b);
        const colors = [baseHex]; // 基准色

        switch (mode) {
            case 'complementary': // 互补色
                colors.push(this.hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l));
                break;

            case 'triadic': // 三元色
                colors.push(this.hslToHex((hsl.h + 120) % 360, hsl.s, hsl.l));
                colors.push(this.hslToHex((hsl.h + 240) % 360, hsl.s, hsl.l));
                break;

            case 'analogous': // 类似色
                colors.push(this.hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l));
                colors.push(this.hslToHex((hsl.h - 30 + 360) % 360, hsl.s, hsl.l));
                break;

            case 'split-complementary': // 分裂互补
                colors.push(this.hslToHex((hsl.h + 150) % 360, hsl.s, hsl.l));
                colors.push(this.hslToHex((hsl.h + 210) % 360, hsl.s, hsl.l));
                break;

            case 'tetradic': // 四元色
                colors.push(this.hslToHex((hsl.h + 90) % 360, hsl.s, hsl.l));
                colors.push(this.hslToHex((hsl.h + 180) % 360, hsl.s, hsl.l));
                colors.push(this.hslToHex((hsl.h + 270) % 360, hsl.s, hsl.l));
                break;
        }

        return colors;
    }

    // HSL 转 HEX（辅助方法）
    static hslToHex(h, s, l) {
        const rgb = this.hslToRgb(h, s, l);
        return this.rgbToHex(rgb.r, rgb.g, rgb.b);
    }

    // 计算对比度（用于文字颜色选择）
    static getContrastColor(hex) {
        const rgb = this.hexToRgb(hex);
        const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
        return brightness > 128 ? '#000000' : '#FFFFFF';
    }

    // ===== WCAG 对比度检测 =====

    // 计算相对亮度（WCAG 2.0 公式）
    static calculateLuminance(r, g, b) {
        // 转换为 0-1 范围
        const rsRGB = r / 255;
        const gsRGB = g / 255;
        const bsRGB = b / 255;

        // 应用 gamma 校正
        const rLinear = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
        const gLinear = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
        const bLinear = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

        // 计算相对亮度
        return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
    }

    // 计算两个颜色的对比度
    static calculateContrast(color1, color2) {
        // 解析颜色
        const parsed1 = this.parseColor(color1);
        const parsed2 = this.parseColor(color2);

        if (!parsed1 || !parsed2) return null;

        // 获取 RGB
        let rgb1, rgb2;

        if (parsed1.type === 'hex') {
            rgb1 = this.hexToRgb(parsed1.value);
        } else if (parsed1.type === 'rgb') {
            rgb1 = parsed1.value;
        } else {
            const converted = this.convertToAllFormats(color1);
            rgb1 = converted.rgbObj;
        }

        if (parsed2.type === 'hex') {
            rgb2 = this.hexToRgb(parsed2.value);
        } else if (parsed2.type === 'rgb') {
            rgb2 = parsed2.value;
        } else {
            const converted = this.convertToAllFormats(color2);
            rgb2 = converted.rgbObj;
        }

        // 计算亮度
        const L1 = this.calculateLuminance(rgb1.r, rgb1.g, rgb1.b);
        const L2 = this.calculateLuminance(rgb2.r, rgb2.g, rgb2.b);

        // 对比度公式：(L1 + 0.05) / (L2 + 0.05)
        // L1 应该是较亮的颜色
        const lighter = Math.max(L1, L2);
        const darker = Math.min(L1, L2);

        const ratio = (lighter + 0.05) / (darker + 0.05);
        return ratio;
    }

    // 检查 WCAG 合规性
    static checkWCAG(ratio) {
        return {
            // WCAG AA - 普通文字（4.5:1）
            aa_normal: ratio >= 4.5,
            // WCAG AA - 大文字（3:1）
            aa_large: ratio >= 3,
            // WCAG AAA - 普通文字（7:1）
            aaa_normal: ratio >= 7,
            // WCAG AAA - 大文字（4.5:1）
            aaa_large: ratio >= 4.5
        };
    }
}

// 导出给其他模块使用
window.ColorUtils = ColorUtils;
