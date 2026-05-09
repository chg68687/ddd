<template>
    <!-- 119安扬 - animate.css 动画特性演示 -->
    <div class="an-animate-page">
        <header class="an-page-header">
            <h1 class="an-page-title animate__animated animate__fadeInDown">
                119安扬 - Animate.css 动画演示
            </h1>
            <p class="an-page-subtitle animate__animated animate__fadeInUp">点击卡片查看动画效果</p>
        </header>

        <main class="an-main-content">
            <!-- 注意力抓取类 -->
            <section class="an-section">
                <h2 class="an-section-title">🎯 注意力抓取</h2>
                <div class="an-cards-grid">
                    <div
                        v-for="item in attentionAnimations"
                        :key="item.name"
                        class="an-card"
                        :class="item.active ? `animate__animated ${item.class}` : ''"
                        @click="triggerAnimation(item)"
                    >
                        <span class="an-card-icon">{{ item.icon }}</span>
                        <span class="an-card-name">{{ item.name }}</span>
                        <span class="an-card-class">{{ item.class }}</span>
                    </div>
                </div>
            </section>

            <!-- 进入类 -->
            <section class="an-section">
                <h2 class="an-section-title">🚀 进入动画</h2>
                <div class="an-cards-grid">
                    <div
                        v-for="item in enterAnimations"
                        :key="item.name"
                        class="an-card an-card-enter"
                        :class="item.active ? `animate__animated ${item.class}` : ''"
                        @click="triggerAnimation(item)"
                    >
                        <span class="an-card-icon">{{ item.icon }}</span>
                        <span class="an-card-name">{{ item.name }}</span>
                        <span class="an-card-class">{{ item.class }}</span>
                    </div>
                </div>
            </section>

            <!-- 退出类 -->
            <section class="an-section">
                <h2 class="an-section-title">💨 退出动画</h2>
                <div class="an-cards-grid">
                    <div
                        v-for="item in exitAnimations"
                        :key="item.name"
                        class="an-card an-card-exit"
                        :class="item.active ? `animate__animated ${item.class}` : ''"
                        @click="triggerAnimation(item)"
                    >
                        <span class="an-card-icon">{{ item.icon }}</span>
                        <span class="an-card-name">{{ item.name }}</span>
                        <span class="an-card-class">{{ item.class }}</span>
                    </div>
                </div>
            </section>

            <!-- 速度控制 -->
            <section class="an-section">
                <h2 class="an-section-title">⚡ 速度控制</h2>
                <div class="an-cards-grid">
                    <div
                        v-for="item in speedAnimations"
                        :key="item.name"
                        class="an-card an-card-speed"
                        :class="item.active ? `animate__animated animate__bounce ${item.class}` : ''"
                        @click="triggerAnimation(item)"
                    >
                        <span class="an-card-icon">{{ item.icon }}</span>
                        <span class="an-card-name">{{ item.name }}</span>
                        <span class="an-card-class">{{ item.class }}</span>
                    </div>
                </div>
            </section>

            <!-- 循环动画 -->
            <section class="an-section">
                <h2 class="an-section-title">🔄 持续循环</h2>
                <div class="an-cards-grid">
                    <div
                        v-for="item in loopAnimations"
                        :key="item.name"
                        class="an-card an-card-loop animate__animated animate__infinite"
                        :class="item.class"
                    >
                        <span class="an-card-icon">{{ item.icon }}</span>
                        <span class="an-card-name">{{ item.name }}</span>
                        <span class="an-card-class">{{ item.class }}</span>
                    </div>
                </div>
            </section>
        </main>
    </div>
</template>

<script setup>
/**
 * anAnimateCss 组件
 * 119安扬 - animate.css 动画特性综合演示
 * 使用 Vue3 组合式 API
 */
import { ref } from 'vue'

// 注意力抓取动画
const attentionAnimations = ref([
    { name: '弹跳', class: 'animate__bounce', icon: '🏀', active: false },
    { name: '闪光', class: 'animate__flash', icon: '⚡', active: false },
    { name: '心跳', class: 'animate__heartBeat', icon: '❤️', active: false },
    { name: '摇晃', class: 'animate__shakeX', icon: '🌀', active: false },
    { name: '摆动', class: 'animate__swing', icon: '🎵', active: false },
    { name: '脉冲', class: 'animate__pulse', icon: '💓', active: false },
])

// 进入动画
const enterAnimations = ref([
    { name: '淡入', class: 'animate__fadeIn', icon: '🌅', active: false },
    { name: '从左淡入', class: 'animate__fadeInLeft', icon: '⬅️', active: false },
    { name: '从右淡入', class: 'animate__fadeInRight', icon: '➡️', active: false },
    { name: '从上淡入', class: 'animate__fadeInDown', icon: '⬇️', active: false },
    { name: '缩放进入', class: 'animate__zoomIn', icon: '🔍', active: false },
    { name: '旋转进入', class: 'animate__rotateIn', icon: '🌀', active: false },
])

// 退出动画
const exitAnimations = ref([
    { name: '淡出', class: 'animate__fadeOut', icon: '🌇', active: false },
    { name: '向左淡出', class: 'animate__fadeOutLeft', icon: '⬅️', active: false },
    { name: '向右淡出', class: 'animate__fadeOutRight', icon: '➡️', active: false },
    { name: '向上淡出', class: 'animate__fadeOutUp', icon: '⬆️', active: false },
    { name: '缩放退出', class: 'animate__zoomOut', icon: '🔎', active: false },
    { name: '旋转退出', class: 'animate__rotateOut', icon: '🔄', active: false },
])

// 速度动画
const speedAnimations = ref([
    { name: '极慢(2s)', class: 'animate__slower', icon: '🐢', active: false },
    { name: '慢速(1s)', class: 'animate__slow', icon: '🚶', active: false },
    { name: '正常(0.8s)', class: '', icon: '🚴', active: false },
    { name: '快速(0.5s)', class: 'animate__fast', icon: '🏃', active: false },
    { name: '极快(0.3s)', class: 'animate__faster', icon: '🚀', active: false },
])

// 循环动画
const loopAnimations = ref([
    { name: '持续弹跳', class: 'animate__bounce', icon: '🏀' },
    { name: '持续脉冲', class: 'animate__pulse', icon: '💓' },
    { name: '持续摇晃', class: 'animate__wobble', icon: '🌊' },
    { name: '持续翻转', class: 'animate__flip', icon: '🔃' },
])

/**
 * 触发动画
 * @param {Object} item - 动画项
 */
const triggerAnimation = (item) => {
    // 重置动画（先移除再添加）
    item.active = false
    setTimeout(() => {
        item.active = true
        // 动画结束后重置
        setTimeout(() => {
            item.active = false
        }, 1200)
    }, 50)
}
</script>

<style scoped>
/* 页面容器 */
.an-animate-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
    padding-bottom: 60px;
}

/* 头部 */
.an-page-header {
    text-align: center;
    padding: 60px 20px 40px;
}

.an-page-title {
    color: white;
    font-size: 36px;
    font-weight: 700;
    margin: 0 0 15px 0;
    text-shadow: 0 0 30px rgba(102, 126, 234, 0.8);
}

.an-page-subtitle {
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
    margin: 0;
}

/* 主内容 */
.an-main-content {
    max-width: 1100px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

/* 区块 */
.an-section {
    background: rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 20px;
    padding: 30px;
}

.an-section-title {
    font-size: 20px;
    font-weight: 700;
    color: white;
    margin: 0 0 25px 0;
    border-left: 4px solid #667eea;
    padding-left: 12px;
}

/* 卡片网格 */
.an-cards-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 16px;
}

/* 卡片 */
.an-card {
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    padding: 20px 15px;
    text-align: center;
    cursor: pointer;
    transition: background 0.3s, border-color 0.3s;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.an-card:hover {
    background: rgba(102, 126, 234, 0.3);
    border-color: #667eea;
}

.an-card-enter { border-color: rgba(56, 239, 125, 0.3); }
.an-card-enter:hover { background: rgba(17, 153, 142, 0.3); border-color: #38ef7d; }

.an-card-exit { border-color: rgba(245, 87, 108, 0.3); }
.an-card-exit:hover { background: rgba(245, 87, 108, 0.25); border-color: #f5576c; }

.an-card-speed { border-color: rgba(255, 193, 7, 0.3); }
.an-card-speed:hover { background: rgba(255, 193, 7, 0.2); border-color: #ffc107; }

.an-card-loop { border-color: rgba(156, 39, 176, 0.4); }

/* 卡片内容 */
.an-card-icon {
    font-size: 30px;
    line-height: 1;
}

.an-card-name {
    color: white;
    font-size: 14px;
    font-weight: 600;
}

.an-card-class {
    color: rgba(255, 255, 255, 0.45);
    font-size: 11px;
    font-family: monospace;
    word-break: break-all;
    text-align: center;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-page-title { font-size: 24px; }

    .an-cards-grid {
        grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
        gap: 12px;
    }

    .an-card { padding: 15px 10px; }
    .an-card-icon { font-size: 24px; }
    .an-card-name { font-size: 13px; }
}
</style>
