<template>
    <div class="nav-page">
        <!-- 页面标题 -->
        <header class="header">
            <h1 class="main-title">119安扬 - 个人导航首页</h1>
            <p class="subtitle">管理您的链接和今日计划</p>
        </header>

        <!-- 添加链接区域 -->
        <section class="add-link-section">
            <h2 class="add-title">添加新链接</h2>
            <div class="add-form">
                <select v-model="newCategory" class="form-select">
                    <option value="aiTools">AI工具</option>
                    <option value="searchEngines">搜索引擎</option>
                    <option value="socialMedia">社交媒体</option>
                </select>
                <input v-model="newName" type="text" class="form-input" placeholder="网站名称" />
                <input v-model="newUrl" type="text" class="form-input" placeholder="网站URL (https://...)" />
                <input v-model="newIcon" type="text" class="form-input icon-input" placeholder="图标 Emoji" maxlength="2" />
                <button class="add-btn" @click="addLink">添加</button>
            </div>
            <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>
        </section>

        <!-- 导航内容 -->
        <main class="nav-content">
            <!-- AI工具分类 -->
            <section class="nav-section">
                <h2 class="section-title">AI工具</h2>
                <div class="link-grid">
                    <a 
                        v-for="(link, index) in aiTools" 
                        :key="link.name"
                        :href="link.url"
                        target="_blank"
                        class="nav-card"
                    >
                        <span class="card-icon">{{ link.icon }}</span>
                        <span class="card-name">{{ link.name }}</span>
                        <button class="delete-btn" @click.prevent="deleteLink('aiTools', index)">×</button>
                    </a>
                </div>
            </section>

            <!-- 搜索引擎分类 -->
            <section class="nav-section">
                <h2 class="section-title">搜索引擎</h2>
                <div class="link-grid">
                    <a 
                        v-for="(link, index) in searchEngines" 
                        :key="link.name"
                        :href="link.url"
                        target="_blank"
                        class="nav-card"
                    >
                        <span class="card-icon">{{ link.icon }}</span>
                        <span class="card-name">{{ link.name }}</span>
                        <button class="delete-btn" @click.prevent="deleteLink('searchEngines', index)">×</button>
                    </a>
                </div>
            </section>

            <!-- 社交媒体分类 -->
            <section class="nav-section">
                <h2 class="section-title">社交媒体</h2>
                <div class="link-grid">
                    <a 
                        v-for="(link, index) in socialMedia" 
                        :key="link.name"
                        :href="link.url"
                        target="_blank"
                        class="nav-card"
                    >
                        <span class="card-icon">{{ link.icon }}</span>
                        <span class="card-name">{{ link.name }}</span>
                        <button class="delete-btn" @click.prevent="deleteLink('socialMedia', index)">×</button>
                    </a>
                </div>
            </section>
        </main>
    </div>
</template>

<script setup>
/**
 * AnNav 个人导航页组件
 * 使用 Vue 组合式 API + TypeScript 实现
 * 功能：分类展示常用网站链接，点击跳转真实网站，支持添加/删除链接并本地存储
 */
import { ref, onMounted, watch } from 'vue'

// 定义链接类型
/**
 * @typedef {Object} NavLink
 * @property {string} name - 网站名称
 * @property {string} url - 网站URL
 * @property {string} icon - 图标/Emoji
 */

// 默认链接数据
const defaultAiTools = [
    { name: '豆包', url: 'https://www.doubao.com', icon: '🤖' },
    { name: 'DeepSeek', url: 'https://www.deepseek.com', icon: '🧠' },
    { name: 'Kimi', url: 'https://kimi.moonshot.cn', icon: '🌙' },
    { name: '文心一言', url: 'https://yiyan.baidu.com', icon: '💬' },
    { name: '智谱清言', url: 'https://chatglm.cn', icon: '🔮' }
]

const defaultSearchEngines = [
    { name: '百度', url: 'https://www.baidu.com', icon: '🔍' },
    { name: 'Google', url: 'https://www.google.com', icon: '🌐' },
    { name: 'Bing', url: 'https://www.bing.com', icon: '🔎' }
]

const defaultSocialMedia = [
    { name: '知乎', url: 'https://www.zhihu.com', icon: '📚' },
    { name: '微博', url: 'https://weibo.com', icon: '📱' },
    { name: 'GitHub', url: 'https://github.com', icon: '💻' }
]

// 响应式链接数据
const aiTools = ref([])
const searchEngines = ref([])
const socialMedia = ref([])

// 添加新链接的表单数据
const newCategory = ref('aiTools')
const newName = ref('')
const newUrl = ref('')
const newIcon = ref('')
const errorMsg = ref('')

// 从 localStorage 加载数据
const loadFromStorage = () => {
    const stored = localStorage.getItem('annav_links')
    if (stored) {
        const data = JSON.parse(stored)
        aiTools.value = data.aiTools || defaultAiTools
        searchEngines.value = data.searchEngines || defaultSearchEngines
        socialMedia.value = data.socialMedia || defaultSocialMedia
    } else {
        aiTools.value = [...defaultAiTools]
        searchEngines.value = [...defaultSearchEngines]
        socialMedia.value = [...defaultSocialMedia]
    }
}

// 保存到 localStorage
const saveToStorage = () => {
    const data = {
        aiTools: aiTools.value,
        searchEngines: searchEngines.value,
        socialMedia: socialMedia.value
    }
    localStorage.setItem('annav_links', JSON.stringify(data))
}

// 添加新链接
const addLink = () => {
    errorMsg.value = ''

    // 验证输入
    if (!newName.value.trim()) {
        errorMsg.value = '请输入网站名称'
        return
    }
    if (!newUrl.value.trim()) {
        errorMsg.value = '请输入网站URL'
        return
    }

    // 验证URL格式
    let url = newUrl.value.trim()
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        url = 'https://' + url
    }

    // 创建新链接
    const newLink = {
        name: newName.value.trim(),
        url: url,
        icon: newIcon.value.trim() || '🔗'
    }

    // 添加到对应分类
    switch (newCategory.value) {
        case 'aiTools':
            aiTools.value.push(newLink)
            break
        case 'searchEngines':
            searchEngines.value.push(newLink)
            break
        case 'socialMedia':
            socialMedia.value.push(newLink)
            break
    }

    // 清空表单
    newName.value = ''
    newUrl.value = ''
    newIcon.value = ''

    // 保存到本地存储
    saveToStorage()
}

// 删除链接
const deleteLink = (category, index) => {
    switch (category) {
        case 'aiTools':
            aiTools.value.splice(index, 1)
            break
        case 'searchEngines':
            searchEngines.value.splice(index, 1)
            break
        case 'socialMedia':
            socialMedia.value.splice(index, 1)
            break
    }
    saveToStorage()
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
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
</style>

<style scoped>
/* 导航页面容器 */
.nav-page {
    min-height: 100vh;
    padding: 40px 20px;
    max-width: 1200px;
    margin: 0 auto;
}

/* 页面头部 */
.header {
    text-align: center;
    margin-bottom: 50px;
}

.main-title {
    color: white;
    font-size: 42px;
    margin: 0 0 15px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
    font-weight: 700;
}

.subtitle {
    color: rgba(255, 255, 255, 0.8);
    font-size: 18px;
    margin: 0;
}

/* 添加链接区域 */
.add-link-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    margin-bottom: 40px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.add-title {
    color: #667eea;
    font-size: 22px;
    margin: 0 0 20px 0;
    font-weight: 600;
}

.add-form {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
    align-items: center;
}

.form-select {
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 14px;
    background: white;
    cursor: pointer;
    outline: none;
    min-width: 120px;
}

.form-select:focus {
    border-color: #667eea;
}

.form-input {
    flex: 1;
    min-width: 150px;
    padding: 12px 15px;
    border: 2px solid #e0e0e0;
    border-radius: 10px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.3s ease;
}

.form-input:focus {
    border-color: #667eea;
}

.icon-input {
    min-width: 80px;
    max-width: 100px;
    text-align: center;
    font-size: 18px;
}

.add-btn {
    padding: 12px 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
}

.add-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(102, 126, 234, 0.4);
}

.error-msg {
    color: #e74c3c;
    font-size: 14px;
    margin: 15px 0 0 0;
    padding: 10px 15px;
    background: #fdeaea;
    border-radius: 8px;
    border-left: 4px solid #e74c3c;
}

/* 导航内容区 */
.nav-content {
    display: flex;
    flex-direction: column;
    gap: 40px;
}

/* 导航分类区块 */
.nav-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

/* 分类标题 */
.section-title {
    color: #667eea;
    font-size: 24px;
    margin: 0 0 25px 0;
    padding-bottom: 15px;
    border-bottom: 3px solid #667eea;
    font-weight: 600;
}

/* 链接网格 */
.link-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
    gap: 20px;
}

/* 导航卡片 */
.nav-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 12px;
    padding: 25px 15px;
    background: white;
    border-radius: 16px;
    text-decoration: none;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    border: 2px solid transparent;
}

.nav-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 15px 40px rgba(102, 126, 234, 0.3);
    border-color: #667eea;
}

/* 卡片图标 */
.card-icon {
    font-size: 36px;
    line-height: 1;
}

/* 卡片名称 */
.card-name {
    color: #333;
    font-size: 16px;
    font-weight: 500;
    text-align: center;
}

.nav-card:hover .card-name {
    color: #667eea;
}

/* 删除按钮 */
.delete-btn {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
    background: #e74c3c;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 14px;
    cursor: pointer;
    opacity: 0;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.nav-card:hover .delete-btn {
    opacity: 1;
}

.delete-btn:hover {
    background: #c0392b;
    transform: scale(1.1);
}

/* 响应式适配 */
@media (max-width: 768px) {
    .main-title {
        font-size: 28px;
    }

    .link-grid {
        grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
        gap: 15px;
    }

    .nav-card {
        padding: 20px 10px;
    }

    .card-icon {
        font-size: 28px;
    }

    .card-name {
        font-size: 14px;
    }
}
</style>
