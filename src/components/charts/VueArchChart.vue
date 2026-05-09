<template>
    <div class="arch-chart-wrapper">
        <h3 class="arch-chart-title">Vue3 前端项目技术架构图</h3>
        <canvas
            ref="canvasRef"
            :width="canvasWidth"
            :height="canvasHeight"
            class="arch-canvas"
        />
    </div>
</template>

<script setup>
/**
 * Vue3 前端项目技术架构图 - Canvas 绘制
 * 119安扬
 * 展示分层架构与依赖关系
 */
import { ref, onMounted } from 'vue'

const canvasRef = ref(null)
const canvasWidth = 1200
const canvasHeight = 800

// 四层架构（适配1200x800画布）
const layers = [
    {
        title: '展示层 (Presentation)',
        y: 75,
        h: 135,
        color: '#3498db',
        items: ['Vue3 组件', 'Vue Router', 'Element Plus UI']
    },
    {
        title: '状态管理层 (State)',
        y: 250,
        h: 110,
        color: '#9b59b6',
        items: ['Pinia Store', '持久化插件']
    },
    {
        title: '业务逻辑层 (Business)',
        y: 410,
        h: 135,
        color: '#e67e22',
        items: ['Axios 请求', 'API 封装', '数据处理']
    },
    {
        title: '数据层 (Data)',
        y: 595,
        h: 135,
        color: '#27ae60',
        items: ['Json-server', 'LocalStorage', '第三方 API']
    }
]

// 右侧工具链（适配1200宽度）
const tools = [
    { label: 'Vite', x: 1000, y: 107, color: '#646cff' },
    { label: 'TypeScript', x: 1000, y: 170, color: '#3178c6' },
    { label: 'ESLint', x: 1000, y: 268, color: '#4b32c3' },
    { label: 'Git', x: 1000, y: 430, color: '#f05032' },
    { label: 'npm', x: 1000, y: 500, color: '#cb3837' }
]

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
    ctx.fillText('Vue3 前端项目分层技术架构', canvasWidth / 2, 40)

    // 绘制各层
    layers.forEach((layer, i) => {
        drawLayer(ctx, layer, i)
        if (i < layers.length - 1) {
            drawDownArrow(ctx, 380, layer.y + layer.h + 4, layers[i + 1].y - 4)
        }
    })

    // 绘制工具链标题
    ctx.font = 'bold 16px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#7f8c8d'
    ctx.textAlign = 'center'
    ctx.fillText('构建 & 工具链', 1040, 68)

    // 绘制工具
    tools.forEach(t => drawToolBox(ctx, t))

    // 工具链边框
    ctx.strokeStyle = '#bdc3c7'
    ctx.lineWidth = 1.5
    ctx.setLineDash([4, 3])
    roundRect(ctx, 950, 75, 180, 480, 8)
    ctx.stroke()
    ctx.setLineDash([])

    // 连接线：工具链到各层
    ctx.strokeStyle = '#bdc3c7'
    ctx.lineWidth = 1
    ctx.setLineDash([3, 3])
    tools.forEach(t => {
        ctx.beginPath()
        ctx.moveTo(t.x - 40, t.y)
        ctx.lineTo(700, t.y)
        ctx.stroke()
    })
    ctx.setLineDash([])

    // 底部说明
    ctx.font = '13px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#95a5a6'
    ctx.textAlign = 'left'
    ctx.fillText('图注：纵向为数据流向，横向虚线为工具链对各层的支持', 40, canvasHeight - 18)
}

function drawLayer(ctx, layer, index) {
    const x = 90
    const y = layer.y
    const w = 820
    const h = layer.h
    const r = 12

    // 层背景
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.08)'
    ctx.shadowBlur = 10
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 4
    roundRect(ctx, x, y, w, h, r)
    ctx.fillStyle = '#ffffff'
    ctx.fill()
    ctx.restore()

    // 层左边彩色条
    ctx.fillStyle = layer.color
    roundRect(ctx, x, y, 7, h, [r, 0, 0, r])
    ctx.fill()

    // 层标题
    ctx.font = 'bold 17px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = layer.color
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillText(layer.title, x + 24, y + 26)

    // 层内模块
    const itemW = 175
    const itemH = 44
    const gap = 20
    const startX = x + 24
    const itemsY = y + 60

    layer.items.forEach((item, i) => {
        const ix = startX + i * (itemW + gap)
        roundRect(ctx, ix, itemsY, itemW, itemH, 7)
        ctx.fillStyle = hexToRgba(layer.color, 0.1)
        ctx.fill()
        ctx.strokeStyle = layer.color
        ctx.lineWidth = 1.5
        ctx.stroke()

        ctx.font = '14px "Microsoft YaHei", sans-serif'
        ctx.fillStyle = layer.color
        ctx.textAlign = 'center'
        ctx.fillText(item, ix + itemW / 2, itemsY + itemH / 2 + 1)
    })

    // 层编号
    ctx.font = 'bold 22px "Arial", sans-serif'
    ctx.fillStyle = layer.color
    ctx.textAlign = 'center'
    ctx.globalAlpha = 0.12
    ctx.fillText(String(index + 1), x + w - 32, y + h / 2 + 5)
    ctx.globalAlpha = 1
}

function drawDownArrow(ctx, x, y1, y2) {
    const headLen = 8
    ctx.save()
    ctx.strokeStyle = '#7f8c8d'
    ctx.lineWidth = 2
    ctx.setLineDash([5, 3])

    ctx.beginPath()
    ctx.moveTo(x, y1)
    ctx.lineTo(x, y2 - headLen)
    ctx.stroke()

    ctx.setLineDash([])
    ctx.beginPath()
    ctx.moveTo(x, y2)
    ctx.lineTo(x - headLen * 0.7, y2 - headLen)
    ctx.lineTo(x + headLen * 0.7, y2 - headLen)
    ctx.closePath()
    ctx.fillStyle = '#7f8c8d'
    ctx.fill()

    ctx.restore()
}

function drawToolBox(ctx, t) {
    const w = 100
    const h = 34
    const r = 6

    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.1)'
    ctx.shadowBlur = 6
    roundRect(ctx, t.x - w / 2, t.y - h / 2, w, h, r)
    ctx.fillStyle = t.color
    ctx.fill()
    ctx.restore()

    ctx.font = 'bold 13px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(t.label, t.x, t.y + 1)
}

function roundRect(ctx, x, y, w, h, r) {
    const radius = Array.isArray(r) ? r : [r, r, r, r]
    ctx.beginPath()
    ctx.moveTo(x + radius[0], y)
    ctx.lineTo(x + w - radius[1], y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius[1])
    ctx.lineTo(x + w, y + h - radius[2])
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius[2], y + h)
    ctx.lineTo(x + radius[3], y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius[3])
    ctx.lineTo(x, y + radius[0])
    ctx.quadraticCurveTo(x, y, x + radius[0], y)
    ctx.closePath()
}

function hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16)
    const g = parseInt(hex.slice(3, 5), 16)
    const b = parseInt(hex.slice(5, 7), 16)
    return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
</script>

<style scoped>
.arch-chart-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.arch-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
}

.arch-canvas {
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    max-width: 100%;
    height: auto;
}
</style>
