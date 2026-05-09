<template>
    <!-- 119安扬 - 电商数据可视化大屏 -->
    <div class="screen-root">
        <v-scale-screen :width="1920" :height="1080" :autoScale="true" :delay="200">
            <div class="screen-wrap">
                <!-- ================= 顶部标题栏 ================= -->
                <div class="screen-header">
                    <dv-decoration-8 class="deco-8-l" :color="['#2288d9', '#40c9ff']" />
                    <div class="header-center">
                        <dv-decoration-5 class="deco-5" :color="['#2288d9', '#40c9ff']" />
                        <h1 class="header-title">智 慧 电 商 数 据 可 视 化 大 屏</h1>
                        <div class="header-sub">
                            <span>{{ currentTime }}</span>
                            <span class="divide">|</span>
                            <span>119 安扬 · 实时监控中心</span>
                        </div>
                    </div>
                    <dv-decoration-8 class="deco-8-r" :reverse="true" :color="['#2288d9', '#40c9ff']" />
                </div>

                <!-- ================= 主体三列 ================= -->
                <div class="screen-body">
                    <!-- ============ 左列 ============ -->
                    <div class="col col-left">
                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">商品分类销售占比</div>
                                <div class="panel-chart" ref="catPieRef"></div>
                            </div>
                        </dv-border-box-12>

                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">区域销售排行榜</div>
                                <div class="panel-chart" ref="regionBarRef"></div>
                            </div>
                        </dv-border-box-12>

                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">用户结构分布</div>
                                <div class="panel-chart" ref="userPieRef"></div>
                            </div>
                        </dv-border-box-12>
                    </div>

                    <!-- ============ 中列 ============ -->
                    <div class="col col-center">
                        <!-- 核心指标卡片 -->
                        <div class="metric-grid">
                            <div class="metric-card" v-for="(m, i) in screenData.metrics" :key="i">
                                <dv-border-box-13 :color="['#1e3c72', '#40c9ff']">
                                    <div class="metric-inner">
                                        <div class="metric-label">{{ m.label }}</div>
                                        <div class="metric-value">
                                            <dv-digital-flop :config="digitalConfig(m.value, i)"
                                                style="width:100%;height:44px;" />
                                        </div>
                                        <div class="metric-trend" :class="m.trend >= 0 ? 'up' : 'down'">
                                            <span>{{ m.unit }}</span>
                                            <span>{{ m.trend >= 0 ? '▲' : '▼' }} {{ Math.abs(m.trend) }}%</span>
                                        </div>
                                    </div>
                                </dv-border-box-13>
                            </div>
                        </div>

                        <!-- 中间大图 -->
                        <dv-border-box-8 class="panel center-panel">
                            <div class="panel-inner">
                                <div class="panel-title">
                                    本周销售趋势（实际 vs 计划）
                                    <dv-decoration-3 class="deco-3" />
                                </div>
                                <div class="panel-chart big" ref="trendLineRef"></div>
                            </div>
                        </dv-border-box-8>

                        <!-- 24小时柱状 -->
                        <dv-border-box-8 class="panel center-panel">
                            <div class="panel-inner">
                                <div class="panel-title">24 小时访客 / 订单分布</div>
                                <div class="panel-chart" ref="hourlyRef"></div>
                            </div>
                        </dv-border-box-8>
                    </div>

                    <!-- ============ 右列 ============ -->
                    <div class="col col-right">
                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">核心能力雷达</div>
                                <div class="panel-chart" ref="radarRef"></div>
                            </div>
                        </dv-border-box-12>

                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">热销商品实时榜单</div>
                                <div class="panel-chart board-wrap">
                                    <dv-scroll-board :config="scrollConfig" style="width:100%;height:100%;" />
                                </div>
                            </div>
                        </dv-border-box-12>

                        <dv-border-box-12 class="panel">
                            <div class="panel-inner">
                                <div class="panel-title">仓库容量监控</div>
                                <div class="panel-chart" ref="gaugeRef"></div>
                            </div>
                        </dv-border-box-12>
                    </div>
                </div>
            </div>
        </v-scale-screen>
    </div>
</template>

<script setup>
/**
 * 119安扬 - 电商数据可视化大屏
 * 技术栈：v-scale-screen 等比缩放 + datav-vue3 装饰组件 + echarts 图表
 * 基准设计稿：1920 × 1080
 */
import { ref, onMounted, onBeforeUnmount, shallowRef, nextTick } from 'vue'
import VScaleScreen from 'v-scale-screen'
import * as echarts from 'echarts'
import screenData from '../assets/dashboard/screen-data.json'

// ============ 时间 ============
const currentTime = ref('')
let timeTimer = null
const updateTime = () => {
    const d = new Date()
    const pad = (n) => (n < 10 ? '0' + n : n)
    currentTime.value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`
}

// ============ 数字翻牌配置 ============
const digitalColors = ['#40c9ff', '#36f097', '#fbc02d', '#ff7675', '#9b59b6', '#00e5ff']
const digitalConfig = (val, idx) => ({
    number: [val],
    content: '{nt}',
    toFixed: Number.isInteger(val) ? 0 : 1,
    textAlign: 'center',
    style: {
        fontSize: 34,
        fontWeight: 'bold',
        fill: digitalColors[idx % digitalColors.length]
    }
})

// ============ 滚动榜单配置 ============
const scrollConfig = {
    header: ['排名', '商品名称', '售价', '状态'],
    data: screenData.scrollList,
    index: false,
    columnWidth: [70, 200, 100, 90],
    align: ['center', 'left', 'center', 'center'],
    rowNum: 6,
    waitTime: 2000,
    headerBGC: 'rgba(32, 160, 255, 0.2)',
    oddRowBGC: 'rgba(0, 44, 81, 0.3)',
    evenRowBGC: 'rgba(10, 29, 50, 0.3)',
    headerHeight: 40
}

// ============ ECharts 图表 ============
const catPieRef = ref(null)
const regionBarRef = ref(null)
const userPieRef = ref(null)
const trendLineRef = ref(null)
const hourlyRef = ref(null)
const radarRef = ref(null)
const gaugeRef = ref(null)

const chartInstances = shallowRef([])

const mainColor = ['#40c9ff', '#36f097', '#fbc02d', '#ff7675', '#9b59b6', '#ff8a65']

// ---------- 分类饼图 ----------
const renderCatPie = () => {
    const chart = echarts.init(catPieRef.value)
    chart.setOption({
        tooltip: { trigger: 'item' },
        legend: {
            orient: 'horizontal',
            bottom: 0,
            textStyle: { color: '#b7cef0', fontSize: 12 },
            itemWidth: 10,
            itemHeight: 10
        },
        color: mainColor,
        series: [{
            type: 'pie',
            radius: ['42%', '68%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: true,
            itemStyle: {
                borderRadius: 4,
                borderColor: '#0a1d32',
                borderWidth: 2
            },
            label: { color: '#dbe8ff', fontSize: 12, formatter: '{b}\n{d}%' },
            labelLine: { lineStyle: { color: '#3b5f8a' } },
            data: screenData.categorySales
        }]
    })
    chartInstances.value.push(chart)
}

// ---------- 区域排行柱状 ----------
const renderRegionBar = () => {
    const chart = echarts.init(regionBarRef.value)
    chart.setOption({
        grid: { top: 24, right: 30, bottom: 24, left: 70 },
        xAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            splitLine: { lineStyle: { color: 'rgba(59,95,138,0.2)' } },
            axisLabel: { color: '#b7cef0' }
        },
        yAxis: {
            type: 'category',
            inverse: true,
            data: screenData.regionRank.map(i => i.name),
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            axisTick: { show: false },
            axisLabel: { color: '#dbe8ff', fontSize: 13 }
        },
        tooltip: { trigger: 'axis' },
        series: [{
            type: 'bar',
            data: screenData.regionRank.map(i => i.value),
            barWidth: 12,
            itemStyle: {
                borderRadius: [0, 6, 6, 0],
                color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                    { offset: 0, color: '#2288d9' },
                    { offset: 1, color: '#40c9ff' }
                ])
            },
            label: { show: true, position: 'right', color: '#40c9ff', fontWeight: 'bold' }
        }]
    })
    chartInstances.value.push(chart)
}

// ---------- 用户分布环形 ----------
const renderUserPie = () => {
    const chart = echarts.init(userPieRef.value)
    chart.setOption({
        tooltip: { trigger: 'item', formatter: '{b}: {c}%' },
        legend: {
            orient: 'vertical',
            right: 20,
            top: 'center',
            textStyle: { color: '#b7cef0', fontSize: 13 },
            itemWidth: 10, itemHeight: 10
        },
        color: ['#40c9ff', '#36f097', '#fbc02d'],
        series: [{
            type: 'pie',
            radius: ['55%', '78%'],
            center: ['32%', '50%'],
            label: {
                show: true,
                position: 'center',
                formatter: '用户\n分布',
                fontSize: 18,
                color: '#40c9ff',
                fontWeight: 'bold'
            },
            itemStyle: {
                borderRadius: 6,
                borderColor: '#0a1d32',
                borderWidth: 3
            },
            data: screenData.userDistribution
        }]
    })
    chartInstances.value.push(chart)
}

// ---------- 销售趋势折线 ----------
const renderTrendLine = () => {
    const chart = echarts.init(trendLineRef.value)
    const t = screenData.salesTrend
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { top: 0, right: 20, textStyle: { color: '#b7cef0' } },
        grid: { top: 40, left: 50, right: 40, bottom: 30 },
        xAxis: {
            type: 'category',
            data: t.days,
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            axisLabel: { color: '#dbe8ff' }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            splitLine: { lineStyle: { color: 'rgba(59,95,138,0.2)' } },
            axisLabel: { color: '#b7cef0' }
        },
        series: [
            {
                name: '实际销售',
                type: 'line',
                smooth: true,
                data: t.real,
                symbolSize: 8,
                lineStyle: { width: 3, color: '#40c9ff' },
                itemStyle: { color: '#40c9ff' },
                areaStyle: {
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: 'rgba(64,201,255,0.6)' },
                        { offset: 1, color: 'rgba(64,201,255,0)' }
                    ])
                }
            },
            {
                name: '计划销售',
                type: 'line',
                smooth: true,
                data: t.plan,
                symbolSize: 6,
                lineStyle: { width: 2, color: '#36f097', type: 'dashed' },
                itemStyle: { color: '#36f097' }
            }
        ]
    })
    chartInstances.value.push(chart)
}

// ---------- 24小时访客/订单 ----------
const renderHourly = () => {
    const chart = echarts.init(hourlyRef.value)
    const h = screenData.hourly
    chart.setOption({
        tooltip: { trigger: 'axis' },
        legend: { top: 0, right: 20, textStyle: { color: '#b7cef0' } },
        grid: { top: 40, left: 50, right: 60, bottom: 30 },
        xAxis: {
            type: 'category',
            data: h.hours.map(i => i + ':00'),
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            axisLabel: { color: '#dbe8ff' }
        },
        yAxis: [
            {
                type: 'value', name: '访客', nameTextStyle: { color: '#40c9ff' },
                axisLine: { lineStyle: { color: '#3b5f8a' } },
                splitLine: { lineStyle: { color: 'rgba(59,95,138,0.2)' } },
                axisLabel: { color: '#b7cef0' }
            },
            {
                type: 'value', name: '订单', nameTextStyle: { color: '#fbc02d' },
                axisLine: { lineStyle: { color: '#3b5f8a' } },
                splitLine: { show: false },
                axisLabel: { color: '#b7cef0' }
            }
        ],
        series: [
            {
                name: '访客', type: 'bar', data: h.visits, barWidth: 14,
                itemStyle: {
                    borderRadius: [4, 4, 0, 0],
                    color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                        { offset: 0, color: '#40c9ff' }, { offset: 1, color: '#2288d9' }
                    ])
                }
            },
            {
                name: '订单', type: 'line', yAxisIndex: 1, data: h.orders,
                smooth: true, symbolSize: 7,
                lineStyle: { width: 3, color: '#fbc02d' },
                itemStyle: { color: '#fbc02d' }
            }
        ]
    })
    chartInstances.value.push(chart)
}

// ---------- 雷达图 ----------
const renderRadar = () => {
    const chart = echarts.init(radarRef.value)
    chart.setOption({
        tooltip: {},
        legend: { bottom: 0, textStyle: { color: '#b7cef0' } },
        radar: {
            indicator: screenData.radarIndicators,
            center: ['50%', '48%'],
            radius: '62%',
            axisName: { color: '#dbe8ff', fontSize: 12 },
            splitArea: { areaStyle: { color: ['rgba(64,201,255,0.04)', 'rgba(64,201,255,0.08)'] } },
            axisLine: { lineStyle: { color: '#3b5f8a' } },
            splitLine: { lineStyle: { color: '#3b5f8a' } }
        },
        series: [{
            type: 'radar',
            data: [
                {
                    name: '本月', value: screenData.radarData[0].value,
                    lineStyle: { color: '#40c9ff', width: 2 },
                    itemStyle: { color: '#40c9ff' },
                    areaStyle: { color: 'rgba(64,201,255,0.3)' }
                },
                {
                    name: '上月', value: screenData.radarData[1].value,
                    lineStyle: { color: '#36f097', width: 2 },
                    itemStyle: { color: '#36f097' },
                    areaStyle: { color: 'rgba(54,240,151,0.2)' }
                }
            ]
        }]
    })
    chartInstances.value.push(chart)
}

// ---------- 仪表盘 ----------
const renderGauge = () => {
    const chart = echarts.init(gaugeRef.value)
    chart.setOption({
        series: [{
            type: 'gauge',
            center: ['50%', '58%'],
            radius: '85%',
            min: 0, max: 100,
            splitNumber: 5,
            progress: { show: true, width: 14 },
            axisLine: {
                lineStyle: {
                    width: 14,
                    color: [
                        [0.6, '#36f097'],
                        [0.85, '#fbc02d'],
                        [1, '#ff7675']
                    ]
                }
            },
            pointer: { itemStyle: { color: '#40c9ff' }, width: 4, length: '60%' },
            axisTick: { distance: -22, length: 6, lineStyle: { color: '#3b5f8a' } },
            splitLine: { distance: -24, length: 12, lineStyle: { color: '#dbe8ff', width: 2 } },
            axisLabel: { color: '#b7cef0', distance: -44, fontSize: 11 },
            detail: {
                valueAnimation: true,
                fontSize: 32,
                fontWeight: 'bold',
                color: '#40c9ff',
                formatter: '{value}%',
                offsetCenter: [0, '70%']
            },
            title: { show: true, offsetCenter: [0, '-15%'], fontSize: 14, color: '#b7cef0' },
            data: [{ value: 87.3, name: '当前使用率' }]
        }]
    })
    chartInstances.value.push(chart)
}

// ============ 初始化 ============
const handleResize = () => {
    chartInstances.value.forEach(c => c && c.resize())
}

onMounted(async () => {
    updateTime()
    timeTimer = setInterval(updateTime, 1000)
    await nextTick()
    renderCatPie()
    renderRegionBar()
    renderUserPie()
    renderTrendLine()
    renderHourly()
    renderRadar()
    renderGauge()
    window.addEventListener('resize', handleResize)
})

onBeforeUnmount(() => {
    if (timeTimer) clearInterval(timeTimer)
    chartInstances.value.forEach(c => c && c.dispose())
    window.removeEventListener('resize', handleResize)
})
</script>

<style scoped>
/* ===== 页面根 ===== */
.screen-root {
    width: 100vw;
    height: 100vh;
    background: #0a1d32;
    overflow: hidden;
    position: fixed;
    top: 0;
    left: 0;
    z-index: 2000;
}

.screen-wrap {
    width: 1920px;
    height: 1080px;
    background: radial-gradient(ellipse at center, #0a2540 0%, #050d1a 100%);
    color: #dbe8ff;
    font-family: "Microsoft YaHei", "Source Han Sans SC", sans-serif;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    box-sizing: border-box;
    padding: 12px 20px 20px;
}

/* ===== 顶部 ===== */
.screen-header {
    height: 80px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    flex-shrink: 0;
}

.deco-8-l,
.deco-8-r {
    width: 440px;
    height: 50px;
}

.header-center {
    flex: 1;
    text-align: center;
    position: relative;
}

.deco-5 {
    position: absolute;
    top: 68px;
    left: 50%;
    transform: translateX(-50%);
    width: 360px;
    height: 14px;
}

.header-title {
    font-size: 38px;
    font-weight: 800;
    margin: 0;
    letter-spacing: 8px;
    background: linear-gradient(90deg, #40c9ff, #ffffff, #40c9ff);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: 0 0 18px rgba(64, 201, 255, 0.3);
}

.header-sub {
    margin-top: 6px;
    color: #b7cef0;
    font-size: 14px;
    letter-spacing: 2px;
}

.header-sub .divide {
    margin: 0 10px;
    color: #2288d9;
}

/* ===== 主体 ===== */
.screen-body {
    flex: 1;
    display: flex;
    gap: 16px;
    overflow: hidden;
    margin-top: 8px;
}

.col {
    display: flex;
    flex-direction: column;
    gap: 16px;
    height: 100%;
    overflow: hidden;
}

.col-left,
.col-right {
    width: 440px;
    flex-shrink: 0;
}

.col-center {
    flex: 1;
}

/* ===== 面板 ===== */
.panel {
    flex: 1;
    min-height: 0;
    overflow: hidden;
}

.panel-inner {
    width: 100%;
    height: 100%;
    padding: 16px 18px 8px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
}

.panel-title {
    font-size: 16px;
    font-weight: 700;
    color: #dbe8ff;
    letter-spacing: 2px;
    padding-left: 14px;
    position: relative;
    margin-bottom: 6px;
    flex-shrink: 0;
}

.panel-title::before {
    content: '';
    position: absolute;
    left: 0;
    top: 3px;
    width: 4px;
    height: 16px;
    background: linear-gradient(to bottom, #40c9ff, #2288d9);
    border-radius: 2px;
}

.deco-3 {
    width: 160px;
    height: 14px;
    display: inline-block;
    vertical-align: middle;
    margin-left: 10px;
}

.panel-chart {
    flex: 1;
    width: 100%;
    min-height: 0;
}

.panel-chart.big {
    min-height: 0;
}

.board-wrap {
    padding-top: 4px;
}

/* ===== 核心指标卡片 ===== */
.metric-grid {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 10px;
    height: 130px;
    flex-shrink: 0;
}

.metric-card {
    height: 100%;
}

.metric-inner {
    height: 100%;
    padding: 14px 10px;
    box-sizing: border-box;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.metric-label {
    font-size: 13px;
    color: #b7cef0;
    letter-spacing: 1px;
}

.metric-value {
    font-size: 28px;
    font-weight: 800;
    line-height: 1;
}

.metric-trend {
    font-size: 12px;
    color: #b7cef0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0 4px;
}

.metric-trend.up span:last-child {
    color: #36f097;
}

.metric-trend.down span:last-child {
    color: #ff7675;
}

.center-panel {
    flex: 1;
}
</style>
