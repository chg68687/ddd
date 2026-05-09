<template>
    <!-- 组件根容器 -->
    <div class="counter-container">
        <!-- 页面标题 -->
        <h1 class="title">Anyang23001010119</h1>
        <!-- 计数器显示区域 -->
        <h2 class="counter">{{ message }}</h2>
        <!-- 操作按钮区域：提供增加和减少计数功能 -->
        <div class="button-group">
            <button class="btn btn-add" @click="add">+</button>
            <button class="btn btn-reduce" @click="reduce">-</button>
        </div>
    </div>
</template>

<script>
/**
 * Anfirst 计数器组件
 * 使用 Vue 选项式 API 实现
 * 功能：简单的数字计数器，支持增加和减少操作
 */
export default {
    // 组件名称
    name: 'Anfirst',

    /**
     * 数据定义
     * @returns {Object} 返回组件的响应式数据对象
     */
    data() {
        return {
            // 计数器数值，初始值为 0
            message: 0
        }
    },

    /**
     * 方法定义
     */
    methods: {
        /**
         * 增加计数
         * 每次调用将 message 值加 1
         */
        add() {
            this.message++
        },

        /**
         * 减少计数
         * 每次调用将 message 值减 1
         */
        reduce() {
            this.message--
        }
    }
}
</script>

<style>
/* 页面背景样式 - 全局生效 */
body {
    margin: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>

<style scoped>
/* 组件根容器样式 - 卡片式设计 */
.counter-container {
    text-align: center;
    padding: 50px;
    max-width: 400px;
    margin: 80px auto;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
    backdrop-filter: blur(10px);
}

/* 标题样式 */
.title {
    color: #e74c3c;
    font-size: 32px;
    margin-bottom: 20px;
}

/* 计数器显示样式 */
.counter {
    font-size: 48px;
    color: #2c3e50;
    margin: 30px 0;
    font-weight: bold;
}

/* 按钮组容器 */
.button-group {
    display: flex;
    justify-content: center;
    gap: 20px;
}

/* 按钮基础样式 */
.btn {
    width: 60px;
    height: 60px;
    font-size: 24px;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

/* 增加按钮样式 */
.btn-add {
    background-color: #27ae60;
    color: white;
}

.btn-add:hover {
    background-color: #2ecc71;
    transform: scale(1.1);
}

/* 减少按钮样式 */
.btn-reduce {
    background-color: #e74c3c;
    color: white;
}

.btn-reduce:hover {
    background-color: #c0392b;
    transform: scale(1.1);
}
</style>