<template>
    <div class="page-container">
        <!-- 计数器卡片 -->
        <div class="card counter-card">
            <h1 class="title">119anyang</h1>
            <h2 class="counter">{{ count }}</h2>
            <div class="button-group">
                <button class="btn btn-add" @click="increment">+</button>
                <button class="btn btn-reduce" @click="decrement">-</button>
            </div>
        </div>

        <!-- 数组展示卡片 -->
        <div class="card array-card">
            <h3 class="array-title">数组数据</h3>
            <ul class="array-list">
                <li v-for="(item, index) in dataList.items" :key="index" class="array-item">
                    {{ item }}
                </li>
            </ul>
        </div>
    </div>
</template>

<script setup>
/**
 * AnRef 组件
 * 使用 Vue 组合式 API 实现
 * 功能：计数器 + 响应式数组展示
 */
import { ref, reactive } from 'vue'

// 计数器 - 使用 ref 定义响应式数据
const count = ref(0)

/**
 * 增加计数
 */
const increment = () => {
    count.value++
}

/**
 * 减少计数
 */
const decrement = () => {
    count.value--
}

// 使用 reactive 定义响应式数组对象
const dataList = reactive({
    items: ['Vue3', '组合式API', 'ref', 'reactive', '响应式数据']
})
</script>

<style>
/* 页面背景 - 全局生效 */
body {
    margin: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
}
</style>

<style scoped>
/* 页面容器 */
.page-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 30px;
    padding: 40px 20px;
    max-width: 500px;
    margin: 0 auto;
}

/* 卡片通用样式 */
.card {
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
    text-align: center;
}

/* 标题样式 */
.title {
    color: #11998e;
    font-size: 32px;
    margin-bottom: 20px;
    font-weight: bold;
}

/* 计数器显示 */
.counter {
    font-size: 56px;
    color: #2c3e50;
    margin: 30px 0;
    font-weight: bold;
}

/* 按钮组 */
.button-group {
    display: flex;
    justify-content: center;
    gap: 25px;
}

/* 按钮样式 */
.btn {
    width: 70px;
    height: 70px;
    font-size: 28px;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}

.btn-add {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
    color: white;
}

.btn-add:hover {
    transform: scale(1.1) rotate(5deg);
    box-shadow: 0 8px 20px rgba(17, 153, 142, 0.4);
}

.btn-reduce {
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a5a 100%);
    color: white;
}

.btn-reduce:hover {
    transform: scale(1.1) rotate(-5deg);
    box-shadow: 0 8px 20px rgba(255, 107, 107, 0.4);
}

/* 数组卡片样式 */
.array-card {
    padding: 30px 40px;
}

.array-title {
    color: #11998e;
    font-size: 24px;
    margin-bottom: 20px;
    font-weight: 600;
}

/* 数组列表 */
.array-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 12px;
}

/* 数组项 */
.array-item {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 14px;
    font-weight: 500;
    box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
    transition: transform 0.2s ease;
}

.array-item:hover {
    transform: translateY(-3px);
}
</style>
