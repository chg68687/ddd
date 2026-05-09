<template>
    <div class="particle-wrapper">
        <h3 class="particle-title">粒子网络动画</h3>
        <canvas ref="canvasRef" class="particle-canvas" />
    </div>
</template>

<script setup>
/**
 * 粒子网络动画 - Canvas 实现
 * 119安扬
 * 粒子自由运动，相近粒子之间连线，鼠标交互
 */
import { ref, onMounted, onBeforeUnmount } from 'vue'

const canvasRef = ref(null)
let animId = null
let particles = []
let mouse = { x: -1000, y: -1000 }

const PARTICLE_COUNT = 80
let CONNECT_DIST = 150
const MOUSE_RADIUS = 200

class Particle {
    constructor(w, h, startX, startY) {
        this.x = startX ?? Math.random() * w
        this.y = startY ?? Math.random() * h
        this.vx = (Math.random() - 0.5) * 1.2
        this.vy = (Math.random() - 0.5) * 1.2
        this.r = Math.random() * 2.5 + 1.5
        // 紫色系渐变
        const hue = 220 + Math.random() * 60
        this.color = `hsla(${hue}, 80%, 65%, 0.9)`
        this.glowColor = `hsla(${hue}, 80%, 65%, 0.3)`
    }

    update(w, h) {
        this.x += this.vx
        this.y += this.vy

        // 鼠标排斥
        const dx = this.x - mouse.x
        const dy = this.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_RADIUS && dist > 0) {
            const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS * 0.03
            this.vx += (dx / dist) * force
            this.vy += (dy / dist) * force
        }

        // 速度衰减
        this.vx *= 0.998
        this.vy *= 0.998

        // 边界反弹
        if (this.x < 0 || this.x > w) this.vx *= -1
        if (this.y < 0 || this.y > h) this.vy *= -1
        this.x = Math.max(0, Math.min(w, this.x))
        this.y = Math.max(0, Math.min(h, this.y))
    }

    draw(ctx) {
        // 发光
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r * 4, 0, Math.PI * 2)
        ctx.fillStyle = this.glowColor
        ctx.fill()

        // 粒子
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2)
        ctx.fillStyle = this.color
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
        if (particles.length === 0) {
            for (let i = 0; i < PARTICLE_COUNT; i++) {
                particles.push(new Particle(canvas.width, canvas.height))
            }
        }
    }

    resize()
    window.addEventListener('resize', resize)

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect()
        mouse.x = e.clientX - rect.left
        mouse.y = e.clientY - rect.top
    })
    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000
        mouse.y = -1000
    })

    // 点击添加粒子
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect()
        const px = e.clientX - rect.left
        const py = e.clientY - rect.top
        particles.push(new Particle(canvas.width, canvas.height, px, py))
        if (particles.length > 200) particles.shift()
    })

    // 右键移除粒子
    canvas.addEventListener('contextmenu', (e) => {
        e.preventDefault()
        const rect = canvas.getBoundingClientRect()
        const px = e.clientX - rect.left
        const py = e.clientY - rect.top
        // 移除距离最近的粒子
        let minIdx = -1
        let minDist = Infinity
        particles.forEach((p, i) => {
            const d = Math.hypot(p.x - px, p.y - py)
            if (d < minDist) { minDist = d; minIdx = i }
        })
        if (minIdx >= 0 && minDist < 30) particles.splice(minIdx, 1)
    })

    // 滚轮缩放连线距离
    canvas.addEventListener('wheel', (e) => {
        e.preventDefault()
        if (e.deltaY < 0) CONNECT_DIST = Math.min(CONNECT_DIST + 10, 300)
        else CONNECT_DIST = Math.max(CONNECT_DIST - 10, 50)
    })

    function animate() {
        if (!ctx) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // 背景
        ctx.fillStyle = '#0a0a1a'
        ctx.fillRect(0, 0, canvas.width, canvas.height)

        // 更新与绘制粒子
        particles.forEach(p => {
            p.update(canvas.width, canvas.height)
        })

        // 连线
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x
                const dy = particles[i].y - particles[j].y
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < CONNECT_DIST) {
                    const alpha = (1 - dist / CONNECT_DIST) * 0.35
                    ctx.beginPath()
                    ctx.moveTo(particles[i].x, particles[i].y)
                    ctx.lineTo(particles[j].x, particles[j].y)
                    ctx.strokeStyle = `rgba(102, 126, 234, ${alpha})`
                    ctx.lineWidth = 1
                    ctx.stroke()
                }
            }
        }

        // 鼠标连线
        particles.forEach(p => {
            const dx = p.x - mouse.x
            const dy = p.y - mouse.y
            const dist = Math.sqrt(dx * dx + dy * dy)
            if (dist < MOUSE_RADIUS) {
                const alpha = (1 - dist / MOUSE_RADIUS) * 0.5
                ctx.beginPath()
                ctx.moveTo(p.x, p.y)
                ctx.lineTo(mouse.x, mouse.y)
                ctx.strokeStyle = `rgba(118, 75, 162, ${alpha})`
                ctx.lineWidth = 1.5
                ctx.stroke()
            }
        })

        // 绘制粒子
        particles.forEach(p => p.draw(ctx))

        animId = requestAnimationFrame(animate)
    }

    animate()
})

onBeforeUnmount(() => {
    if (animId) cancelAnimationFrame(animId)
})
</script>

<style scoped>
.particle-wrapper {
    width: 100%;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    box-sizing: border-box;
}
.particle-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
    text-align: center;
}
.particle-canvas {
    width: 100%;
    height: 500px;
    border-radius: 12px;
    display: block;
    cursor: crosshair;
}
</style>
