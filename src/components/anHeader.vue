<template>
    <!-- 119安扬 - 网站头部组件 -->
    <header class="an-header">
        <div class="an-header-container">
            <!-- Logo区域 -->
            <div class="an-logo">
                <span class="an-logo-icon">🎨</span>
                <h1 class="an-logo-text">119安扬 - 作品展示</h1>
            </div>

            <!-- 导航菜单 -->
            <nav class="an-nav">
                <router-link to="/" class="an-nav-link" exact>首页</router-link>
                <router-link to="/page2" class="an-nav-link">作品</router-link>
                <router-link to="/page3" class="an-nav-link">关于</router-link>
            </nav>

            <!-- 右侧信息 -->
            <div class="an-header-info">
                <span class="an-tag">Vue3 + Vite</span>
            </div>
        </div>
    </header>
</template>

<script setup>
/**
 * anHeader 头部组件
 * 119安扬作品展示网站头部
 * 使用 Vue3 组合式 API
 */
</script>

<style scoped>
/* 头部容器 */
.an-header {
    width: 100%;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    position: sticky;
    top: 0;
    z-index: 1000;
}

/* 头部内容区 */
.an-header-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

/* Logo区域 */
.an-logo {
    display: flex;
    align-items: center;
    gap: 12px;
}

.an-logo-icon {
    font-size: 32px;
}

.an-logo-text {
    color: white;
    font-size: 22px;
    font-weight: 700;
    margin: 0;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

/* 导航菜单 */
.an-nav {
    display: flex;
    gap: 10px;
}

.an-nav-link {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    padding: 10px 20px;
    border-radius: 25px;
    font-size: 15px;
    font-weight: 500;
    transition: all 0.3s ease;
    background: rgba(255, 255, 255, 0.1);
}

.an-nav-link:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-2px);
}

.an-nav-link.router-link-active {
    background: rgba(255, 255, 255, 0.35);
    color: white;
    font-weight: 600;
}

/* 右侧信息 */
.an-header-info {
    display: flex;
    align-items: center;
    gap: 15px;
}

.an-tag {
    padding: 6px 14px;
    background: rgba(255, 255, 255, 0.2);
    color: white;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 500;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-header-container {
        height: 60px;
        padding: 0 15px;
    }

    .an-logo-text {
        font-size: 16px;
    }

    .an-nav {
        gap: 5px;
    }

    .an-nav-link {
        padding: 8px 14px;
        font-size: 13px;
    }

    .an-tag {
        display: none;
    }
}
</style>
