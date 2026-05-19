// Lightweight Chart Library - 原生Canvas实现，无依赖
export class SimpleChart {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            console.warn(`Canvas element #${canvasId} not found`);
            return;
        }
        this.ctx = this.canvas.getContext('2d');
        this.padding = 40;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;

        // Handle High DPI displays
        const dpr = window.devicePixelRatio || 1;
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width * dpr;
        this.canvas.height = rect.height * dpr;
        this.ctx.scale(dpr, dpr);
        this.width = rect.width;
        this.height = rect.height;
    }

    drawBarChart(data, options = {}) {
        if (!this.canvas) return;

        const { ctx, width, height, padding } = this;
        const chartHeight = height - padding * 2 - 30;
        const chartWidth = width - padding * 2;
        const maxVal = Math.max(...data.map(d => d.value)) * 1.2 || 100;
        const barWidth = (chartWidth / data.length) * 0.65;
        const spacing = chartWidth / data.length;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw grid lines with gradient background
        const gradient = ctx.createLinearGradient(padding, padding, padding, height - padding - 30);
        gradient.addColorStop(0, 'rgba(74, 144, 226, 0.02)');
        gradient.addColorStop(1, 'rgba(74, 144, 226, 0.05)');
        ctx.fillStyle = gradient;
        ctx.fillRect(padding, padding, chartWidth, chartHeight);

        // Draw grid lines
        const gridLines = 5;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding + (chartHeight / gridLines) * i;
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.strokeStyle = i === gridLines ? '#D1D9E0' : '#E8EDF2';
            ctx.lineWidth = i === gridLines ? 2 : 1;
            ctx.setLineDash(i === gridLines ? [] : [4, 4]);
            ctx.stroke();
            ctx.setLineDash([]);

            // Y-axis labels
            if (i < gridLines) {
                const value = Math.round((maxVal / gridLines) * (gridLines - i));
                ctx.fillStyle = '#7F8C8D';
                ctx.font = 'bold 12px sans-serif';
                ctx.textAlign = 'right';
                ctx.fillText(value.toString(), padding - 12, y + 5);
            }
        }

        // Draw axes
        ctx.beginPath();
        ctx.moveTo(padding, padding);
        ctx.lineTo(padding, height - padding - 30);
        ctx.lineTo(width - padding, height - padding - 30);
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw bars
        data.forEach((d, i) => {
            const barHeight = (d.value / maxVal) * chartHeight;
            const x = padding + (i * spacing) + (spacing - barWidth) / 2;
            const y = height - padding - 30 - barHeight;

            // Bar with gradient and rounded top corners
            const color = options.colors && options.colors[i] ? options.colors[i] : (options.color || '#4A90E2');
            const gradient = ctx.createLinearGradient(x, y, x, height - padding - 30);
            gradient.addColorStop(0, color);
            gradient.addColorStop(1, this.lightenColor(color, 0.2));

            // Draw rounded rectangle with better styling
            const radius = 8;

            // Draw shadow first
            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
            ctx.shadowBlur = 12;
            ctx.shadowOffsetX = 0;
            ctx.shadowOffsetY = 6;

            ctx.beginPath();
            ctx.moveTo(x + radius, y);
            ctx.lineTo(x + barWidth - radius, y);
            ctx.quadraticCurveTo(x + barWidth, y, x + barWidth, y + radius);
            ctx.lineTo(x + barWidth, height - padding - 30);
            ctx.lineTo(x, height - padding - 30);
            ctx.lineTo(x, y + radius);
            ctx.quadraticCurveTo(x, y, x + radius, y);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();
            ctx.restore();

            // Add highlight on top
            const highlightGradient = ctx.createLinearGradient(x, y, x, y + barHeight * 0.3);
            highlightGradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
            highlightGradient.addColorStop(1, 'transparent');
            ctx.fillStyle = highlightGradient;
            ctx.fill();

            // Value label on top with background
            const labelText = d.value.toString();
            const metrics = ctx.measureText(labelText);
            const labelWidth = metrics.width + 16;
            const labelHeight = 22;
            const labelX = x + barWidth / 2;
            const labelY = y - 18;

            // Background for label (rounded rectangle)
            ctx.fillStyle = 'rgba(255, 255, 255, 0.98)';
            ctx.beginPath();
            const labelRadius = 11;
            ctx.moveTo(labelX - labelWidth / 2 + labelRadius, labelY - labelHeight / 2);
            ctx.lineTo(labelX + labelWidth / 2 - labelRadius, labelY - labelHeight / 2);
            ctx.quadraticCurveTo(labelX + labelWidth / 2, labelY - labelHeight / 2, labelX + labelWidth / 2, labelY - labelHeight / 2 + labelRadius);
            ctx.lineTo(labelX + labelWidth / 2, labelY + labelHeight / 2 - labelRadius);
            ctx.quadraticCurveTo(labelX + labelWidth / 2, labelY + labelHeight / 2, labelX + labelWidth / 2 - labelRadius, labelY + labelHeight / 2);
            ctx.lineTo(labelX - labelWidth / 2 + labelRadius, labelY + labelHeight / 2);
            ctx.quadraticCurveTo(labelX - labelWidth / 2, labelY + labelHeight / 2, labelX - labelWidth / 2, labelY + labelHeight / 2 - labelRadius);
            ctx.lineTo(labelX - labelWidth / 2, labelY - labelHeight / 2 + labelRadius);
            ctx.quadraticCurveTo(labelX - labelWidth / 2, labelY - labelHeight / 2, labelX - labelWidth / 2 + labelRadius, labelY - labelHeight / 2);
            ctx.closePath();
            ctx.fill();

            // Border
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.stroke();

            // Label text
            ctx.fillStyle = color;
            ctx.font = 'bold 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(labelText, labelX, labelY);

            // Category label below with better styling
            ctx.fillStyle = '#2C3E50';
            ctx.font = '600 13px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(d.label, x + barWidth / 2, height - padding - 8);
        });
    }

    drawPieChart(data) {
        if (!this.canvas) return;

        const { ctx, width, height } = this;
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) / 3.5;
        const innerRadius = radius * 0.6;

        let startAngle = -Math.PI / 2; // Start from top
        const total = data.reduce((acc, curr) => acc + curr.value, 0);

        if (total === 0) return;

        // Draw pie slices with shadow
        data.forEach((d, index) => {
            const sliceAngle = (d.value / total) * 2 * Math.PI;
            const endAngle = startAngle + sliceAngle;
            const midAngle = startAngle + sliceAngle / 2;

            // Create gradient for each slice
            const gradient = ctx.createRadialGradient(centerX, centerY, innerRadius, centerX, centerY, radius);
            const color = d.color || '#4A90E2';
            gradient.addColorStop(0, this.lightenColor(color, 0.3));
            gradient.addColorStop(1, color);

            // Draw slice
            ctx.beginPath();
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.arc(centerX, centerY, innerRadius, endAngle, startAngle, true);
            ctx.closePath();
            ctx.fillStyle = gradient;
            ctx.fill();

            // Add border for separation
            ctx.strokeStyle = '#FFFFFF';
            ctx.lineWidth = 3;
            ctx.stroke();

            // Add shadow
            ctx.shadowColor = 'rgba(0, 0, 0, 0.15)';
            ctx.shadowBlur = 10;
            ctx.shadowOffsetX = 2;
            ctx.shadowOffsetY = 2;
            ctx.fill();
            ctx.shadowBlur = 0;

            // Draw percentage label with background
            const labelRadius = (radius + innerRadius) / 2;
            const labelX = centerX + Math.cos(midAngle) * labelRadius;
            const labelY = centerY + Math.sin(midAngle) * labelRadius;
            const percentage = ((d.value / total) * 100).toFixed(0);
            const labelText = percentage + '%';

            // Background circle for label
            ctx.beginPath();
            ctx.arc(labelX, labelY, 18, 0, 2 * Math.PI);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
            ctx.fill();
            ctx.strokeStyle = color;
            ctx.lineWidth = 2;
            ctx.stroke();

            // Label text
            ctx.fillStyle = color;
            ctx.font = 'bold 12px sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(labelText, labelX, labelY);

            startAngle += sliceAngle;
        });

        // Draw center circle with shadow
        ctx.beginPath();
        ctx.arc(centerX, centerY, innerRadius, 0, 2 * Math.PI);
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
        ctx.shadowBlur = 8;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 2;
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    lightenColor(color, percent) {
        const num = parseInt(color.replace("#", ""), 16);
        const amt = Math.round(2.55 * percent * 100);
        const R = Math.min(255, (num >> 16) + amt);
        const G = Math.min(255, ((num >> 8) & 0x00FF) + amt);
        const B = Math.min(255, (num & 0x0000FF) + amt);
        return "#" + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
    }
}
