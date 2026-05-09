<template>
    <div class="pulse-wrapper">
        <h3 class="pulse-title">神经脉冲动画</h3>
        <canvas ref="canvasRef" class="pulse-canvas" />
    </div>
</template>

<script setup>
/**
 * 神经脉冲动画 - Canvas 实现
 * 119安扬
 * 神经网络节点随机发出脉冲光波，沿连接线传播
 */
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasRef = ref(null)
let animId = null
const nodes = []
const pulses = []
let mouse = { x: -1000, y: -1000, down: false, clickX: -1, clickY: -1 }
let shockwaves = []

// 网格节点参数
const COLS = 12
const ROWS = 8
const MOUSE_DETECT = 100

class Shockwave {
    constructor(x, y) {
        this.x = x
        this.y = y
        this.r = 0
        this.maxR = 200
        this.speed = 4
        this.alive = true
        this.alpha = 0.6
    }
    update() {
        this.r += this.speed
        this.alpha -= 0.008
        if (this.alpha <= 0 || this.r > this.maxR) this.alive = false
    }
    draw(ctx) {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(100, 200, 255, ${this.alpha})`
        ctx.lineWidth = 2
        ctx.stroke()
    }
}

class Pulse {
    constructor(x1, y1, x2, y2, color) {
        this.x1 = x1; this.y1 = y1
        this.x2 = x2; this.y2 = y2
        this.progress = 0
        this.speed = 0.015 + Math.random() * 0.01
        this.color = color
        this.alive = true
    }

    update() {
        this.progress += this.speed
        if (this.progress >= 1) this.alive = false
    }

    draw(ctx) {
        const x = this.x1 + (this.x2 - this.x1) * this.progress
        const y = this.y1 + (this.y2 - this.y1) * this.progress

        // 脉冲光点
        const grad = ctx.createRadialGradient(x, y, 0, x, y, 12)
        grad.addColorStop(0, this.color)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(x, y, 12, 0, Math.PI * 2)
        ctx.fill()

        // 核心亮点
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(x, y, 3, 0, Math.PI * 2)
        ctx.fill()
    }
}

onMounted(() => {
    const canvas = canvasRef.value
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
        const rect = canvas.parentElement.getBoundingClientRect()
        canvas.width = rect.width
        canvas.height = 500
        initNodes(canvas.width, canvas.height)
    }

    function initNodes(w, h) {
        nodes.length = 0
        pulses.length = 0
        const gapX = w / (COLS + 1)
        const gapY = h / (ROWS + 1)
        const marginX = gapX
        const marginY = gapY

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                nodes.push({
                    x: marginX + c * gapX + (Math.random() - 0.5) * 20,
                    y: marginY + r * gapY + (Math.random() - 0.5) * 20,
                    r: Math.random() * 2 + 2,
                    hue: 180 + Math.random() * 80,
                    connections: [],
                    pulseTimer: Math.random() * 200
                })
            }
        }

        // 建立连接（横向+纵向）
        nodes.forEach((node, i) => {
            const col = i % COLS
            const row = Math.floor(i / COLS)
            // 右连接
            if (col < COLS - 1) node.connections.push(nodes[i + 1])
            // 下连接
            if (row < ROWS - 1) node.connections.push(nodes[i + COLS])
            // 对角线
            if (col < COLS - 1 && row < ROWS - 1) node.connections.push(nodes[i + COLS + 1])
        })
    }

    resize()
    window.addEventListener('resize', resize)

    // 鼠标交互事件
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect()
        mouse.x = e.clientX - rect.left
        mouse.y = e.clientY - rect.top
    })
    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000
        mouse.y = -1000
        mouse.down = false
    })
    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect()
        mouse.down = true
        mouse.clickX = e.clientX - rect.left
        mouse.clickY = e.clientY - rect.top
    })
    canvas.addEventListener('mouseup', () => {
        mouse.down = false
    })
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect()
        const cx = e.clientX - rect.left
        const cy = e.clientY - rect.top

        // 找到最近的节点
        let nearest = null
        let minDist = Infinity
        nodes.forEach(node => {
            const d = Math.hypot(node.x - cx, node.y - cy)
            if (d < minDist) {
                minDist = d
                nearest = node
            }
        })

        if (nearest && minDist < 30) {
            // 点击节点：向所有连接发送脉冲
            nearest.connections.forEach(target => {
                const color = `hsla(${nearest.hue}, 95%, 75%, 1)`
                pulses.push(new Pulse(nearest.x, nearest.y, target.x, target.y, color))
                pulses.push(new Pulse(target.x, target.y, nearest.x, nearest.y, color))
            })
            // 节点闪光
            nearest.flash = 30
        } else {
            // 点击空白：产生冲击波
            shockwaves.push(new Shockwave(cx, cy))
            // 冲击波范围内的节点向外触发脉冲
            nodes.forEach(node => {
                const d = Math.hypot(node.x - cx, node.y - cy)
                if (d < 180) {
                    node.connections.forEach(target => {
                        const color = `hsla(200, 100%, 70%, 1)`
                        pulses.push(new Pulse(node.x, node.y, target.x, target.y, color))
                    })
                }
            })
        }
    })

    function animate() {
        if (!ctx) return
        ctx.fillStyle = '#06060f'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // 更新冲击波
        for (let i = shockwaves.length - 1; i >= 0; i--) {
            shockwaves[i].update()
            if (!shockwaves[i].alive) {
                shockwaves.splice(i, 1)
                continue
            }
            shockwaves[i].draw(ctx)
        }

        // 节点闪光倒计时
        nodes.forEach(node => {
            if (node.flash > 0) node.flash--
        })

        // 绘制连接线（鼠标交互：靠近变亮）
        nodes.forEach(node => {
            node.connections.forEach(target => {
                const mx = (node.x + target.x) / 2
                const my = (node.y + target.y) / 2
                const d = Math.hypot(mx - mouse.x, my - mouse.y)
                const baseAlpha = 0.08
                let alpha = baseAlpha
                if (d < MOUSE_DETECT) {
                    alpha = baseAlpha + (1 - d / MOUSE_DETECT) * 0.25
                }
                ctx.beginPath()
                ctx.moveTo(node.x, node.y)
                ctx.lineTo(target.x, target.y)
                ctx.strokeStyle = `rgba(100, 150, 255, ${alpha})`
                ctx.lineWidth = d < MOUSE_DETECT ? 1.8 : 1
                ctx.stroke()
            })
        })

        // 随机触发脉冲
        nodes.forEach(node => {
            node.pulseTimer -= 1
            if (node.pulseTimer <= 0) {
                const target = node.connections[Math.floor(Math.random() * node.connections.length)]
                if (target) {
                    const color = `hsla(${node.hue}, 90%, 65%, 1)`
                    pulses.push(new Pulse(node.x, node.y, target.x, target.y, color))
                }
                node.pulseTimer = 100 + Math.random() * 200
            }
        })

        // 更新脉冲
        for (let i = pulses.length - 1; i >= 0; i--) {
            pulses[i].update()
            if (!pulses[i].alive) {
                pulses.splice(i, 1)
                continue
            }
            pulses[i].draw(ctx)
        }

        // 绘制节点（鼠标交互：悬停高亮，拖拽吸引）
        nodes.forEach(node => {
            const dMouse = Math.hypot(node.x - mouse.x, node.y - mouse.y)
            const isHovered = dMouse < MOUSE_DETECT

            // 拖拽吸引效果
            if (mouse.down && dMouse < MOUSE_DETECT * 2) {
                const force = (1 - dMouse / (MOUSE_DETECT * 2)) * 0.3
                node.x += (mouse.x - node.x) * force * 0.05
                node.y += (mouse.y - node.y) * force * 0.05
            }

            const flashBoost = node.flash ? node.flash / 30 : 0
            const hoverBoost = isHovered ? 0.4 : 0
            const glowAlpha = 0.08 + hoverBoost + flashBoost * 0.3
            const rScale = isHovered ? 1.6 : 1
            const rFlash = node.flash ? 1 + node.flash / 15 : 1

            // 发光
            ctx.beginPath()
            ctx.arc(node.x, node.y, node.r * 5 * rScale * rFlash, 0, Math.PI * 2)
            ctx.fillStyle = `hsla(${node.hue}, 80%, 65%, ${glowAlpha})`
            ctx.fill()

            // 节点
            ctx.beginPath()
            ctx.arc(node.x, node.y, node.r * rScale * rFlash, 0, Math.PI * 2)
            const nodeAlpha = 0.6 + hoverBoost + flashBoost * 0.4
            ctx.fillStyle = `hsla(${node.hue}, 80%, 65%, ${nodeAlpha})`
            ctx.fill()
            ctx.strokeStyle = `hsla(${node.hue}, 80%, 65%, ${0.3 + hoverBoost})`
            ctx.lineWidth = isHovered ? 2 : 1
            ctx.stroke()
        })

        // 鼠标位置提示圈
        if (mouse.x > 0) {
            ctx.beginPath()
            ctx.arc(mouse.x, mouse.y, 6, 0, Math.PI * 2)
            ctx.fillStyle = 'rgba(255,255,255,0.3)'
            ctx.fill()
            ctx.beginPath()
            ctx.arc(mouse.x, mouse.y, 18, 0, Math.PI * 2)
            ctx.strokeStyle = 'rgba(255,255,255,0.1)'
            ctx.lineWidth = 1
            ctx.stroke()
        }

        animId = requestAnimationFrame(animate)
    }

    animate()
})

onBeforeUnmount(() => {
    if (animId) cancelAnimationFrame(animId)
})
</script>

<style scoped>
.pulse-wrapper {
    width: 100%;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    box-sizing: border-box;
}
.pulse-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
    text-align: center;
}
.pulse-canvas {
    width: 100%;
    height: 500px;
    border-radius: 12px;
    display: block;
}
</style>
