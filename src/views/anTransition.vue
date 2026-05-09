<template>
    <!-- 119安扬 - Vue Transition 动画演示 -->
    <div class="an-transition-page">
        <!-- 页面标题 -->
        <header class="an-page-header">
            <h1 class="an-page-title">119安扬 - Vue Transition 动画演示</h1>
            <p class="an-page-subtitle">transition 与 transition-group 综合展示</p>
        </header>

        <main class="an-main-content">

            <!-- Section 1: transition 淡入淡出 -->
            <section class="an-section">
                <h2 class="an-section-title">① transition - 淡入淡出</h2>
                <div class="an-demo-area">
                    <button class="an-ctrl-btn" @click="showFade = !showFade">
                        {{ showFade ? '隐藏' : '显示' }}
                    </button>
                    <transition name="an-fade">
                        <div v-if="showFade" class="an-demo-box an-box-blue">
                            淡入淡出效果
                        </div>
                    </transition>
                </div>
            </section>

            <!-- Section 2: transition 滑动 -->
            <section class="an-section">
                <h2 class="an-section-title">② transition - 滑动效果</h2>
                <div class="an-demo-area">
                    <button class="an-ctrl-btn" @click="showSlide = !showSlide">
                        {{ showSlide ? '隐藏' : '显示' }}
                    </button>
                    <transition name="an-slide">
                        <div v-if="showSlide" class="an-demo-box an-box-purple">
                            从左滑入效果
                        </div>
                    </transition>
                </div>
            </section>

            <!-- Section 3: transition 结合 animate.css -->
            <section class="an-section">
                <h2 class="an-section-title">③ transition - 结合 animate.css</h2>
                <div class="an-demo-area">
                    <button class="an-ctrl-btn" @click="showAnimate = !showAnimate">
                        {{ showAnimate ? '隐藏' : '显示' }}
                    </button>
                    <transition
                        enter-active-class="animate__animated animate__bounceIn"
                        leave-active-class="animate__animated animate__bounceOut"
                    >
                        <div v-if="showAnimate" class="an-demo-box an-box-green">
                            bounce 弹入弹出！
                        </div>
                    </transition>
                </div>
            </section>

            <!-- Section 4: transition-group 列表动画 -->
            <section class="an-section">
                <h2 class="an-section-title">④ transition-group - 列表增删动画</h2>
                <div class="an-demo-area">
                    <div class="an-list-controls">
                        <button class="an-ctrl-btn an-btn-add" @click="addItem">添加项目</button>
                        <button class="an-ctrl-btn an-btn-clear" @click="clearItems">清空</button>
                    </div>
                    <transition-group name="an-list" tag="ul" class="an-list">
                        <li
                            v-for="item in listItems"
                            :key="item.id"
                            class="an-list-item"
                        >
                            <span>{{ item.text }}</span>
                            <button class="an-remove-btn" @click="removeItem(item.id)">×</button>
                        </li>
                    </transition-group>
                </div>
            </section>

            <!-- Section 5: transition-group 打乱排序 -->
            <section class="an-section">
                <h2 class="an-section-title">⑤ transition-group - 排序位移动画（FLIP）</h2>
                <div class="an-demo-area">
                    <button class="an-ctrl-btn" @click="shuffleItems">打乱顺序</button>
                    <transition-group name="an-shuffle" tag="div" class="an-shuffle-container">
                        <div
                            v-for="num in shuffleList"
                            :key="num"
                            class="an-shuffle-item"
                        >
                            {{ num }}
                        </div>
                    </transition-group>
                </div>
            </section>

        </main>
    </div>
</template>

<script setup>
/**
 * anTransition 动画演示组件
 * 119安扬 - Vue Transition 与 Transition-Group 演示
 * 使用 Vue3 组合式 API
 */
import { ref } from 'vue'

// Section1: 淡入淡出
const showFade = ref(true)

// Section2: 滑动
const showSlide = ref(true)

// Section3: animate.css
const showAnimate = ref(true)

// Section4: 列表增删
const listCounter = ref(4)
const listItems = ref([
    { id: 1, text: '列表项目 1' },
    { id: 2, text: '列表项目 2' },
    { id: 3, text: '列表项目 3' },
])

/** 添加列表项 */
const addItem = () => {
    listCounter.value++
    listItems.value.push({ id: listCounter.value, text: `列表项目 ${listCounter.value}` })
}

/** 删除指定列表项 */
const removeItem = (id) => {
    const index = listItems.value.findIndex(item => item.id === id)
    if (index !== -1) listItems.value.splice(index, 1)
}

/** 清空列表 */
const clearItems = () => {
    listItems.value = []
}

// Section5: 打乱排序 FLIP
const shuffleList = ref([1, 2, 3, 4, 5, 6, 7, 8, 9])

/** 随机打乱数组 */
const shuffleItems = () => {
    shuffleList.value = [...shuffleList.value].sort(() => Math.random() - 0.5)
}
</script>

<style scoped>
/* 页面容器 */
.an-transition-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    padding-bottom: 60px;
}

/* 页面头部 */
.an-page-header {
    text-align: center;
    padding: 60px 20px 40px;
}

.an-page-title {
    color: white;
    font-size: 36px;
    font-weight: 700;
    margin: 0 0 15px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}

.an-page-subtitle {
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
    margin: 0;
}

/* 主内容区域 */
.an-main-content {
    max-width: 900px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    flex-direction: column;
    gap: 30px;
}

/* 每个演示区块 */
.an-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
}

.an-section-title {
    font-size: 20px;
    font-weight: 700;
    color: #333;
    margin: 0 0 20px 0;
    border-left: 4px solid #667eea;
    padding-left: 12px;
}

/* 演示区域 */
.an-demo-area {
    display: flex;
    align-items: flex-start;
    gap: 25px;
    flex-wrap: wrap;
    min-height: 80px;
}

/* 控制按钮 */
.an-ctrl-btn {
    padding: 12px 28px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    flex-shrink: 0;
}

.an-ctrl-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(102, 126, 234, 0.4);
}

.an-btn-add {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}

.an-btn-clear {
    background: linear-gradient(135deg, #e74c3c 0%, #c0392b 100%);
}

/* 演示盒子 */
.an-demo-box {
    padding: 20px 35px;
    border-radius: 12px;
    color: white;
    font-size: 16px;
    font-weight: 600;
}

.an-box-blue   { background: linear-gradient(135deg, #2980b9, #3498db); }
.an-box-purple { background: linear-gradient(135deg, #764ba2, #667eea); }
.an-box-green  { background: linear-gradient(135deg, #11998e, #38ef7d); }

/* ---- Transition: 淡入淡出 ---- */
.an-fade-enter-active,
.an-fade-leave-active {
    transition: opacity 0.5s ease;
}
.an-fade-enter-from,
.an-fade-leave-to {
    opacity: 0;
}

/* ---- Transition: 滑动 ---- */
.an-slide-enter-active,
.an-slide-leave-active {
    transition: all 0.5s ease;
}
.an-slide-enter-from {
    transform: translateX(-80px);
    opacity: 0;
}
.an-slide-leave-to {
    transform: translateX(80px);
    opacity: 0;
}

/* ---- Transition-Group: 列表增删 ---- */
.an-list-controls {
    display: flex;
    gap: 12px;
    flex-shrink: 0;
}

.an-list {
    list-style: none;
    padding: 0;
    margin: 0;
    flex: 1;
    min-width: 200px;
}

.an-list-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 16px;
    background: #f0f2ff;
    border-radius: 10px;
    margin-bottom: 8px;
    font-size: 15px;
    color: #333;
}

.an-remove-btn {
    width: 26px;
    height: 26px;
    background: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    transition: background 0.2s;
}
.an-remove-btn:hover { background: #c0392b; }

.an-list-enter-active,
.an-list-leave-active {
    transition: all 0.4s ease;
}
.an-list-enter-from {
    opacity: 0;
    transform: translateX(-40px);
}
.an-list-leave-to {
    opacity: 0;
    transform: translateX(40px);
}
/* 列表移位过渡 */
.an-list-move {
    transition: transform 0.4s ease;
}

/* ---- Transition-Group: 打乱 FLIP ---- */
.an-shuffle-container {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 10px;
}

.an-shuffle-item {
    width: 56px;
    height: 56px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 22px;
    font-weight: 700;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.35);
}

.an-shuffle-move {
    transition: transform 0.5s ease;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-page-title { font-size: 26px; }
    .an-section { padding: 20px; }
    .an-demo-area { flex-direction: column; gap: 15px; }
}
</style>
