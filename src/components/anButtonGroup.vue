<template>
    <!-- 119安扬 - 按钮组组件 -->
    <div class="an-button-group">
        <button
            v-for="(btn, index) in buttons"
            :key="index"
            :class="['an-btn', { 'an-btn-primary': index === 0 }]"
            :style="getButtonStyle(index)"
            @click="handleClick(btn, index)"
        >
            {{ btn.label }}
        </button>
    </div>
</template>

<script setup>
/**
 * anButtonGroup 按钮组组件
 * 119安扬 - 5个按钮，第1个黑体白字，其他随机颜色
 * 使用 Vue3 组合式 API
 */
import { ref } from 'vue'

// 按钮数据
const buttons = ref([
    { label: '首页', action: 'home' },
    { label: '商品', action: 'goods' },
    { label: '购物车', action: 'cart' },
    { label: '订单', action: 'order' },
    { label: '我的', action: 'profile' }
])

// 随机颜色数组（排除黑色和白色）
const randomColors = [
    '#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6',
    '#1abc9c', '#e91e63', '#ff5722', '#795548', '#607d8b',
    '#ff9800', '#4caf50', '#2196f3', '#9c27b0', '#00bcd4'
]

// 获取按钮样式
const getButtonStyle = (index) => {
    if (index === 0) {
        // 第一个按钮：黑体白字
        return {
            backgroundColor: '#000000',
            color: '#ffffff',
            fontWeight: 'bold'
        }
    }
    // 其他按钮：随机颜色
    const color = randomColors[(index - 1) % randomColors.length]
    return {
        backgroundColor: color,
        color: '#ffffff'
    }
}

// 定义 emits
const emit = defineEmits(['click'])

// 处理点击
const handleClick = (btn, index) => {
    emit('click', { button: btn, index })
}
</script>

<style scoped>
/* 按钮组容器 */
.an-button-group {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    justify-content: center;
    padding: 20px;
}

/* 按钮基础样式 */
.an-btn {
    padding: 15px 40px;
    border: none;
    border-radius: 30px;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.an-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.an-btn:active {
    transform: translateY(-1px);
}

/* 主按钮样式（黑体白字） */
.an-btn-primary {
    font-weight: 900;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-button-group {
        gap: 10px;
    }

    .an-btn {
        padding: 12px 25px;
        font-size: 14px;
    }
}
</style>
