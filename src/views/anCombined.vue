<template>
    <!-- 119安扬 - 组合页面 -->
    <div class="an-combined-page">
        <!-- 头部组件 -->
        <anHeader />

        <!-- 主要内容区域 -->
        <main class="an-main-content">
            <!-- 走马灯区域 -->
            <section class="an-section">
                <h2 class="an-section-title">🎠 图片轮播</h2>
                <anCarousel :images="carouselImages" :interval="3000" />
            </section>

            <!-- 按钮组区域 -->
            <section class="an-section">
                <h2 class="an-section-title">🔘 功能按钮</h2>
                <anButtonGroup @click="handleButtonClick" />
            </section>

            <!-- 统计卡片区域 -->
            <section class="an-section">
                <h2 class="an-section-title">📊 数据统计</h2>
                <div class="an-stats-grid">
                    <div class="an-stat-card">
                        <span class="an-stat-icon">👥</span>
                        <span class="an-stat-value">1,234</span>
                        <span class="an-stat-label">用户数量</span>
                    </div>
                    <div class="an-stat-card">
                        <span class="an-stat-icon">📦</span>
                        <span class="an-stat-value">567</span>
                        <span class="an-stat-label">商品总数</span>
                    </div>
                    <div class="an-stat-card">
                        <span class="an-stat-icon">💰</span>
                        <span class="an-stat-value">¥89k</span>
                        <span class="an-stat-label">销售额</span>
                    </div>
                    <div class="an-stat-card">
                        <span class="an-stat-icon">⭐</span>
                        <span class="an-stat-value">4.9</span>
                        <span class="an-stat-label">用户评分</span>
                    </div>
                </div>
            </section>

            <!-- 进度条区域 -->
            <section class="an-section">
                <h2 class="an-section-title">📈 完成进度</h2>
                <div class="an-progress-list">
                    <div class="an-progress-item">
                        <span class="an-progress-label">项目进度</span>
                        <div class="an-progress-bar">
                            <div class="an-progress-fill" style="width: 75%"></div>
                        </div>
                        <span class="an-progress-value">75%</span>
                    </div>
                    <div class="an-progress-item">
                        <span class="an-progress-label">销售目标</span>
                        <div class="an-progress-bar">
                            <div class="an-progress-fill" style="width: 60%"></div>
                        </div>
                        <span class="an-progress-value">60%</span>
                    </div>
                    <div class="an-progress-item">
                        <span class="an-progress-label">用户增长</span>
                        <div class="an-progress-bar">
                            <div class="an-progress-fill" style="width: 90%"></div>
                        </div>
                        <span class="an-progress-value">90%</span>
                    </div>
                </div>
            </section>
        </main>

        <!-- 底部组件 -->
        <anFooter />
    </div>
</template>

<script setup>
/**
 * anCombined 组合页面
 * 119安扬 - 整合走马灯、按钮组、统计卡片、进度条组件
 * 使用 Vue3 组合式 API
 */
import anHeader from '../components/anHeader.vue'
import anFooter from '../components/anFooter.vue'
import anCarousel from '../components/anCarousel.vue'
import anButtonGroup from '../components/anButtonGroup.vue'

// 走马灯图片列表
const carouselImages = ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']

// 处理按钮点击
const handleButtonClick = ({ button, index }) => {
    console.log('119安扬 - 点击按钮：', button.label, '索引：', index)
    alert(`您点击了「${button.label}」按钮`)
}
</script>

<style scoped>
/* 页面容器 */
.an-combined-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 主要内容区域 */
.an-main-content {
    flex: 1;
    padding: 40px 20px;
    max-width: 1000px;
    margin: 0 auto;
    width: 100%;
}

/* 区域通用样式 */
.an-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    margin-bottom: 30px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.an-section-title {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    margin: 0 0 25px 0;
    text-align: center;
}

/* 统计卡片网格 */
.an-stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;
}

.an-stat-card {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 16px;
    padding: 25px 15px;
    text-align: center;
    color: white;
    transition: transform 0.3s ease;
}

.an-stat-card:hover {
    transform: translateY(-5px);
}

.an-stat-icon {
    font-size: 32px;
    display: block;
    margin-bottom: 10px;
}

.an-stat-value {
    font-size: 28px;
    font-weight: 700;
    display: block;
    margin-bottom: 5px;
}

.an-stat-label {
    font-size: 14px;
    opacity: 0.9;
}

/* 进度条列表 */
.an-progress-list {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.an-progress-item {
    display: flex;
    align-items: center;
    gap: 15px;
}

.an-progress-label {
    width: 100px;
    font-size: 14px;
    color: #666;
    flex-shrink: 0;
}

.an-progress-bar {
    flex: 1;
    height: 12px;
    background: #e0e0e0;
    border-radius: 6px;
    overflow: hidden;
}

.an-progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    border-radius: 6px;
    transition: width 0.5s ease;
}

.an-progress-value {
    width: 50px;
    font-size: 14px;
    font-weight: 600;
    color: #667eea;
    text-align: right;
    flex-shrink: 0;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-main-content {
        padding: 20px 15px;
    }

    .an-section {
        padding: 20px;
    }

    .an-section-title {
        font-size: 20px;
    }

    .an-stats-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .an-stat-value {
        font-size: 22px;
    }

    .an-progress-label {
        width: 80px;
        font-size: 13px;
    }
}
</style>
