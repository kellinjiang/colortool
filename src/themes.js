// 主题配色预设数据
const THEME_PALETTES = [
    // ===== 科技类 =====
    {
        name: "科技蓝",
        category: "tech",
        colors: ["#0A84FF", "#5AC8FA", "#007AFF", "#00C7BE", "#30B0C7"]
    },
    {
        name: "赛博朋克",
        category: "tech",
        colors: ["#FF006E", "#FB5607", "#FFBE0B", "#8338EC", "#3A86FF"]
    },
    {
        name: "深空灰",
        category: "tech",
        colors: ["#2C3E50", "#34495E", "#7F8C8D", "#95A5A6", "#BDC3C7"]
    },
    {
        name: "霓虹夜",
        category: "tech",
        colors: ["#FF00FF", "#00FFFF", "#FF0080", "#0080FF", "#8000FF"]
    },
    {
        name: "矩阵绿",
        category: "tech",
        colors: ["#00FF41", "#008F11", "#00D700", "#39FF14", "#0BDA51"]
    },
    {
        name: "量子蓝",
        category: "tech",
        colors: ["#1E3A8A", "#3B82F6", "#60A5FA", "#93C5FD", "#DBEAFE"]
    },
    {
        name: "未来银",
        category: "tech",
        colors: ["#E5E7EB", "#9CA3AF", "#6B7280", "#4B5563", "#1F2937"]
    },
    {
        name: "数据流",
        category: "tech",
        colors: ["#06B6D4", "#0891B2", "#0E7490", "#155E75", "#164E63"]
    },

    // ===== 自然类 =====
    {
        name: "森林绿",
        category: "nature",
        colors: ["#2D5016", "#4C7C2F", "#6FA844", "#8FBC8F", "#A8D5A8"]
    },
    {
        name: "海洋蓝",
        category: "nature",
        colors: ["#006994", "#0088B3", "#00A5CF", "#3CB9DB", "#7FD4E8"]
    },
    {
        name: "日落橙",
        category: "nature",
        colors: ["#FF6B35", "#F7931E", "#FBB03B", "#FDC830", "#F37335"]
    },
    {
        name: "樱花粉",
        category: "nature",
        colors: ["#FFB7C5", "#FFC0CB", "#FFD1DC", "#FFE4E1", "#FFF0F5"]
    },
    {
        name: "竹林",
        category: "nature",
        colors: ["#5D8233", "#7BA23F", "#9ABA5A", "#B8D283", "#D6EBAC"]
    },
    {
        name: "秋叶",
        category: "nature",
        colors: ["#C1440E", "#E97451", "#F29D52", "#FFAA5A", "#FFD285"]
    },
    {
        name: "薄荷绿",
        category: "nature",
        colors: ["#98D8C8", "#6ECCAF", "#4FB99F", "#2FA892", "#16968D"]
    },
    {
        name: "沙漠",
        category: "nature",
        colors: ["#E0C097", "#D4A574", "#C8935F", "#BC8A5F", "#A67153"]
    },
    {
        name: "雨后",
        category: "nature",
        colors: ["#A7C7E7", "#6CA6CD", "#4682B4", "#5F9EA0", "#4F94CD"]
    },
    {
        name: "草原",
        category: "nature",
        colors: ["#8FBC8F", "#90EE90", "#98FB98", "#9ACD32", "#ADFF2F"]
    },

    // ===== 温暖类 =====
    {
        name: "温暖阳光",
        category: "warm",
        colors: ["#FFD93D", "#FFC30B", "#FFB100", "#FF9E00", "#FF8C00"]
    },
    {
        name: "红茶",
        category: "warm",
        colors: ["#8B4513", "#A0522D", "#CD853F", "#DEB887", "#F5DEB3"]
    },
    {
        name: "焦糖",
        category: "warm",
        colors: ["#C68642", "#D4A253", "#E2B96D", "#EDD193", "#F8E9C0"]
    },
    {
        name: "秋意浓",
        category: "warm",
        colors: ["#DC143C", "#FF6347", "#FF7F50", "#FFA07A", "#FFB6C1"]
    },
    {
        name: "蜜桃",
        category: "warm",
        colors: ["#FFDAB9", "#FFCBA4", "#FFB6C1", "#FFA07A", "#FF8C69"]
    },
    {
        name: "咖啡馆",
        category: "warm",
        colors: ["#6F4E37", "#8B7355", "#A0826D", "#B8957F", "#D4A88A"]
    },
    {
        name: "暖橙",
        category: "warm",
        colors: ["#FF6600", "#FF7F00", "#FF8C00", "#FFA500", "#FFB347"]
    },
    {
        name: "砖红",
        category: "warm",
        colors: ["#B22222", "#CD5C5C", "#DC143C", "#F08080", "#FA8072"]
    },

    // ===== 冷峻类 =====
    {
        name: "冰川",
        category: "cool",
        colors: ["#B0E0E6", "#ADD8E6", "#87CEEB", "#87CEFA", "#00BFFF"]
    },
    {
        name: "午夜",
        category: "cool",
        colors: ["#191970", "#000080", "#00008B", "#0000CD", "#0000FF"]
    },
    {
        name: "钢铁",
        category: "cool",
        colors: ["#708090", "#778899", "#B0C4DE", "#C0C0C0", "#D3D3D3"]
    },
    {
        name: "极光",
        category: "cool",
        colors: ["#00CED1", "#48D1CC", "#40E0D0", "#7FFFD4", "#AFEEEE"]
    },
    {
        name: "月光",
        category: "cool",
        colors: ["#F0F8FF", "#E6F3FF", "#D4E7FF", "#C2DBFF", "#B0CFFF"]
    },
    {
        name: "深海",
        category: "cool",
        colors: ["#001F3F", "#003D5C", "#005A7A", "#007899", "#0096B7"]
    },
    {
        name: "紫罗兰",
        category: "cool",
        colors: ["#4B0082", "#6A0DAD", "#7B68EE", "#9370DB", "#BA55D3"]
    },
    {
        name: "寒冰",
        category: "cool",
        colors: ["#E0FFFF", "#AFEEEE", "#B0E0E6", "#ADD8E6", "#87CEEB"]
    },

    // ===== 医疗类 =====
    {
        name: "医疗蓝",
        category: "medical",
        colors: ["#0077B6", "#0096C7", "#00B4D8", "#48CAE4", "#90E0EF"]
    },
    {
        name: "护理绿",
        category: "medical",
        colors: ["#52B788", "#74C69D", "#95D5B2", "#B7E4C7", "#D8F3DC"]
    },
    {
        name: "纯净白",
        category: "medical",
        colors: ["#FFFFFF", "#F8F9FA", "#E9ECEF", "#DEE2E6", "#CED4DA"]
    },
    {
        name: "健康活力",
        category: "medical",
        colors: ["#10B981", "#34D399", "#6EE7B7", "#A7F3D0", "#D1FAE5"]
    },
    {
        name: "诊所",
        category: "medical",
        colors: ["#3B82F6", "#60A5FA", "#93C5FD", "#BFDBFE", "#DBEAFE"]
    },
    {
        name: "药房",
        category: "medical",
        colors: ["#06B6D4", "#22D3EE", "#67E8F9", "#A5F3FC", "#CFFAFE"]
    },

    // ===== 金融类 =====
    {
        name: "商务蓝",
        category: "finance",
        colors: ["#1E40AF", "#3B82F6", "#60A5FA", "#93C5FD", "#DBEAFE"]
    },
    {
        name: "财富金",
        category: "finance",
        colors: ["#B8860B", "#DAA520", "#FFD700", "#FFDF00", "#FFEC8B"]
    },
    {
        name: "信托灰",
        category: "finance",
        colors: ["#4B5563", "#6B7280", "#9CA3AF", "#D1D5DB", "#E5E7EB"]
    },
    {
        name: "稳健绿",
        category: "finance",
        colors: ["#065F46", "#047857", "#059669", "#10B981", "#34D399"]
    },
    {
        name: "专业黑",
        category: "finance",
        colors: ["#000000", "#1F2937", "#374151", "#4B5563", "#6B7280"]
    },
    {
        name: "投资",
        category: "finance",
        colors: ["#1D4ED8", "#2563EB", "#3B82F6", "#60A5FA", "#93C5FD"]
    },
    {
        name: "银行",
        category: "finance",
        colors: ["#0F766E", "#14B8A6", "#2DD4BF", "#5EEAD4", "#99F6E4"]
    },
    {
        name: "证券",
        category: "finance",
        colors: ["#BE123C", "#E11D48", "#F43F5E", "#FB7185", "#FDA4AF"]
    },

    // ===== 其他创意配色 =====
    {
        name: "马卡龙",
        category: "warm",
        colors: ["#FFB3BA", "#FFDFBA", "#FFFFBA", "#BAFFC9", "#BAE1FF"]
    },
    {
        name: "复古",
        category: "warm",
        colors: ["#8B4513", "#CD853F", "#DEB887", "#D2691E", "#BC8F8F"]
    },
    {
        name: "高对比",
        category: "tech",
        colors: ["#000000", "#FFFFFF", "#FF0000", "#00FF00", "#0000FF"]
    },
    {
        name: "莫兰迪",
        category: "cool",
        colors: ["#9B9B9B", "#B5B5B5", "#C8C8C8", "#D9D9D9", "#EBEBEB"]
    },
    {
        name: "彩虹",
        category: "warm",
        colors: ["#FF0000", "#FF7F00", "#FFFF00", "#00FF00", "#0000FF", "#4B0082", "#9400D3"]
    },
    {
        name: "极简",
        category: "cool",
        colors: ["#FFFFFF", "#F5F5F5", "#E0E0E0", "#BDBDBD", "#9E9E9E"]
    },
    {
        name: "活力",
        category: "warm",
        colors: ["#FF1744", "#FF4081", "#E040FB", "#7C4DFF", "#536DFE"]
    },
    {
        name: "大地",
        category: "nature",
        colors: ["#8D6E63", "#A1887F", "#BCAAA4", "#D7CCC8", "#EFEBE9"]
    }
];

// 主题管理类
class ThemeManager {
    constructor() {
        this.themes = THEME_PALETTES;
        this.currentCategory = 'all';
    }

    // 获取所有主题
    getAllThemes() {
        return this.themes;
    }

    // 按类别筛选
    getThemesByCategory(category) {
        if (category === 'all') {
            return this.themes;
        }
        return this.themes.filter(theme => theme.category === category);
    }

    // 搜索主题
    searchThemes(keyword) {
        return this.themes.filter(theme =>
            theme.name.toLowerCase().includes(keyword.toLowerCase())
        );
    }

    // 获取随机主题
    getRandomTheme() {
        return this.themes[Math.floor(Math.random() * this.themes.length)];
    }

    // 获取类别列表
    getCategories() {
        const categories = new Set(this.themes.map(t => t.category));
        return Array.from(categories);
    }
}

// 导出
window.THEME_PALETTES = THEME_PALETTES;
window.ThemeManager = ThemeManager;
