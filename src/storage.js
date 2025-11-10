// 本地存储管理类
class StorageManager {
    constructor() {
        this.STORAGE_KEY_PALETTES = 'colortool_palettes';
        this.STORAGE_KEY_HISTORY = 'colortool_history';
        this.STORAGE_KEY_FAVORITES = 'colortool_favorites';
        this.MAX_HISTORY = 50; // 最多保存 50 条历史
    }

    // ===== 调色板管理 =====

    // 获取所有调色板
    getPalettes() {
        const data = localStorage.getItem(this.STORAGE_KEY_PALETTES);
        return data ? JSON.parse(data) : [];
    }

    // 添加新调色板
    addPalette(name, colors) {
        const palettes = this.getPalettes();
        const newPalette = {
            id: Date.now().toString(),
            name: name,
            colors: colors,
            createdAt: new Date().toISOString()
        };
        palettes.push(newPalette);
        localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(palettes));
        return newPalette;
    }

    // 更新调色板
    updatePalette(id, name, colors) {
        const palettes = this.getPalettes();
        const index = palettes.findIndex(p => p.id === id);
        if (index !== -1) {
            palettes[index].name = name;
            palettes[index].colors = colors;
            palettes[index].updatedAt = new Date().toISOString();
            localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(palettes));
            return true;
        }
        return false;
    }

    // 删除调色板
    deletePalette(id) {
        const palettes = this.getPalettes();
        const filtered = palettes.filter(p => p.id !== id);
        localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(filtered));
        return true;
    }

    // 添加颜色到调色板
    addColorToPalette(paletteId, color) {
        const palettes = this.getPalettes();
        const palette = palettes.find(p => p.id === paletteId);
        if (palette) {
            if (!palette.colors.includes(color)) {
                palette.colors.push(color);
                localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(palettes));
                return true;
            }
        }
        return false;
    }

    // 从调色板移除颜色
    removeColorFromPalette(paletteId, color) {
        const palettes = this.getPalettes();
        const palette = palettes.find(p => p.id === paletteId);
        if (palette) {
            palette.colors = palette.colors.filter(c => c !== color);
            localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(palettes));
            return true;
        }
        return false;
    }

    // ===== 历史记录管理 =====

    // 获取历史记录
    getHistory() {
        const data = localStorage.getItem(this.STORAGE_KEY_HISTORY);
        return data ? JSON.parse(data) : [];
    }

    // 添加到历史记录
    addToHistory(color) {
        let history = this.getHistory();

        // 移除重复的颜色（如果已存在）
        history = history.filter(item => item.color !== color);

        // 添加到开头
        history.unshift({
            color: color,
            timestamp: new Date().toISOString()
        });

        // 限制历史记录数量
        if (history.length > this.MAX_HISTORY) {
            history = history.slice(0, this.MAX_HISTORY);
        }

        localStorage.setItem(this.STORAGE_KEY_HISTORY, JSON.stringify(history));
        return true;
    }

    // 清空历史记录
    clearHistory() {
        localStorage.setItem(this.STORAGE_KEY_HISTORY, JSON.stringify([]));
        return true;
    }

    // 删除单条历史记录
    removeFromHistory(color) {
        let history = this.getHistory();
        history = history.filter(item => item.color !== color);
        localStorage.setItem(this.STORAGE_KEY_HISTORY, JSON.stringify(history));
        return true;
    }

    // ===== 收藏管理 =====

    // 获取收藏列表
    getFavorites() {
        const data = localStorage.getItem(this.STORAGE_KEY_FAVORITES);
        return data ? JSON.parse(data) : [];
    }

    // 添加到收藏
    addToFavorites(color) {
        const favorites = this.getFavorites();
        if (!favorites.includes(color)) {
            favorites.push(color);
            localStorage.setItem(this.STORAGE_KEY_FAVORITES, JSON.stringify(favorites));
            return true;
        }
        return false;
    }

    // 从收藏移除
    removeFromFavorites(color) {
        let favorites = this.getFavorites();
        favorites = favorites.filter(c => c !== color);
        localStorage.setItem(this.STORAGE_KEY_FAVORITES, JSON.stringify(favorites));
        return true;
    }

    // 检查是否已收藏
    isFavorite(color) {
        const favorites = this.getFavorites();
        return favorites.includes(color);
    }

    // 切换收藏状态
    toggleFavorite(color) {
        if (this.isFavorite(color)) {
            return this.removeFromFavorites(color);
        } else {
            return this.addToFavorites(color);
        }
    }

    // ===== 数据导出/导入 =====

    // 导出所有数据
    exportData() {
        return {
            palettes: this.getPalettes(),
            history: this.getHistory(),
            favorites: this.getFavorites(),
            exportDate: new Date().toISOString()
        };
    }

    // 导入数据
    importData(data) {
        try {
            if (data.palettes) {
                localStorage.setItem(this.STORAGE_KEY_PALETTES, JSON.stringify(data.palettes));
            }
            if (data.history) {
                localStorage.setItem(this.STORAGE_KEY_HISTORY, JSON.stringify(data.history));
            }
            if (data.favorites) {
                localStorage.setItem(this.STORAGE_KEY_FAVORITES, JSON.stringify(data.favorites));
            }
            return true;
        } catch (e) {
            console.error('导入数据失败:', e);
            return false;
        }
    }

    // 清空所有数据
    clearAllData() {
        localStorage.removeItem(this.STORAGE_KEY_PALETTES);
        localStorage.removeItem(this.STORAGE_KEY_HISTORY);
        localStorage.removeItem(this.STORAGE_KEY_FAVORITES);
        return true;
    }

    // ===== 统计信息 =====

    // 获取统计信息
    getStats() {
        return {
            palettesCount: this.getPalettes().length,
            historyCount: this.getHistory().length,
            favoritesCount: this.getFavorites().length,
            totalColors: this.getPalettes().reduce((sum, p) => sum + p.colors.length, 0)
        };
    }
}

// 导出
window.StorageManager = StorageManager;
