// 色轮选择器组件
class ColorWheel {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.radius = this.canvas.width / 2;
        this.centerX = this.radius;
        this.centerY = this.radius;
        this.selectedHue = 0;
        this.selectedSaturation = 100;
        this.selectedLightness = 50;
        this.onColorChange = null;

        this.init();
    }

    init() {
        this.draw();
        this.setupEventListeners();
    }

    // 绘制色轮
    draw() {
        const ctx = this.ctx;
        const centerX = this.centerX;
        const centerY = this.centerY;
        const radius = this.radius - 10;

        // 清除画布
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 绘制色轮
        for (let angle = 0; angle < 360; angle++) {
            const startAngle = (angle - 1) * Math.PI / 180;
            const endAngle = angle * Math.PI / 180;

            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();

            const gradient = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, radius);
            gradient.addColorStop(0, 'white');
            gradient.addColorStop(0.7, `hsl(${angle}, 100%, 50%)`);
            gradient.addColorStop(1, `hsl(${angle}, 100%, 30%)`);

            ctx.fillStyle = gradient;
            ctx.fill();
        }

        // 绘制中心白色区域
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius * 0.2, 0, 2 * Math.PI);
        ctx.fillStyle = 'white';
        ctx.fill();

        // 绘制选中标记
        this.drawSelector();
    }

    // 绘制选择标记
    drawSelector() {
        const angle = this.selectedHue * Math.PI / 180;
        const distance = (this.radius - 10) * 0.7;
        const x = this.centerX + Math.cos(angle) * distance;
        const y = this.centerY + Math.sin(angle) * distance;

        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, 2 * Math.PI);
        this.ctx.strokeStyle = 'white';
        this.ctx.lineWidth = 3;
        this.ctx.stroke();

        this.ctx.beginPath();
        this.ctx.arc(x, y, 6, 0, 2 * Math.PI);
        this.ctx.strokeStyle = '#000';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    // 设置事件监听
    setupEventListeners() {
        this.canvas.addEventListener('click', (e) => {
            this.handleClick(e);
        });

        this.canvas.addEventListener('mousemove', (e) => {
            if (e.buttons === 1) { // 鼠标左键按下时拖动
                this.handleClick(e);
            }
        });
    }

    // 处理点击/拖动
    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // 计算相对于中心的角度和距离
        const dx = x - this.centerX;
        const dy = y - this.centerY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = this.radius - 10;

        // 只在色轮范围内响应
        if (distance < maxDistance && distance > maxDistance * 0.2) {
            let angle = Math.atan2(dy, dx) * 180 / Math.PI;
            if (angle < 0) angle += 360;

            this.selectedHue = Math.round(angle);

            // 根据距离计算饱和度和亮度
            const normalizedDistance = distance / maxDistance;
            this.selectedSaturation = Math.round(normalizedDistance * 100);

            this.draw();

            // 触发颜色变化回调
            if (this.onColorChange) {
                const rgb = ColorUtils.hslToRgb(
                    this.selectedHue,
                    this.selectedSaturation,
                    this.selectedLightness
                );
                const hex = ColorUtils.rgbToHex(rgb.r, rgb.g, rgb.b);
                this.onColorChange(hex);
            }
        }
    }

    // 设置当前颜色
    setColor(hex) {
        const rgb = ColorUtils.hexToRgb(hex);
        const hsl = ColorUtils.rgbToHsl(rgb.r, rgb.g, rgb.b);

        this.selectedHue = hsl.h;
        this.selectedSaturation = hsl.s;
        this.selectedLightness = hsl.l;

        this.draw();
    }

    // 获取当前颜色
    getColor() {
        const rgb = ColorUtils.hslToRgb(
            this.selectedHue,
            this.selectedSaturation,
            this.selectedLightness
        );
        return ColorUtils.rgbToHex(rgb.r, rgb.g, rgb.b);
    }
}

// 导出
window.ColorWheel = ColorWheel;
