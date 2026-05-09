<template>
    <div class="charts-view-page">
        <div class="charts-view-header">
            <h2 class="charts-view-title">数据可视化展示</h2>
            <p class="charts-view-subtitle">科研论文风格流程图集合 · Canvas 动画背景</p>
        </div>
        <div class="charts-view-content">
            <!-- 数据库ER图 -->
            <ShopERChart />
            <!-- 架构图 -->
            <DashboardArchChart />
            <NeuralNetChart />
            <DevOpsChart />
            <!-- 流程图 -->
            <RAGFlowChart />
            <VueArchChart />
            <MLLifecycleChart />
            <!-- Canvas 动画 -->
            <ParticleCanvas />
            <NeuralPulse />
        </div>
    </div>
</template>

<script setup>
/**
 * ChartsView 页面 - 119安扬
 * 展示多个科研论文风格流程图
 */
import ShopERChart from '../components/charts/ShopERChart.vue'
import DashboardArchChart from '../components/charts/DashboardArchChart.vue'
import NeuralNetChart from '../components/charts/NeuralNetChart.vue'
import DevOpsChart from '../components/charts/DevOpsChart.vue'
import RAGFlowChart from '../components/charts/RAGFlowChart.vue'
import VueArchChart from '../components/charts/VueArchChart.vue'
import MLLifecycleChart from '../components/charts/MLLifecycleChart.vue'
import ParticleCanvas from '../components/charts/ParticleCanvas.vue'
import NeuralPulse from '../components/charts/NeuralPulse.vue'
</script>

<style scoped>
.charts-view-page {
    max-width: 1400px;
    width: 100%;
    margin: 0 auto;
    padding: 24px;
    box-sizing: border-box;
}

.charts-view-header {
    text-align: center;
    margin-bottom: 30px;
}

.charts-view-title {
    font-size: 28px;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0 0 8px 0;
}

.charts-view-subtitle {
    font-size: 15px;
    color: #999;
    margin: 0;
}

.charts-view-content {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 32px;
}

/* 每个图表卡片撑满容器 */
.charts-view-content > * {
    width: 100%;
}
</style>
