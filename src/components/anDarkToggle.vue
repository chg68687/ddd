<template>
    <!-- 119安扬 - 暗黑模式切换按钮组件 -->
    <button
        class="an-dark-toggle"
        :class="{ 'an-dark-active': isDark }"
        @click="toggleDark"
        :title="isDark ? '切换到白天模式' : '切换到黑夜模式'"
    >
        <!-- 轨道 -->
        <span class="an-toggle-track">
            <!-- 滑块 -->
            <span class="an-toggle-thumb">
                <span class="an-toggle-icon">{{ isDark ? '🌙' : '☀️' }}</span>
            </span>
            <!-- 文字 -->
            <span class="an-toggle-label-on">黑夜</span>
            <span class="an-toggle-label-off">白天</span>
        </span>
    </button>
</template>

<script setup>
/**
 * anDarkToggle 暗黑模式切换按钮组件
 * 119安扬 - 全局暗黑/白天模式切换
 * 使用 Vue3 组合式 API + localStorage 持久化
 */
import { ref, watch, onMounted } from 'vue'

// 当前是否是暗黑模式
const isDark = ref(false)

/** 将暗黑类应用到 html 根元素 */
const applyDark = (dark) => {
    if (dark) {
        document.documentElement.setAttribute('data-an-theme', 'dark')
    } else {
        document.documentElement.removeAttribute('data-an-theme')
    }
}

/** 切换暗黑模式 */
const toggleDark = () => {
    isDark.value = !isDark.value
    localStorage.setItem('an-dark-mode', isDark.value ? '1' : '0')
}

// 监听变化，同步到 DOM
watch(isDark, applyDark)

// 初始化：读取 localStorage 中保存的模式
onMounted(() => {
    const saved = localStorage.getItem('an-dark-mode')
    isDark.value = saved === '1'
    applyDark(isDark.value)
})
</script>

<style scoped>
/* 按钮整体 */
.an-dark-toggle {
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    outline: none;
}

/* 轨道 */
.an-toggle-track {
    display: flex;
    align-items: center;
    width: 110px;
    height: 40px;
    border-radius: 999px;
    background: linear-gradient(135deg, #ffd700, #ff8c00);
    box-shadow: 0 4px 15px rgba(255, 193, 7, 0.4);
    position: relative;
    transition: background 0.4s ease, box-shadow 0.4s ease;
    overflow: hidden;
    padding: 0 8px;
    box-sizing: border-box;
}

/* 暗黑模式下轨道颜色 */
.an-dark-active .an-toggle-track {
    background: linear-gradient(135deg, #1a1a3e, #4a4a8a);
    box-shadow: 0 4px 15px rgba(100, 100, 255, 0.4);
}

/* 滑块 */
.an-toggle-thumb {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: white;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25);
    position: absolute;
    left: 4px;
    transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
    z-index: 2;
}

/* 暗黑模式下滑块右移 */
.an-dark-active .an-toggle-thumb {
    transform: translateX(70px);
}

/* 图标 */
.an-toggle-icon {
    font-size: 16px;
    line-height: 1;
    transition: transform 0.4s ease;
}

/* 文字标签 */
.an-toggle-label-on,
.an-toggle-label-off {
    font-size: 12px;
    font-weight: 700;
    color: white;
    position: absolute;
    transition: opacity 0.3s ease;
    letter-spacing: 0.5px;
}

/* 白天：显示"白天"在右边 */
.an-toggle-label-on  { left: 14px;  opacity: 0; }
.an-toggle-label-off { right: 12px; opacity: 1; }

/* 暗黑：显示"黑夜"在左边 */
.an-dark-active .an-toggle-label-on  { opacity: 1; }
.an-dark-active .an-toggle-label-off { opacity: 0; }
</style>
