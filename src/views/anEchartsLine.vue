<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { TrendCharts } from '@element-plus/icons-vue'
import * as echarts from 'echarts'

// 图表容器引用
const chartRef = ref<HTMLElement | null>(null)
let chartInstance: echarts.ECharts | null = null

// 图表配置
const chartOption = {
    title: {
        text: 'Stacked Line',
        textStyle: {
            color: 'white'
        }
    },
    tooltip: {
        trigger: 'axis'
    },
    legend: {
        data: ['Email', 'Union Ads', 'Video Ads', 'Direct', 'Search Engine'],
        textStyle: {
            color: 'rgba(255,255,255,0.8)'
        }
    },
    grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
    },
    toolbox: {
        feature: {
            saveAsImage: {}
        }
    },
    xAxis: {
        type: 'category',
        boundaryGap: false,
        data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        axisLine: {
            lineStyle: {
                color: 'rgba(255,255,255,0.5)'
            }
        },
        axisLabel: {
            color: 'rgba(255,255,255,0.7)'
        }
    },
    yAxis: {
        type: 'value',
        axisLine: {
            lineStyle: {
                color: 'rgba(255,255,255,0.5)'
            }
        },
        axisLabel: {
            color: 'rgba(255,255,255,0.7)'
        },
        splitLine: {
            lineStyle: {
                color: 'rgba(255,255,255,0.1)'
            }
        }
    },
    series: [
        {
            name: 'Email',
            type: 'line',
            stack: 'Total',
            data: [120, 132, 101, 134, 90, 230, 210],
            smooth: true,
            lineStyle: { width: 3 }
        },
        {
            name: 'Union Ads',
            type: 'line',
            stack: 'Total',
            data: [220, 182, 191, 234, 290, 330, 310],
            smooth: true,
            lineStyle: { width: 3 }
        },
        {
            name: 'Video Ads',
            type: 'line',
            stack: 'Total',
            data: [150, 232, 201, 154, 190, 330, 410],
            smooth: true,
            lineStyle: { width: 3 }
        },
        {
            name: 'Direct',
            type: 'line',
            stack: 'Total',
            data: [320, 332, 301, 334, 390, 330, 320],
            smooth: true,
            lineStyle: { width: 3 }
        },
        {
            name: 'Search Engine',
            type: 'line',
            stack: 'Total',
            data: [820, 932, 901, 934, 1290, 1330, 1320],
            smooth: true,
            lineStyle: { width: 3 }
        }
    ]
}

// 初始化图表
const initChart = () => {
    if (chartRef.value) {
        chartInstance = echarts.init(chartRef.value)
        chartInstance.setOption(chartOption)
    }
}

// 窗口大小改变时重绘
const handleResize = () => {
    chartInstance?.resize()
}

onMounted(() => {
    initChart()
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    chartInstance?.dispose()
})
</script>

<template>
    <div class="an-echarts-page">
        <!-- 页面标题 -->
        <header class="an-page-header">
            <h1 class="an-title">
                <el-icon><TrendCharts /></el-icon>
                ECharts 堆叠折线图
            </h1>
            <p class="an-subtitle">数据可视化展示</p>
        </header>

        <!-- 图表容器 -->
        <div class="an-chart-container">
            <div ref="chartRef" class="an-chart"></div>
        </div>
    </div>
</template>

<style scoped>
/* 页面容器 */
.an-echarts-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    padding: 40px 20px;
}

/* 页面标题 */
.an-page-header {
    text-align: center;
    margin-bottom: 40px;
}

.an-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: white;
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 10px 0;
}

.an-title .el-icon {
    color: #ffd700;
    font-size: 36px;
}

.an-subtitle {
    color: rgba(255, 255, 255, 0.6);
    font-size: 16px;
    margin: 0;
}

/* 图表容器 */
.an-chart-container {
    max-width: 1200px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    backdrop-filter: blur(10px);
}

.an-chart {
    width: 100%;
    height: 500px;
}
</style>
