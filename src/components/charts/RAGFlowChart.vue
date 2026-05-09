<template>
    <div class="rag-chart-wrapper">
        <h3 class="rag-chart-title">RAG 架构流程图</h3>
        <canvas
            ref="canvasRef"
            :width="canvasWidth"
            :height="canvasHeight"
            class="rag-canvas"
        />
    </div>
</template>

<script setup>
/**
 * RAG 架构流程图 - Canvas 绘制
 * 119安扬
 * 适合科研、论文展示
 */
import { ref, onMounted } from 'vue'

const canvasRef = ref(null)
const canvasWidth = 1200
const canvasHeight = 950

// 模块配置（1200x950 画布）
const modules = [
    { id: 'user', label: '用户提问', x: 238, y: 69, w: 250, h: 70, color: '#1a5276', desc: 'User Query' },
    { id: 'tokenize', label: '文本分词 / 向量化', x: 238, y: 213, w: 250, h: 70, color: '#2874a6', desc: 'Tokenization & Embedding' },
    { id: 'retrieval', label: '向量库检索', x: 238, y: 357, w: 250, h: 70, color: '#1abc9c', desc: 'Vector DB Retrieval' },
    { id: 'context', label: '上下文拼接', x: 238, y: 501, w: 250, h: 70, color: '#e67e22', desc: 'Context Concatenation' },
    { id: 'llm', label: 'LLM 大模型生成', x: 238, y: 645, w: 250, h: 70, color: '#8e44ad', desc: 'LLM Generation' },
    { id: 'post', label: '答案后处理', x: 238, y: 789, w: 250, h: 70, color: '#27ae60', desc: 'Answer Post-processing' },
]

const historyModule = { id: 'history', label: '历史对话管理', x: 700, y: 400, w: 250, h: 125, color: '#7f8c8d', desc: 'Dialogue History' }

onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    draw(ctx)
})

function draw(ctx) {
    // 白色背景
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // 绘制标题
    ctx.font = 'bold 28px "Microsoft YaHei", "SimHei", sans-serif'
    ctx.fillStyle = '#2c3e50'
    ctx.textAlign = 'center'
    ctx.fillText('基于 RAG 架构的 AI 问答系统流程', canvasWidth / 2, 38)

    // 绘制主流程模块
    modules.forEach((m, i) => {
        drawModule(ctx, m)
        // 绘制模块间箭头
        if (i < modules.length - 1) {
            drawArrow(ctx, m.x + m.w / 2, m.y + m.h, modules[i + 1].x + modules[i + 1].w / 2, modules[i + 1].y, '#34495e')
        }
    })

    // 绘制历史对话管理模块
    drawModule(ctx, historyModule, true)

    // 绘制虚线关联（历史对话管理 ↔ 各模块）
    drawDashedArrow(ctx, historyModule.x, historyModule.y + historyModule.h / 2, modules[0].x + modules[0].w, modules[0].y + modules[0].h / 2, '#95a5a6')
    drawDashedArrow(ctx, historyModule.x, historyModule.y + historyModule.h / 2, modules[3].x + modules[3].w, modules[3].y + modules[3].h / 2, '#95a5a6')
    drawDashedArrow(ctx, historyModule.x, historyModule.y + historyModule.h / 2, modules[4].x + modules[4].w, modules[4].y + modules[4].h / 2, '#95a5a6')

    // 标注说明文字
    ctx.font = '13px "Microsoft YaHei", sans-serif'
    ctx.fillStyle = '#95a5a6'
    ctx.textAlign = 'left'
    ctx.fillText('实线箭头：数据流向', 20, canvasHeight - 30)
    ctx.fillText('虚线箭头：历史对话信息交互', 20, canvasHeight - 12)
}

function drawModule(ctx, m, isDashed = false) {
    const r = 13 // 圆角半径
    const x = m.x
    const y = m.y
    const w = m.w
    const h = m.h

    // 阴影
    ctx.save()
    ctx.shadowColor = 'rgba(0,0,0,0.12)'
    ctx.shadowBlur = 14
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 5

    // 填充圆角矩形
    roundRect(ctx, x, y, w, h, r)
    ctx.fillStyle = m.color
    ctx.fill()
    ctx.restore()

    // 边框（虚线/实线）
    ctx.save()
    roundRect(ctx, x, y, w, h, r)
    ctx.strokeStyle = isDashed ? '#bdc3c7' : m.color
    ctx.lineWidth = 2.5
    if (isDashed) {
        ctx.setLineDash([7, 5])
    }
    ctx.stroke()
    ctx.restore()

    // 主标题文字
    ctx.font = 'bold 19px "Microsoft YaHei", "SimHei", sans-serif'
    ctx.fillStyle = '#ffffff'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(m.label, x + w / 2, y + h / 2 - 8)

    // 英文描述
    ctx.font = '13px "Arial", sans-serif'
    ctx.fillStyle = 'rgba(255,255,255,0.75)'
    ctx.fillText(m.desc, x + w / 2, y + h / 2 + 14)
}

function drawArrow(ctx, x1, y1, x2, y2, color) {
    const headLen = 13
    const angle = Math.atan2(y2 - y1, x2 - x1)

    ctx.save()
    ctx.strokeStyle = color
    ctx.lineWidth = 3.2
    ctx.lineCap = 'round'

    // 线段
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2 - headLen - 2)
    ctx.stroke()

    // 箭头
    ctx.beginPath()
    ctx.moveTo(x2, y2)
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6))
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6))
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()

    ctx.restore()
}

function drawDashedArrow(ctx, x1, y1, x2, y2, color) {
    const headLen = 10
    const angle = Math.atan2(y2 - y1, x2 - x1)

    ctx.save()
    ctx.strokeStyle = color
    ctx.lineWidth = 2.2
    ctx.setLineDash([8, 6])
    ctx.lineCap = 'round'

    // 线段
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2 - headLen - 2, y2 - headLen - 2)
    ctx.stroke()

    // 箭头
    ctx.setLineDash([])
    ctx.beginPath()
    ctx.moveTo(x2, y2)
    ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6))
    ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6))
    ctx.closePath()
    ctx.fillStyle = color
    ctx.fill()

    ctx.restore()
}

function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.lineTo(x + w - r, y)
    ctx.quadraticCurveTo(x + w, y, x + w, y + r)
    ctx.lineTo(x + w, y + h - r)
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h)
    ctx.lineTo(x + r, y + h)
    ctx.quadraticCurveTo(x, y + h, x, y + h - r)
    ctx.lineTo(x, y + r)
    ctx.quadraticCurveTo(x, y, x + r, y)
    ctx.closePath()
}
</script>

<style scoped>
.rag-chart-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.rag-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
}

.rag-canvas {
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    max-width: 100%;
    height: auto;
}
</style>
