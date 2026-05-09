<template>
    <div class="todo-page">
        <!-- 页面标题 -->
        <header class="header">
            <h1 class="main-title">119安扬 - Todo清单</h1>
            <p class="subtitle">高效管理您的每日任务</p>
        </header>

        <!-- 添加任务区域 -->
        <section class="add-todo-section">
            <div class="input-wrapper">
                <input
                    v-model="newTodoText"
                    type="text"
                    class="todo-input"
                    placeholder="输入任务内容，按 Enter 添加..."
                    @keyup.enter="addTodo"
                />
                <button class="add-btn" @click="addTodo">添加</button>
            </div>
            <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        </section>

        <!-- 筛选按钮 -->
        <section class="filter-section">
            <button
                v-for="filter in filters"
                :key="filter.value"
                :class="['filter-btn', { active: currentFilter === filter.value }]"
                @click="currentFilter = filter.value"
            >
                {{ filter.label }}
                <span class="count-badge">{{ filter.count }}</span>
            </button>
        </section>

        <!-- 任务列表 -->
        <section class="todo-list-section">
            <div v-if="filteredTodos.length === 0" class="empty-state">
                <p class="empty-text">{{ emptyText }}</p>
            </div>

            <ul v-else class="todo-list">
                <li
                    v-for="todo in filteredTodos"
                    :key="todo.id"
                    :class="['todo-item', { completed: todo.completed, deleted: todo.deleted }]"
                >
                    <label class="checkbox-wrapper">
                        <input
                            type="checkbox"
                            :checked="todo.completed"
                            @change="toggleTodo(todo)"
                            :disabled="todo.deleted"
                        />
                        <span class="checkmark"></span>
                    </label>

                    <span class="todo-text">{{ todo.text }}</span>

                    <div class="todo-actions">
                        <span class="todo-date">{{ formatDate(todo.createdAt) }}</span>
                        <button
                            v-if="!todo.deleted"
                            class="delete-btn"
                            @click="deleteTodo(todo)"
                            title="删除"
                        >
                            🗑️
                        </button>
                        <button
                            v-else
                            class="restore-btn"
                            @click="restoreTodo(todo)"
                            title="恢复"
                        >
                            ↩️
                        </button>
                    </div>
                </li>
            </ul>
        </section>

        <!-- 统计信息 -->
        <section class="stats-section">
            <div class="stat-item">
                <span class="stat-label">总任务</span>
                <span class="stat-value">{{ totalCount }}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">已完成</span>
                <span class="stat-value completed">{{ completedCount }}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">未完成</span>
                <span class="stat-value pending">{{ pendingCount }}</span>
            </div>
            <div class="stat-item">
                <span class="stat-label">已删除</span>
                <span class="stat-value deleted">{{ deletedCount }}</span>
            </div>
        </section>
    </div>
</template>

<script setup>
/**
 * AnTodo Todo清单组件
 * 使用 Vue 组合式 API 实现
 * 功能：任务增删改、键盘支持、计算属性筛选、本地存储
 */
import { ref, computed, onMounted, watch } from 'vue'

// 任务类型定义
/**
 * @typedef {Object} Todo
 * @property {number} id - 任务ID
 * @property {string} text - 任务内容
 * @property {boolean} completed - 是否完成
 * @property {boolean} deleted - 是否删除
 * @property {number} createdAt - 创建时间戳
 */

// 响应式数据
const todos = ref([])
const newTodoText = ref('')
const errorMsg = ref('')
const currentFilter = ref('all')

// 从 localStorage 加载数据
const loadFromStorage = () => {
    const stored = localStorage.getItem('annav_todos')
    if (stored) {
        todos.value = JSON.parse(stored)
    }
}

// 保存到 localStorage
const saveToStorage = () => {
    localStorage.setItem('annav_todos', JSON.stringify(todos.value))
}

// 监听数据变化自动保存
watch(todos, saveToStorage, { deep: true })

/**
 * 添加新任务
 * 支持键盘 Enter 键
 */
const addTodo = () => {
    errorMsg.value = ''
    const text = newTodoText.value.trim()

    if (!text) {
        errorMsg.value = '请输入任务内容'
        return
    }

    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false,
        deleted: false,
        createdAt: Date.now()
    }

    todos.value.unshift(newTodo)
    newTodoText.value = ''
}

/**
 * 切换任务完成状态
 * @param {Todo} todo - 任务对象
 */
const toggleTodo = (todo) => {
    if (!todo.deleted) {
        todo.completed = !todo.completed
    }
}

/**
 * 删除任务（软删除）
 * @param {Todo} todo - 任务对象
 */
const deleteTodo = (todo) => {
    todo.deleted = true
}

/**
 * 恢复已删除任务
 * @param {Todo} todo - 任务对象
 */
const restoreTodo = (todo) => {
    todo.deleted = false
}

/**
 * 计算属性：筛选后的任务列表
 */
const filteredTodos = computed(() => {
    switch (currentFilter.value) {
        case 'active':
            return todos.value.filter(t => !t.completed && !t.deleted)
        case 'completed':
            return todos.value.filter(t => t.completed && !t.deleted)
        case 'deleted':
            return todos.value.filter(t => t.deleted)
        default:
            return todos.value.filter(t => !t.deleted)
    }
})

/**
 * 计算属性：各状态任务数量
 */
const totalCount = computed(() => todos.value.filter(t => !t.deleted).length)
const completedCount = computed(() => todos.value.filter(t => t.completed && !t.deleted).length)
const pendingCount = computed(() => todos.value.filter(t => !t.completed && !t.deleted).length)
const deletedCount = computed(() => todos.value.filter(t => t.deleted).length)

/**
 * 计算属性：筛选按钮配置
 */
const filters = computed(() => [
    { value: 'all', label: '全部', count: totalCount.value },
    { value: 'active', label: '未完成', count: pendingCount.value },
    { value: 'completed', label: '已完成', count: completedCount.value },
    { value: 'deleted', label: '已删除', count: deletedCount.value }
])

/**
 * 计算属性：空状态提示文字
 */
const emptyText = computed(() => {
    switch (currentFilter.value) {
        case 'active':
            return '暂无未完成任务'
        case 'completed':
            return '暂无已完成任务'
        case 'deleted':
            return '回收站为空'
        default:
            return '暂无任务，添加一个吧！'
    }
})

/**
 * 格式化日期
 * @param {number} timestamp - 时间戳
 * @returns {string} 格式化后的日期字符串
 */
const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return `${date.getMonth() + 1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2, '0')}`
}

// 组件挂载时加载数据
onMounted(() => {
    loadFromStorage()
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
.todo-page {
    max-width: 800px;
    margin: 0 auto;
    padding: 40px 20px;
}

/* 页面头部 */
.header {
    text-align: center;
    margin-bottom: 40px;
}

.main-title {
    color: white;
    font-size: 36px;
    margin: 0 0 10px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 16px;
    margin: 0;
}

/* 添加任务区域 */
.add-todo-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 25px;
    margin-bottom: 25px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
}

.input-wrapper {
    display: flex;
    gap: 12px;
}

.todo-input {
    flex: 1;
    padding: 14px 20px;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    font-size: 16px;
    outline: none;
    transition: border-color 0.3s ease;
}

.todo-input:focus {
    border-color: #11998e;
}

.add-btn {
    padding: 14px 30px;
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.add-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(17, 153, 142, 0.4);
}

.error-msg {
    color: #e74c3c;
    font-size: 14px;
    margin: 15px 0 0 0;
    padding: 10px 15px;
    background: #fdeaea;
    border-radius: 8px;
}

/* 筛选按钮区域 */
.filter-section {
    display: flex;
    gap: 12px;
    margin-bottom: 25px;
    flex-wrap: wrap;
}

.filter-btn {
    flex: 1;
    min-width: 100px;
    padding: 12px 20px;
    background: rgba(255, 255, 255, 0.9);
    border: 2px solid transparent;
    border-radius: 12px;
    font-size: 15px;
    font-weight: 500;
    color: #555;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
}

.filter-btn:hover {
    background: white;
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.filter-btn.active {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
    color: white;
    border-color: transparent;
}

.count-badge {
    background: rgba(0, 0, 0, 0.1);
    padding: 2px 10px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
}

.filter-btn.active .count-badge {
    background: rgba(255, 255, 255, 0.3);
}

/* 任务列表区域 */
.todo-list-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 25px;
    margin-bottom: 25px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    min-height: 200px;
}

.empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 150px;
}

.empty-text {
    color: #999;
    font-size: 16px;
}

/* 任务列表 */
.todo-list {
    list-style: none;
    padding: 0;
    margin: 0;
}

.todo-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 18px 20px;
    background: #f8f9fa;
    border-radius: 12px;
    margin-bottom: 12px;
    transition: all 0.3s ease;
}

.todo-item:hover {
    background: #e9ecef;
    transform: translateX(5px);
}

.todo-item.completed {
    background: #d4edda;
}

.todo-item.completed .todo-text {
    text-decoration: line-through;
    color: #28a745;
}

.todo-item.deleted {
    background: #f8d7da;
    opacity: 0.7;
}

.todo-item.deleted .todo-text {
    text-decoration: line-through;
    color: #dc3545;
}

/* 复选框 */
.checkbox-wrapper {
    position: relative;
    width: 24px;
    height: 24px;
    cursor: pointer;
}

.checkbox-wrapper input {
    position: absolute;
    opacity: 0;
    cursor: pointer;
}

.checkmark {
    position: absolute;
    top: 0;
    left: 0;
    width: 24px;
    height: 24px;
    background: white;
    border: 2px solid #ddd;
    border-radius: 6px;
    transition: all 0.3s ease;
}

.checkbox-wrapper:hover .checkmark {
    border-color: #11998e;
}

.checkbox-wrapper input:checked ~ .checkmark {
    background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);
    border-color: transparent;
}

.checkmark::after {
    content: '';
    position: absolute;
    display: none;
    left: 7px;
    top: 3px;
    width: 6px;
    height: 12px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
}

.checkbox-wrapper input:checked ~ .checkmark::after {
    display: block;
}

/* 任务文本 */
.todo-text {
    flex: 1;
    font-size: 16px;
    color: #333;
    word-break: break-all;
}

/* 任务操作区 */
.todo-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}

.todo-date {
    color: #999;
    font-size: 13px;
}

.delete-btn,
.restore-btn {
    padding: 8px 12px;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.3s ease;
    background: transparent;
}

.delete-btn:hover {
    background: #fdeaea;
    transform: scale(1.1);
}

.restore-btn:hover {
    background: #d4edda;
    transform: scale(1.1);
}

/* 统计区域 */
.stats-section {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}

.stat-item {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 16px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s ease;
}

.stat-item:hover {
    transform: translateY(-5px);
}

.stat-label {
    display: block;
    color: #666;
    font-size: 14px;
    margin-bottom: 8px;
}

.stat-value {
    display: block;
    font-size: 28px;
    font-weight: 700;
    color: #333;
}

.stat-value.completed {
    color: #28a745;
}

.stat-value.pending {
    color: #ffc107;
}

.stat-value.deleted {
    color: #dc3545;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .main-title {
        font-size: 28px;
    }

    .input-wrapper {
        flex-direction: column;
    }

    .filter-section {
        justify-content: center;
    }

    .filter-btn {
        min-width: calc(50% - 6px);
    }

    .stats-section {
        grid-template-columns: repeat(2, 1fr);
    }

    .todo-actions {
        flex-direction: column;
        gap: 5px;
    }

    .todo-date {
        display: none;
    }
}
</style>
