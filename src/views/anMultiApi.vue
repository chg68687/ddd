<template>
    <!-- 119安扬 - 多接口数据展示组件 -->
    <div class="an-multi-api-page">
        <header class="an-page-header">
            <h1 class="an-page-title">119安扬 - 多接口数据展示</h1>
            <p class="an-page-subtitle">展示 JSONPlaceholder 用户 & 猫眼电影院数据</p>
        </header>

        <main class="an-main-container">
            <el-tabs v-model="activeTab" type="card" class="an-tabs">
                <!-- Tab1: 用户列表 -->
                <el-tab-pane label="用户列表" name="users">
                    <div v-if="usersLoading" class="an-loading">
                        <el-icon class="an-spin"><Loading /></el-icon>
                        <span>加载用户数据中...</span>
                    </div>
                    <div v-else class="an-users-grid">
                        <div
                            v-for="user in usersList"
                            :key="user.id"
                            class="an-user-card"
                        >
                            <div class="an-user-avatar">
                                {{ user.name.charAt(0) }}
                            </div>
                            <div class="an-user-info">
                                <h3 class="an-user-name">{{ user.name }}</h3>
                                <p class="an-user-username">@{{ user.username }}</p>
                                <p class="an-user-detail">
                                    <el-icon><Message /></el-icon>
                                    {{ user.email }}
                                </p>
                                <p class="an-user-detail">
                                    <el-icon><Phone /></el-icon>
                                    {{ user.phone }}
                                </p>
                                <p class="an-user-detail">
                                    <el-icon><Link /></el-icon>
                                    {{ user.website }}
                                </p>
                                <p class="an-user-detail">
                                    <el-icon><OfficeBuilding /></el-icon>
                                    {{ user.company?.name }}
                                </p>
                                <p class="an-user-detail">
                                    <el-icon><Location /></el-icon>
                                    {{ user.address?.city }}, {{ user.address?.street }}
                                </p>
                            </div>
                        </div>
                    </div>
                </el-tab-pane>

                <!-- Tab2: 电影院筛选数据 -->
                <el-tab-pane label="电影院数据" name="cinemas">
                    <div v-if="cinemasLoading" class="an-loading">
                        <el-icon class="an-spin"><Loading /></el-icon>
                        <span>加载数据中...</span>
                    </div>
                    <template v-else>
                        <div v-if="cinemasError" class="an-notice">
                            <el-icon><WarningFilled /></el-icon>
                            <span>{{ cinemasError }}</span>
                        </div>

                        <!-- 品牌分类 -->
                        <div class="an-data-section">
                            <h3 class="an-section-title">
                                <el-icon><Shop /></el-icon>
                                影院品牌
                                <el-tag size="small">{{ cinemaData.brand?.length || 0 }} 个</el-tag>
                            </h3>
                            <div class="an-detail-grid">
                                <div v-for="item in cinemaData.brand" :key="item.id" class="an-detail-card">
                                    <div class="an-card-header">
                                        <span class="an-card-name">{{ item.name }}</span>
                                        <el-tag type="warning" size="small">{{ item.count }} 家</el-tag>
                                    </div>
                                    <div class="an-card-info">
                                        <span>ID: {{ item.id }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 行政区分类（含商圈子项） -->
                        <div class="an-data-section">
                            <h3 class="an-section-title">
                                <el-icon><Location /></el-icon>
                                行政区
                                <el-tag size="small">{{ cinemaData.district?.length || 0 }} 个</el-tag>
                            </h3>
                            <el-collapse class="an-collapse">
                                <el-collapse-item
                                    v-for="item in cinemaData.district"
                                    :key="item.id"
                                    :name="item.id"
                                >
                                    <template #title>
                                        <div class="an-collapse-title">
                                            <span class="an-title-name">{{ item.name }}</span>
                                            <el-tag type="success" size="small">{{ item.count }} 家影院</el-tag>
                                            <el-tag v-if="item.subItems?.length > 1" size="small">{{ item.subItems.length - 1 }} 个商圈</el-tag>
                                        </div>
                                    </template>
                                    <div class="an-sub-items">
                                        <el-tag
                                            v-for="sub in item.subItems?.filter(s => s.id !== -1)"
                                            :key="sub.id"
                                            class="an-sub-tag"
                                            type="success"
                                            effect="plain"
                                        >
                                            {{ sub.name }} ({{ sub.count }})
                                        </el-tag>
                                        <span v-if="!item.subItems?.filter(s => s.id !== -1).length" class="an-no-sub">暂无商圈信息</span>
                                    </div>
                                </el-collapse-item>
                            </el-collapse>
                        </div>

                        <!-- 影厅类型 -->
                        <div class="an-data-section">
                            <h3 class="an-section-title">
                                <el-icon><Film /></el-icon>
                                影厅类型
                                <el-tag size="small">{{ cinemaData.hallType?.length || 0 }} 个</el-tag>
                            </h3>
                            <div class="an-detail-grid">
                                <div v-for="item in cinemaData.hallType" :key="item.id" class="an-detail-card an-hall-card">
                                    <div class="an-card-header">
                                        <span class="an-card-name">{{ item.name }}</span>
                                    </div>
                                    <div class="an-card-info">
                                        <span>ID: {{ item.id }}</span>
                                        <el-tag v-if="item.count > 0" type="danger" size="small">{{ item.count }} 家</el-tag>
                                        <el-tag v-else size="small" type="info">暂无</el-tag>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 影院服务 -->
                        <div class="an-data-section">
                            <h3 class="an-section-title">
                                <el-icon><Service /></el-icon>
                                影院服务
                                <el-tag size="small">{{ cinemaData.service?.length || 0 }} 个</el-tag>
                            </h3>
                            <div class="an-detail-grid">
                                <div v-for="item in cinemaData.service" :key="item.id" class="an-detail-card an-service-card">
                                    <div class="an-card-header">
                                        <span class="an-card-name">{{ item.name }}</span>
                                        <el-tag type="info" size="small">{{ item.count }} 家支持</el-tag>
                                    </div>
                                    <div class="an-card-info">
                                        <span>ID: {{ item.id }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- 地铁线路（含站点子项） -->
                        <div class="an-data-section">
                            <h3 class="an-section-title">
                                <el-icon><Van /></el-icon>
                                地铁线路
                                <el-tag size="small">{{ cinemaData.subway?.length || 0 }} 条</el-tag>
                            </h3>
                            <el-collapse class="an-collapse">
                                <el-collapse-item
                                    v-for="item in cinemaData.subway"
                                    :key="item.id"
                                    :name="item.id"
                                >
                                    <template #title>
                                        <div class="an-collapse-title">
                                            <span class="an-title-name">{{ item.name }}</span>
                                            <el-tag type="primary" size="small">{{ item.count }} 家影院</el-tag>
                                            <el-tag v-if="item.subItems?.length > 1" size="small">{{ item.subItems.length - 1 }} 个站点</el-tag>
                                        </div>
                                    </template>
                                    <div class="an-sub-items">
                                        <el-tag
                                            v-for="sub in item.subItems?.filter(s => s.id !== -1)"
                                            :key="sub.id"
                                            class="an-sub-tag"
                                            type="primary"
                                            effect="plain"
                                        >
                                            {{ sub.name }} ({{ sub.count }})
                                        </el-tag>
                                        <span v-if="!item.subItems?.filter(s => s.id !== -1).length" class="an-no-sub">暂无站点信息</span>
                                    </div>
                                </el-collapse-item>
                            </el-collapse>
                        </div>

                    </template>
                </el-tab-pane>
            </el-tabs>
        </main>
    </div>
</template>

<script setup>
/**
 * anMultiApi 组件
 * 119安扬 - 展示多个接口数据
 * 接口1: http://jsonplaceholder.typicode.com/users
 * 接口2: https://m.maoyan.com/ajax/filterCinemas?ci=57 (通过代理)
 * 使用 Vue3 组合式 API + inject 获取 axios
 */
import { ref, onMounted, inject } from 'vue'
import {
    Loading, Message, Phone, Link, OfficeBuilding,
    Location, Compass, WarningFilled, Ticket, Shop, Film, Service, Van
} from '@element-plus/icons-vue'

// 通过 inject 获取全局注入的 axios
const axios = inject('axios')

// 当前激活的 Tab
const activeTab = ref('users')

// ===== 用户数据 =====
const usersList = ref([])
const usersLoading = ref(false)

// ===== 电影院数据（全部维度） =====
const cinemaData = ref({
    brand: [],      // 品牌
    district: [],   // 行政区
    hallType: [],   // 影厅类型
    service: [],    // 服务
    subway: []      // 地铁
})
const cinemasLoading = ref(false)
const cinemasError = ref('')

/**
 * 获取用户列表
 */
const fetchUsers = async () => {
    usersLoading.value = true
    try {
        const response = await axios.get('http://jsonplaceholder.typicode.com/users')
        usersList.value = response.data || []
    } catch (err) {
        console.error('获取用户数据失败:', err)
    } finally {
        usersLoading.value = false
    }
}

/**
 * 获取电影院筛选数据（通过代理）
 * 接口返回格式: { brand, district, hallType, service, subway }
 */
const fetchCinemas = async () => {
    cinemasLoading.value = true
    cinemasError.value = ''
    try {
        const response = await axios.get('/maoyan/ajax/filterCinemas', {
            params: { ci: 57 }
        })
        const data = response.data
        
        // 解析各维度数据，过滤掉 id=-1 的"全部"选项，保留子项数据
        const filterItems = (items) => {
            if (!items?.subItems) return []
            return items.subItems
                .filter(item => item.id !== -1 && item.id !== 0)
                .map(item => ({
                    ...item,
                    // 子项也过滤掉"全部"
                    subItems: item.subItems?.filter(sub => sub.id !== -1) || []
                }))
        }
        
        cinemaData.value = {
            brand: filterItems(data.brand),
            district: filterItems(data.district),
            hallType: filterItems(data.hallType),
            service: filterItems(data.service),
            subway: filterItems(data.subway)
        }
    } catch (err) {
        console.error('获取电影院数据失败:', err)
        cinemasError.value = '接口请求失败'
    } finally {
        cinemasLoading.value = false
    }
}

// 组件挂载时获取数据
onMounted(() => {
    fetchUsers()
    fetchCinemas()
})
</script>

<style scoped>
/* 页面容器 */
.an-multi-api-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #0f0c29, #302b63, #24243e);
    padding: 40px 20px 60px;
}

/* 页面头部 */
.an-page-header {
    text-align: center;
    margin-bottom: 40px;
}

.an-page-title {
    color: white;
    font-size: 36px;
    font-weight: 700;
    margin: 0 0 12px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}

.an-page-subtitle {
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
    margin: 0;
}

/* 主容器 */
.an-main-container {
    max-width: 1200px;
    margin: 0 auto;
}

/* Tabs 样式 */
.an-tabs :deep(.el-tabs__header) {
    margin-bottom: 24px;
}

.an-tabs :deep(.el-tabs__item) {
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
}

.an-tabs :deep(.el-tabs__item.is-active) {
    color: #ffd700;
}

.an-tabs :deep(.el-tabs__nav) {
    border-color: rgba(255, 255, 255, 0.2) !important;
}

.an-tabs :deep(.el-tabs__item.is-active) {
    border-color: rgba(255, 255, 255, 0.2) !important;
    border-bottom-color: transparent !important;
    background: rgba(255, 255, 255, 0.1);
}

/* 加载状态 */
.an-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px 20px;
    color: white;
    font-size: 16px;
}

/* 提示信息 */
.an-notice {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    margin-bottom: 20px;
    background: rgba(255, 193, 7, 0.15);
    border: 1px solid rgba(255, 193, 7, 0.4);
    border-radius: 8px;
    color: #ffc107;
    font-size: 14px;
}

.an-spin {
    font-size: 36px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

/* ===== 用户列表样式 ===== */
.an-users-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
    gap: 20px;
}

.an-user-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    display: flex;
    gap: 16px;
    transition: transform 0.3s, box-shadow 0.3s;
}

.an-user-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
    border-color: rgba(102, 126, 234, 0.4);
}

.an-user-avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    font-size: 24px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.an-user-info {
    flex: 1;
    min-width: 0;
}

.an-user-name {
    color: white;
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 4px 0;
}

.an-user-username {
    color: #667eea;
    font-size: 14px;
    margin: 0 0 12px 0;
}

.an-user-detail {
    color: rgba(255, 255, 255, 0.65);
    font-size: 13px;
    margin: 0 0 6px 0;
    display: flex;
    align-items: center;
    gap: 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-user-detail .el-icon {
    color: #667eea;
    flex-shrink: 0;
}

/* 电影院数据分区 */
.an-data-section {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    margin-bottom: 20px;
}

.an-data-section .an-section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    color: white;
    font-size: 18px;
    font-weight: 600;
    margin: 0 0 16px 0;
    padding-bottom: 12px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.an-data-section .an-section-title .el-icon {
    color: #ffd700;
}

.an-tags-wrap {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.an-data-tag {
    font-size: 14px;
    padding: 8px 14px;
    border-radius: 8px;
}

/* 详细卡片网格 */
.an-detail-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 12px;
}

.an-detail-card {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    padding: 14px;
    transition: all 0.3s;
}

.an-detail-card:hover {
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-2px);
}

.an-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
}

.an-card-name {
    color: white;
    font-weight: 600;
    font-size: 15px;
}

.an-card-info {
    display: flex;
    align-items: center;
    gap: 8px;
    color: rgba(255, 255, 255, 0.6);
    font-size: 13px;
}

/* 折叠面板样式 */
.an-collapse {
    border: none;
    --el-collapse-header-bg-color: transparent;
    --el-collapse-content-bg-color: transparent;
}

.an-collapse :deep(.el-collapse-item__header) {
    background: rgba(255, 255, 255, 0.06);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    margin-bottom: 8px;
    padding: 0 16px;
    color: white;
}

.an-collapse :deep(.el-collapse-item__wrap) {
    border: none;
    background: transparent;
}

.an-collapse :deep(.el-collapse-item__content) {
    padding: 0 0 16px 0;
}

.an-collapse-title {
    display: flex;
    align-items: center;
    gap: 10px;
    width: 100%;
}

.an-title-name {
    font-weight: 600;
    color: white;
}

.an-sub-items {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px;
    background: rgba(255, 255, 255, 0.04);
    border-radius: 8px;
}

.an-sub-tag {
    font-size: 13px;
}

.an-no-sub {
    color: rgba(255, 255, 255, 0.4);
    font-size: 13px;
}

/* ===== 电影院列表样式 ===== */
.an-cinemas-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
}

.an-cinema-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    transition: transform 0.3s, box-shadow 0.3s;
}

.an-cinema-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.3);
    border-color: rgba(255, 215, 0, 0.4);
}

.an-cinema-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;
    margin-bottom: 12px;
}

.an-cinema-name {
    color: white;
    font-size: 17px;
    font-weight: 600;
    margin: 0;
    flex: 1;
}

.an-cinema-id {
    color: rgba(255, 255, 255, 0.6);
    font-size: 13px;
    margin: 0 0 12px 0;
    display: flex;
    align-items: center;
    gap: 6px;
}

.an-cinema-id .el-icon {
    color: #ffd700;
}

.an-cinema-addr {
    color: rgba(255, 255, 255, 0.6);
    font-size: 13px;
    margin: 0 0 12px 0;
    display: flex;
    align-items: flex-start;
    gap: 6px;
    line-height: 1.5;
}

.an-cinema-addr .el-icon {
    color: #ffd700;
    flex-shrink: 0;
    margin-top: 2px;
}

.an-cinema-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 12px;
}

.an-cinema-distance {
    color: rgba(255, 255, 255, 0.5);
    font-size: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
}

/* 空状态 */
.an-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px 20px;
    color: rgba(255, 255, 255, 0.6);
    font-size: 16px;
}

.an-empty .el-icon {
    font-size: 48px;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-page-title {
        font-size: 26px;
    }

    .an-users-grid,
    .an-cinemas-grid {
        grid-template-columns: 1fr;
    }
}
</style>
