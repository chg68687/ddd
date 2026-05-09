<script setup lang="ts">
import AnChart3DBar from '../components/AnChart3DBar.vue'
import AnChartGlobe from '../components/AnChartGlobe.vue'
import AnChartPie from '../components/AnChartPie.vue'
import AnChartScatter from '../components/AnChartScatter.vue'
import AnChartRadar from '../components/AnChartRadar.vue'
import AnChartGauge from '../components/AnChartGauge.vue'
import AnChartHeatmap from '../components/AnChartHeatmap.vue'
import AnChartBar from '../components/AnChartBar.vue'
</script>

<template>
    <div class="an-echarts-page">
        <header class="an-page-header">
            <h1 class="an-title">ECharts 图表集合</h1>
            <p class="an-subtitle">8种数据可视化图表展示</p>
        </header>

        <div class="an-chart-list">
            <!-- 1. 三维柱状图 -->
            <div class="an-chart-card">
                <h2 class="an-chart-title">1. 三维柱状图（Dataset）</h2>
                <AnChart3DBar />
            </div>

            <!-- 2. 地球 -->
            <div class="an-chart-card">
                <h2 class="an-chart-title">2. 3D 地球</h2>
                <AnChartGlobe />
            </div>

            <!-- 3. 饼图 -->
            <div class="an-chart-card an-chart-half">
                <h2 class="an-chart-title">3. 饼图</h2>
                <AnChartPie />
            </div>

            <!-- 4. 散点图 -->
            <div class="an-chart-card an-chart-half">
                <h2 class="an-chart-title">4. 散点图</h2>
                <AnChartScatter />
            </div>

            <!-- 5. 雷达图 -->
            <div class="an-chart-card an-chart-half">
                <h2 class="an-chart-title">5. 雷达图</h2>
                <AnChartRadar />
            </div>

            <!-- 6. 仪表盘 -->
            <div class="an-chart-card an-chart-half">
                <h2 class="an-chart-title">6. 仪表盘</h2>
                <AnChartGauge />
            </div>

            <!-- 7. 热力图 -->
            <div class="an-chart-card">
                <h2 class="an-chart-title">7. 热力图</h2>
                <AnChartHeatmap />
            </div>

            <!-- 8. 柱状图 -->
            <div class="an-chart-card">
                <h2 class="an-chart-title">8. 柱状图</h2>
                <AnChartBar />
            </div>
        </div>
    </div>
</template>

<style scoped>
.an-echarts-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    padding: 40px 20px;
}

.an-page-header {
    text-align: center;
    margin-bottom: 40px;
}

.an-title {
    color: white;
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 10px 0;
}

.an-subtitle {
    color: rgba(255, 255, 255, 0.6);
    font-size: 16px;
    margin: 0;
}

.an-chart-list {
    max-width: 1400px;
    margin: 0 auto;
    display: flex;
    flex-wrap: wrap;
    gap: 24px;
}

.an-chart-card {
    width: 100%;
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    backdrop-filter: blur(10px);
}

.an-chart-card.an-chart-half {
    width: calc(50% - 12px);
}

.an-chart-title {
    color: #ffd700;
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 16px 0;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

@media (max-width: 900px) {
    .an-chart-card.an-chart-half {
        width: 100%;
    }
}
</style>
