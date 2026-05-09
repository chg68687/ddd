<template>
    <div class="ml-chart-wrapper">
        <h3 class="ml-chart-title">机器学习模型训练生命周期</h3>
        <canvas
            ref="canvasRef"
            :width="canvasWidth"
            :height="canvasHeight"
            class="ml-canvas"
        />
    </div>
</template>

<script setup>
/**
 * 机器学习模型训练生命周期图 - Canvas 绘制
 * 119安扬
 * 适合科研论文展示
 */
import { ref, onMounted } from 'vue'

const canvasRef = ref(null)
const canvasWidth = 1200
const canvasHeight = 680

// 主流程节点（环形布局）
const nodes = [
    { id: 'data', label: '数据采集', sub: 'Data Collection', x: 200, y: 150, color: '#3498db', r: 66 },
    { id: 'preprocess', label: '数据预处理', sub: 'Preprocessing', x: 480, y: 95, color: '#1abc9c', r: 66 },
    { id: 'feature', label: '特征工程', sub: 'Feature Eng.', x: 730, y: 145, color: '#9b59b6', r: 66 },
    { id: 'split', label: '数据划分', sub: 'Train/Test Split', x: 910, y: 310, color: '#f39c12', r: 66 },
    { id: 'train', label: '模型训练', sub: 'Model Training', x: 780, y: 490, color: '#e74c3c', r: 72 },
    { id: 'eval', label: '模型评估', sub: 'Evaluation', x: 500, y: 545, color: '#e67e22', r: 66 },
    { id: 'deploy', label: '模型部署', sub: 'Deployment', x: 245, y: 455, color: '#27ae60', r: 66 },
    { id: 'monitor', label: '监控迭代', sub: 'Monitoring', x: 150, y: 305, color: '#7f8c8d', r: 62 }
]

// 中心反馈环文字
const centerText = { label: '反馈优化', sub: 'Feedback Loop', x: 500, y: 330 }

onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    draw(ctx)
})

function draw(ctx) {
    // 背景
    ctx.fillStyle = '#fafbfc'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // 标题
    ctx.font = 'bold 26px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#2c3e50'
    ctx.textAlign = 'center'
    ctx.fillText('机器学习模型训练全生命周期流程', canvasWidth / 2, 40)

    // 绘制中心反馈环
    drawCenterLoop(ctx)

    // 绘制节点间连线（主流程）
    for (let i = 0; i < nodes.length; i++) {
        const curr = nodes[i]
        const next = nodes[(i + 1) % nodes.length]
        drawCurvedArrow(ctx, curr.x, curr.y, next.x, next.y, curr.color)
    }

    // 绘制各节点
    nodes.forEach(n => drawNode(ctx, n))

    // 底部说明
    ctx.font = '12px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#95a5a6'
    ctx.textAlign = 'left'
    ctx.fillText('图注：环形箭头表示模型训练的迭代循环过程，中心区域为持续反馈优化机制', 30, canvasHeight - 12)
}

function drawCenterLoop(ctx) {
    const cx = centerText.x
    const cy = centerText.y
    const r = 65

    // 虚线圆环
    ctx.save()
    ctx.beginPath()
    ctx.arc(cx, cy, r, 0, Math.PI * 2)
    ctx.strokeStyle = '#bdc3c7'
    ctx.lineWidth = 2
    ctx.setLineDash([6, 4])
    ctx.stroke()
    ctx.restore()

    // 旋转箭头（顺时针）
    ctx.save()
    ctx.translate(cx, cy)
    ctx.rotate(Date.now() / 2000)
    ctx.beginPath()
    ctx.arc(0, 0, r + 10, -0.3, Math.PI * 2 - 0.3)
    ctx.strokeStyle = '#95a5a6'
    ctx.lineWidth = 1.5
    ctx.setLineDash([4, 4])
    ctx.stroke()

    // 箭头头部
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.moveTo(r + 10, 0)
    ctx.lineTo(r + 4, -6)
    ctx.lineTo(r + 4, 6)
    ctx.closePath()
    ctx.fillStyle = '#95a5a6'
    ctx.fill()
    ctx.restore()

    // 中心文字
    ctx.font = 'bold 15px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#7f8c8d'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(centerText.label, cx, cy - 6)
    ctx.font = '11px "Arial", sans-serif'
    ctx.fillStyle = '#95a5a6'
    ctx.fillText(centerText.sub, cx, cy + 12)
}

function drawNode(ctx, n) {
    // 外发光
    ctx.save()
    ctx.shadowColor = n.color + '40'
    ctx.shadowBlur = 15
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 0

    ctx.beginPath()
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()

    // 外圈
    ctx.beginPath()
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
    ctx.strokeStyle = n.color
    ctx.lineWidth = 3
    ctx.stroke()

    // 内填充（半透明）
    ctx.beginPath()
    ctx.arc(n.x, n.y, n.r - 3, 0, Math.PI * 2)
    ctx.fillStyle = hexToRgba(n.color, 0.08)
    ctx.fill()

    // 主标题
    ctx.font = 'bold 14px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = n.color
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(n.label, n.x, n.y - 5)

    // 英文副标题
    ctx.font = '10px "Arial", sans-serif'
    ctx.fillStyle = hexToRgba(n.color, 0.7)
    ctx.fillText(n.sub, n.x, n.y + 12)
}

function drawCurvedArrow(ctx, x1, y1, x2, y2, color) {
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    // 控制点向外偏移，形成曲线
    const cx = mx + (y2 - y1) * 0.15
    const cy = my - (x2 - x1) * 0.15

    ctx.save()
    ctx.strokeStyle = color + '80'
    ctx.lineWidth = 2.5
    ctx.lineCap = 'round'

    // 贝塞尔曲线
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.quadraticCurveTo(cx, cy, x2, y2)
    ctx.stroke()

    // 箭头
    const angle = Math.atan2(y2 - cy, x2 - cx)
    const headLen = 10
    ctx.beginPath()
    ctx.moveTo(x2, y2)
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6))
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6))
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()

    ctx.restore()
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
</script>

<style scoped>
.ml-chart-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.ml-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
}

.ml-canvas {
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    max-width: 100%;
    height: auto;
}
</style>
