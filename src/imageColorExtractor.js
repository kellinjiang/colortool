// 图片颜色提取工具
class ImageColorExtractor {
    constructor() {
        this.canvas = null;
        this.ctx = null;
        this.imageData = null;
    }

    // 加载图片到 Canvas
    loadImage(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                const img = new Image();
                img.onload = () => {
                    resolve(img);
                };
                img.onerror = reject;
                img.src = e.target.result;
            };

            reader.onerror = reject;
            reader.readAsDataURL(file);
        });
    }

    // 从图片中提取主色调
    extractDominantColors(img, count = 8) {
        // 创建临时 canvas
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        // 缩小图片以提高性能
        const maxSize = 400;
        let width = img.width;
        let height = img.height;

        if (width > height) {
            if (width > maxSize) {
                height = (height * maxSize) / width;
                width = maxSize;
            }
        } else {
            if (height > maxSize) {
                width = (width * maxSize) / height;
                height = maxSize;
            }
        }

        canvas.width = width;
        canvas.height = height;
        ctx.drawImage(img, 0, 0, width, height);

        // 获取像素数据
        const imageData = ctx.getImageData(0, 0, width, height);
        const pixels = imageData.data;

        // 收集所有颜色
        const colors = [];
        for (let i = 0; i < pixels.length; i += 4) {
            const r = pixels[i];
            const g = pixels[i + 1];
            const b = pixels[i + 2];
            const a = pixels[i + 3];

            // 跳过透明和接近白色/黑色的像素
            if (a < 128) continue;
            if (r > 250 && g > 250 && b > 250) continue;
            if (r < 5 && g < 5 && b < 5) continue;

            colors.push({ r, g, b, count: 1 });
        }

        // 使用简化的颜色量化（按RGB分桶）
        const quantized = this.quantizeColors(colors, count);

        // 转换为十六进制
        return quantized.map(color => ColorUtils.rgbToHex(color.r, color.g, color.b));
    }

    // 颜色量化（简化版 K-means）
    quantizeColors(colors, targetCount) {
        if (colors.length === 0) return [];

        // 按相似度合并颜色
        const bucketSize = 30; // 颜色相似度阈值
        const buckets = [];

        colors.forEach(color => {
            let foundBucket = false;

            for (let bucket of buckets) {
                const dr = Math.abs(bucket.r - color.r);
                const dg = Math.abs(bucket.g - color.g);
                const db = Math.abs(bucket.b - color.b);

                if (dr < bucketSize && dg < bucketSize && db < bucketSize) {
                    bucket.r = Math.round((bucket.r * bucket.count + color.r) / (bucket.count + 1));
                    bucket.g = Math.round((bucket.g * bucket.count + color.g) / (bucket.count + 1));
                    bucket.b = Math.round((bucket.b * bucket.count + color.b) / (bucket.count + 1));
                    bucket.count += 1;
                    foundBucket = true;
                    break;
                }
            }

            if (!foundBucket) {
                buckets.push({ ...color });
            }
        });

        // 按出现次数排序
        buckets.sort((a, b) => b.count - a.count);

        // 返回前 N 个
        return buckets.slice(0, targetCount);
    }

    // 从坐标获取颜色
    getColorAtPosition(x, y) {
        if (!this.imageData) return null;

        const index = (y * this.canvas.width + x) * 4;
        const r = this.imageData.data[index];
        const g = this.imageData.data[index + 1];
        const b = this.imageData.data[index + 2];

        return ColorUtils.rgbToHex(r, g, b);
    }

    // 设置 canvas 上下文（用于点击取色）
    setCanvas(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
    }

    // 绘制图片到 canvas
    drawImageToCanvas(img, canvas) {
        const ctx = canvas.getContext('2d');

        // 计算缩放比例以适应容器
        const maxWidth = 600;
        const maxHeight = 400;

        let width = img.width;
        let height = img.height;

        const ratio = Math.min(maxWidth / width, maxHeight / height, 1);
        width = width * ratio;
        height = height * ratio;

        canvas.width = width;
        canvas.height = height;

        ctx.drawImage(img, 0, 0, width, height);

        // 保存图片数据供取色使用
        this.canvas = canvas;
        this.ctx = ctx;
        this.imageData = ctx.getImageData(0, 0, width, height);
    }

    // 批量分析多个区域的平均颜色
    analyzeRegions(regions = 9) {
        if (!this.canvas) return [];

        const colors = [];
        const gridSize = Math.sqrt(regions);
        const cellWidth = Math.floor(this.canvas.width / gridSize);
        const cellHeight = Math.floor(this.canvas.height / gridSize);

        for (let row = 0; row < gridSize; row++) {
            for (let col = 0; col < gridSize; col++) {
                const x = col * cellWidth + cellWidth / 2;
                const y = row * cellHeight + cellHeight / 2;
                const color = this.getColorAtPosition(Math.floor(x), Math.floor(y));
                if (color) {
                    colors.push(color);
                }
            }
        }

        return [...new Set(colors)]; // 去重
    }
}

// 导出
window.ImageColorExtractor = ImageColorExtractor;
