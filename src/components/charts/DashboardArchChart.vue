<template>
    <div class="dash-chart-wrapper">
        <h3 class="dash-chart-title">数据可视化大屏系统架构图</h3>
        <svg
            :viewBox="`0 0 ${svgWidth} ${svgHeight}`"
            class="dash-svg"
            xmlns="http://www.w3.org/2000/svg"
        >
            <!-- 定义 -->
            <defs>
                <!-- 箭头标记 -->
                <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#7f8c8d" />
                </marker>
                <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#3498db" />
                </marker>

                <!-- 阴影滤镜 -->
                <filter id="shadow" x="-10%" y="-10%" width="130%" height="130%">
                    <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000000" flood-opacity="0.1" />
                </filter>

                <!-- 渐变 -->
                <linearGradient id="grad-interface" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#3498db" />
                    <stop offset="100%" stop-color="#2980b9" />
                </linearGradient>
                <linearGradient id="grad-clean" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#1abc9c" />
                    <stop offset="100%" stop-color="#16a085" />
                </linearGradient>
                <linearGradient id="grad-canvas" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#e67e22" />
                    <stop offset="100%" stop-color="#d35400" />
                </linearGradient>
                <linearGradient id="grad-svg" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#9b59b6" />
                    <stop offset="100%" stop-color="#8e44ad" />
                </linearGradient>
                <linearGradient id="grad-layout" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f39c12" />
                    <stop offset="100%" stop-color="#e67e22" />
                </linearGradient>
                <linearGradient id="grad-realtime" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#e74c3c" />
                    <stop offset="100%" stop-color="#c0392b" />
                </linearGradient>
                <linearGradient id="grad-screen" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#27ae60" />
                    <stop offset="100%" stop-color="#1e8449" />
                </linearGradient>
            </defs>

            <!-- 背景 -->
            <rect width="100%" height="100%" fill="#fafbfc" rx="12" />

            <!-- 标题 -->
            <text x="480" y="32" text-anchor="middle" font-size="20" font-weight="bold" fill="#2c3e50" font-family="Microsoft YaHei, SimHei, sans-serif">
                数据可视化大屏系统分层架构
            </text>

            <!-- ===== 第1层：数据接口层 ===== -->
            <g filter="url(#shadow)">
                <rect :x="m1.x" :y="m1.y" :width="m1.w" :height="m1.h" rx="12" fill="url(#grad-interface)" />
                <text :x="m1.x + m1.w / 2" :y="m1.y + m1.h / 2 - 6" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei, sans-serif">数据接口层</text>
                <text :x="m1.x + m1.w / 2" :y="m1.y + m1.h / 2 + 14" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial, sans-serif">Data Interface</text>
            </g>

            <!-- 箭头：接口层 → 清洗层 -->
            <line :x1="m1.cx" :y1="m1.y + m1.h" :x2="m2.cx" :y2="m2.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />

            <!-- ===== 第2层：数据清洗转换 ===== -->
            <g filter="url(#shadow)">
                <rect :x="m2.x" :y="m2.y" :width="m2.w" :height="m2.h" rx="12" fill="url(#grad-clean)" />
                <text :x="m2.x + m2.w / 2" :y="m2.y + m2.h / 2 - 6" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei, sans-serif">数据清洗转换</text>
                <text :x="m2.x + m2.w / 2" :y="m2.y + m2.h / 2 + 14" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial, sans-serif">Data Cleaning & Transform</text>
            </g>

            <!-- 箭头：清洗层 → 引擎层（分叉到三个） -->
            <line :x1="m2.cx" :y1="m2.y + m2.h" :x2="m2.cx" :y2="m2.y + m2.h + 18" stroke="#7f8c8d" stroke-width="2.5" />
            <line :x1="m3.cx" :y1="m2.y + m2.h + 18" :x2="m5.cx" :y2="m2.y + m2.h + 18" stroke="#7f8c8d" stroke-width="2.5" />
            <line :x1="m3.cx" :y1="m2.y + m2.h + 18" :x2="m3.cx" :y2="m3.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />
            <line :x1="m4.cx" :y1="m2.y + m2.h + 18" :x2="m4.cx" :y2="m4.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />
            <line :x1="m5.cx" :y1="m2.y + m2.h + 18" :x2="m5.cx" :y2="m5.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />

            <!-- ===== 第3层：三个并行引擎 ===== -->
            <!-- 图表渲染引擎（Canvas） -->
            <g filter="url(#shadow)">
                <rect :x="m3.x" :y="m3.y" :width="m3.w" :height="m3.h" rx="12" fill="url(#grad-canvas)" />
                <text :x="m3.x + m3.w / 2" :y="m3.y + m3.h / 2 - 10" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei, sans-serif">图表渲染引擎</text>
                <text :x="m3.x + m3.w / 2" :y="m3.y + m3.h / 2 + 6" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial, sans-serif">Canvas Rendering</text>
                <text :x="m3.x + m3.w / 2" :y="m3.y + m3.h / 2 + 20" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-size="10" font-family="Arial, sans-serif">2D / WebGL</text>
            </g>

            <!-- 控件与交互层（SVG） -->
            <g filter="url(#shadow)">
                <rect :x="m4.x" :y="m4.y" :width="m4.w" :height="m4.h" rx="12" fill="url(#grad-svg)" />
                <text :x="m4.x + m4.w / 2" :y="m4.y + m4.h / 2 - 10" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei, sans-serif">控件与交互层</text>
                <text :x="m4.x + m4.w / 2" :y="m4.y + m4.h / 2 + 6" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial, sans-serif">SVG Interaction</text>
                <text :x="m4.x + m4.w / 2" :y="m4.y + m4.h / 2 + 20" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-size="10" font-family="Arial, sans-serif">Event / Animation</text>
            </g>

            <!-- 布局与配置模块 -->
            <g filter="url(#shadow)">
                <rect :x="m5.x" :y="m5.y" :width="m5.w" :height="m5.h" rx="12" fill="url(#grad-layout)" />
                <text :x="m5.x + m5.w / 2" :y="m5.y + m5.h / 2 - 10" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei, sans-serif">布局与配置模块</text>
                <text :x="m5.x + m5.w / 2" :y="m5.y + m5.h / 2 + 6" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial, sans-serif">Layout & Config</text>
                <text :x="m5.x + m5.w / 2" :y="m5.y + m5.h / 2 + 20" text-anchor="middle" fill="rgba(255,255,255,0.6)" font-size="10" font-family="Arial, sans-serif">Grid / Responsive</text>
            </g>

            <!-- 箭头：三个引擎 → 合并到实时推送 -->
            <line :x1="m3.cx" :y1="m3.y + m3.h" :x2="m3.cx" :y2="m3.y + m3.h + 15" stroke="#7f8c8d" stroke-width="2.5" />
            <line :x1="m5.cx" :y1="m3.y + m3.h + 15" :x2="m3.cx" :y2="m3.y + m3.h + 15" stroke="#7f8c8d" stroke-width="2.5" />
            <line :x1="m5.cx" :y1="m3.y + m3.h + 15" :x2="m5.cx" :y2="m6.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />

            <!-- ===== 第4层：实时数据推送 ===== -->
            <g filter="url(#shadow)">
                <rect :x="m6.x" :y="m6.y" :width="m6.w" :height="m6.h" rx="12" fill="url(#grad-realtime)" />
                <text :x="m6.x + m6.w / 2" :y="m6.y + m6.h / 2 - 6" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei, sans-serif">实时数据推送</text>
                <text :x="m6.x + m6.w / 2" :y="m6.y + m6.h / 2 + 14" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial, sans-serif">WebSocket / SSE</text>
            </g>

            <!-- 箭头：实时推送 → 大屏展示 -->
            <line :x1="m6.cx" :y1="m6.y + m6.h" :x2="m7.cx" :y2="m7.y" stroke="#7f8c8d" stroke-width="2.5" marker-end="url(#arrowhead)" />

            <!-- ===== 第5层：大屏展示层 ===== -->
            <g filter="url(#shadow)">
                <rect :x="m7.x" :y="m7.y" :width="m7.w" :height="m7.h" rx="12" fill="url(#grad-screen)" />
                <text :x="m7.x + m7.w / 2" :y="m7.y + m7.h / 2 - 6" text-anchor="middle" fill="#fff" font-size="16" font-weight="bold" font-family="Microsoft YaHei, sans-serif">大屏展示层</text>
                <text :x="m7.x + m7.w / 2" :y="m7.y + m7.h / 2 + 16" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial, sans-serif">Big Screen Display</text>
            </g>

            <!-- ===== 反馈环：大屏 → 数据接口（虚线） ===== -->
            <path :d="feedbackPath" fill="none" stroke="#bdc3c7" stroke-width="2" stroke-dasharray="8,5" marker-end="url(#arrowhead)" />

            <!-- 层标注 -->
            <text x="40" y="130" text-anchor="middle" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei, sans-serif" transform="rotate(-90, 40, 130)">输入层</text>
            <text x="40" y="310" text-anchor="middle" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei, sans-serif" transform="rotate(-90, 40, 310)">处理层</text>
            <text x="40" y="500" text-anchor="middle" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei, sans-serif" transform="rotate(-90, 40, 500)">输出层</text>

            <!-- 底部图例 -->
            <text x="30" y="610" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei, sans-serif">图注：实线箭头为数据流向，虚线箭头为监控反馈回路</text>
        </svg>
    </div>
</template>

<script setup>
/**
 * 数据可视化大屏系统架构图 - SVG 绘制
 * 119安扬
 * 适合科研、论文展示
 */

const svgWidth = 1200
const svgHeight = 760

// 模块尺寸
const mw = 260
const mh1 = 85   // 单层高度
const mh2 = 110  // 引擎层高度
const mh3 = 100  // 大屏层高度

// 各模块位置（居中于1200宽）
const m1 = { x: 470, y: 75, w: mw, h: mh1, cx: 470 + mw / 2 }
const m2 = { x: 470, y: 195, w: mw, h: mh1, cx: 470 + mw / 2 }
const m3 = { x: 110, y: 330, w: mw, h: mh2, cx: 110 + mw / 2 }
const m4 = { x: 470, y: 330, w: mw, h: mh2, cx: 470 + mw / 2 }
const m5 = { x: 830, y: 330, w: mw, h: mh2, cx: 830 + mw / 2 }
const m6 = { x: 470, y: 500, w: mw, h: mh1, cx: 470 + mw / 2 }
const m7 = { x: 420, y: 640, w: 360, h: mh3, cx: 420 + 360 / 2 }

// 反馈环路径
const feedbackPath = `
    M ${m7.x + m7.w} ${m7.y + m7.h / 2}
    L ${m7.x + m7.w + 50} ${m7.y + m7.h / 2}
    L ${m7.x + m7.w + 50} ${m1.y - 36}
    L ${m1.x + m1.w / 2} ${m1.y - 36}
    L ${m1.x + m1.w / 2} ${m1.y}
`
</script>

<style scoped>
.dash-chart-wrapper {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
    background: #ffffff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.06);
}

.dash-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
}

.dash-svg {
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    max-width: 100%;
    height: auto;
}
</style>
