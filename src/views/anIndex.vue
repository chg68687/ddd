<template>
    <!-- 119安扬 - 作品展示首页 -->
    <div class="an-index-page">
        <!-- 头部组件 -->
        <anHeader />

        <!-- 主要内容区域 -->
        <main class="an-main-content">
            <!-- 英雄区域 -->
            <section class="an-hero-section">
                <div class="an-hero-container">
                    <h2 class="an-hero-title">欢迎来到 119安扬 的作品展示</h2>
                    <p class="an-hero-subtitle">探索创意与技术的完美融合</p>
                    <div class="an-hero-actions">
                        <router-link to="/page2" class="an-hero-btn an-btn-primary">浏览作品</router-link>
                        <router-link to="/page3" class="an-hero-btn an-btn-secondary">了解更多</router-link>
                    </div>
                    <!-- 暗黑模式切换按钮 -->
                    <div class="an-dark-toggle-wrap">
                        <anDarkToggle />
                    </div>
                </div>
            </section>

            <!-- 特色功能区域 -->
            <section class="an-features-section">
                <div class="an-container">
                    <h3 class="an-section-title">特色功能</h3>
                    <div class="an-features-grid">
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🛍️</span>
                            <h4 class="an-feature-title">商品列表</h4>
                            <p class="an-feature-desc">浏览全部商品，点击查看详情并加入购物车</p>
                            <router-link to="/anproductlist" class="an-feature-link">进入商品列表 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🛒</span>
                            <h4 class="an-feature-title">购物车</h4>
                            <p class="an-feature-desc">完整的商品管理系统，支持添加、删除、计算总价</p>
                            <router-link to="/ancard" class="an-feature-link">进入购物车 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🧭</span>
                            <h4 class="an-feature-title">个人导航</h4>
                            <p class="an-feature-desc">自定义网站导航，支持添加链接并本地存储</p>
                            <router-link to="/annav" class="an-feature-link">进入导航 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">✅</span>
                            <h4 class="an-feature-title">Todo清单</h4>
                            <p class="an-feature-desc">任务管理工具，支持筛选、完成状态追踪</p>
                            <router-link to="/antodo" class="an-feature-link">进入Todo →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🔢</span>
                            <h4 class="an-feature-title">计数器</h4>
                            <p class="an-feature-desc">选项式与组合式API对比演示</p>
                            <router-link to="/anfirst" class="an-feature-link">进入计数器 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🎨</span>
                            <h4 class="an-feature-title">图标与徽章</h4>
                            <p class="an-feature-desc">ElementPlus 图标与徽章组件展示，包含多种图标和徽章类型</p>
                            <router-link to="/anicons" class="an-feature-link">进入图标徽章 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">📦</span>
                            <h4 class="an-feature-title">本地商品</h4>
                            <p class="an-feature-desc">从本地接口加载商品数据，支持加入购物车功能</p>
                            <router-link to="/anlocalgoods" class="an-feature-link">进入本地商品 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">⚙️</span>
                            <h4 class="an-feature-title">商品管理</h4>
                            <p class="an-feature-desc">管理本地商品数据，支持增删改查操作</p>
                            <router-link to="/angoodsmanage" class="an-feature-link">进入商品管理 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">📈</span>
                            <h4 class="an-feature-title">数据图表</h4>
                            <p class="an-feature-desc">ECharts 堆叠折线图数据可视化展示</p>
                            <router-link to="/anechartsline" class="an-feature-link">进入图表 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🌐</span>
                            <h4 class="an-feature-title">ECharts图表集</h4>
                            <p class="an-feature-desc">8种图表：3D柱状图、地球、饼图、雷达等</p>
                            <router-link to="/myecharts" class="an-feature-link">进入图表集 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">👥</span>
                            <h4 class="an-feature-title">用户列表</h4>
                            <p class="an-feature-desc">远程API用户数据展示，支持查看用户详情</p>
                            <router-link to="/anuserlist" class="an-feature-link">进入用户列表 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">🎬</span>
                            <h4 class="an-feature-title">热映电影</h4>
                            <p class="an-feature-desc">猫眼电影热映列表，支持查看电影详情</p>
                            <router-link to="/anmovieon" class="an-feature-link">进入热映电影 →</router-link>
                        </div>
                        <div class="an-feature-card">
                            <span class="an-feature-icon">📊</span>
                            <h4 class="an-feature-title">RAG 流程图</h4>
                            <p class="an-feature-desc">科研论文风格 Canvas 绘制的 RAG 架构流程图</p>
                            <router-link to="/chartsview" class="an-feature-link">查看流程图 →</router-link>
                        </div>
                        <div class="an-feature-card an-feature-card-screen">
                            <span class="an-feature-icon">🖥️</span>
                            <h4 class="an-feature-title">数据可视化大屏</h4>
                            <p class="an-feature-desc">DataV + ECharts 构建的 1920×1080 电商大屏，多图表联动</p>
                            <router-link to="/anbigscreen" target="_blank" class="an-feature-link">进入大屏 →</router-link>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 关于区域 -->
            <section class="an-about-section">
                <div class="an-container">
                    <div class="an-about-content">
                        <div class="an-about-text">
                            <h3 class="an-section-title">关于 119安扬</h3>
                            <p class="an-about-desc">
                                这是一个基于 Vue3 + Vite 构建的个人作品展示网站。
                                展示了多种 Vue3 特性，包括组合式 API、计算属性、本地存储、路由管理等。
                            </p>
                            <p class="an-about-desc">
                                学号：23001010119 | 姓名：安扬
                            </p>
                            <div class="an-tech-tags">
                                <span class="an-tech-tag">Vue3</span>
                                <span class="an-tech-tag">Vite</span>
                                <span class="an-tech-tag">Vue Router</span>
                                <span class="an-tech-tag">LocalStorage</span>
                            </div>
                        </div>
                        <div class="an-about-image">
                            <div class="an-image-placeholder">
                                <span class="an-image-text">119安扬</span>
                            </div>
                        </div>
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
 * anIndex 首页组件
 * 119安扬作品展示网站首页
 * 使用 Vue3 组合式 API
 * 包含 anHeader 和 anFooter 组件
 */
import anHeader from '../components/anHeader.vue'
import anFooter from '../components/anFooter.vue'
import anDarkToggle from '../components/anDarkToggle.vue'
</script>

<style scoped>
/* 页面容器 */
.an-index-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

/* 主要内容区域 */
.an-main-content {
    flex: 1;
}

/* 英雄区域 */
.an-hero-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 100px 20px;
    text-align: center;
}

.an-hero-container {
    max-width: 800px;
    margin: 0 auto;
}

.an-hero-title {
    color: white;
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 20px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.an-hero-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 20px;
    margin: 0 0 40px 0;
}

.an-hero-actions {
    display: flex;
    gap: 20px;
    justify-content: center;
    flex-wrap: wrap;
}

/* 暗黑切换按钮包装 */
.an-dark-toggle-wrap {
    margin-top: 30px;
    display: flex;
    justify-content: center;
}

.an-hero-btn {
    padding: 15px 40px;
    border-radius: 30px;
    font-size: 16px;
    font-weight: 600;
    text-decoration: none;
    transition: all 0.3s ease;
}

.an-btn-primary {
    background: white;
    color: #667eea;
}

.an-btn-primary:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.an-btn-secondary {
    background: transparent;
    color: white;
    border: 2px solid rgba(255, 255, 255, 0.5);
}

.an-btn-secondary:hover {
    background: rgba(255, 255, 255, 0.1);
    border-color: white;
}

/* 通用容器 */
.an-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* 区域标题 */
.an-section-title {
    font-size: 36px;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 50px;
}

/* 特色功能区域 */
.an-features-section {
    padding: 80px 0;
    background: #f8f9fa;
}

.an-features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: 30px;
}

.an-feature-card {
    background: white;
    border-radius: 20px;
    padding: 40px 30px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
}

.an-feature-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
}

.an-feature-icon {
    font-size: 48px;
    margin-bottom: 20px;
    display: block;
}

.an-feature-title {
    font-size: 22px;
    font-weight: 600;
    color: #333;
    margin: 0 0 15px 0;
}

.an-feature-desc {
    color: #666;
    font-size: 15px;
    line-height: 1.6;
    margin: 0 0 20px 0;
}

.an-feature-link {
    color: #667eea;
    text-decoration: none;
    font-weight: 600;
    font-size: 15px;
    transition: all 0.3s ease;
}

.an-feature-link:hover {
    color: #764ba2;
}

/* 关于区域 */
.an-about-section {
    padding: 80px 0;
    background: white;
}

.an-about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: center;
}

.an-about-text .an-section-title {
    text-align: left;
    margin-bottom: 30px;
}

.an-about-desc {
    color: #666;
    font-size: 16px;
    line-height: 1.8;
    margin: 0 0 20px 0;
}

.an-tech-tags {
    display: flex;
    gap: 10px;
    flex-wrap: wrap;
    margin-top: 30px;
}

.an-tech-tag {
    padding: 8px 16px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
}

.an-about-image {
    display: flex;
    justify-content: center;
}

.an-image-placeholder {
    width: 300px;
    height: 300px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 20px 60px rgba(102, 126, 234, 0.3);
}

.an-image-text {
    color: white;
    font-size: 48px;
    font-weight: 700;
    text-align: center;
}

.an-feature-card-screen {
    background: linear-gradient(135deg, #0a2540 0%, #1e3c72 100%);
}

.an-feature-card-screen .an-feature-title,
.an-feature-card-screen .an-feature-desc {
    color: #dbe8ff;
}

.an-feature-card-screen .an-feature-link {
    color: #40c9ff;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-hero-section {
        padding: 60px 20px;
    }

    .an-hero-title {
        font-size: 32px;
    }

    .an-hero-subtitle {
        font-size: 16px;
    }

    .an-section-title {
        font-size: 28px;
    }

    .an-about-content {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .an-about-text .an-section-title {
        text-align: center;
    }

    .an-image-placeholder {
        width: 200px;
        height: 200px;
    }

    .an-image-text {
        font-size: 32px;
    }

    .an-tech-tags {
        justify-content: center;
    }
}
</style>
