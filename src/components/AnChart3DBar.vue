<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import 'echarts-gl'
import lifeData from '../assets/echarts/life-expectancy-table.json'

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const initChart = () => {
    if (!chartRef.value) return
    chart = echarts.init(chartRef.value)
    chart.setOption({
        grid3D: {},
        tooltip: {},
        xAxis3D: { type: 'category' },
        yAxis3D: { type: 'category' },
        zAxis3D: {},
        visualMap: {
            max: 1e8,
            dimension: 'Population'
        },
        dataset: {
            dimensions: [
                'Income',
                'Life Expectancy',
                'Population',
                'Country',
                { name: 'Year', type: 'ordinal' }
            ],
            source: lifeData
        },
        series: [{
            type: 'bar3D',
            shading: 'lambert',
            encode: {
                x: 'Year',
                y: 'Country',
                z: 'Life Expectancy',
                tooltip: [0, 1, 2, 3, 4]
            }
        }]
    })
}

const handleResize = () => chart?.resize()

onMounted(() => {
    initChart()
    window.addEventListener('resize', handleResize)
})

onUnmounted(() => {
    window.removeEventListener('resize', handleResize)
    chart?.dispose()
})
</script>

<template>
    <div ref="chartRef" style="width:100%;height:500px;"></div>
</template>
