<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import 'echarts-gl'

const chartRef = ref<HTMLElement | null>(null)
let chart: echarts.ECharts | null = null

const initChart = () => {
    if (!chartRef.value) return
    chart = echarts.init(chartRef.value)
    chart.setOption({
        backgroundColor: '#000',
        globe: {
            baseTexture: '/img/earth/earth.jpg',
            heightTexture: '/img/earth/bathymetry_bw_composite_4k.jpg',
            displacementScale: 0.1,
            shading: 'lambert',
            environment: '/img/earth/starfield.jpg',
            light: {
                ambient: {
                    intensity: 0.1
                },
                main: {
                    intensity: 1.5
                }
            },
            layers: [
                {
                    type: 'blend',
                    blendTo: 'emission',
                    texture: '/img/earth/night.jpg'
                },
                {
                    type: 'overlay',
                    texture: '/img/earth/clouds.png',
                    shading: 'lambert',
                    distance: 5
                }
            ],
            viewControl: {
                autoRotate: true
            }
        },
        series: []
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
