<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const initChart = () => {
    if (!chartRef.value) return
    chart = echarts.init(chartRef.value)
    chart.setOption({
        title: { text: '技能雷达图', textStyle: { color: '#fff' } },
        tooltip: {},
        legend: { data: ['预算分配', '实际开销'], textStyle: { color: '#fff' } },
        radar: {
            indicator: [
                { name: '销售', max: 6500 },
                { name: '管理', max: 16000 },
                { name: '信息技术', max: 30000 },
                { name: '客服', max: 38000 },
                { name: '研发', max: 52000 },
                { name: '市场', max: 25000 }
            ],
            axisName: { color: '#fff' },
            splitLine: { lineStyle: { color: 'rgba(255,255,255,0.1)' } },
            splitArea: { areaStyle: { color: ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.1)'] } }
        },
        series: [{
            type: 'radar',
            data: [
                { value: [4200, 3000, 20000, 35000, 50000, 18000], name: '预算分配' },
                { value: [5000, 14000, 28000, 26000, 42000, 21000], name: '实际开销' }
            ]
        }]
    })
}

const handleResize = () => chart?.resize()
onMounted(() => { initChart(); window.addEventListener('resize', handleResize) })
onUnmounted(() => { window.removeEventListener('resize', handleResize); chart?.dispose() })
</script>

<template>
    <div ref="chartRef" style="width:100%;height:400px;"></div>
</template>
