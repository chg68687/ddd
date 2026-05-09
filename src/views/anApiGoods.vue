<template>
    <!-- 119安扬 - API商品展示组件 -->
    <div class="an-api-goods-page">
        <header class="an-page-header">
            <h1 class="an-page-title">119安扬 - API商品列表</h1>
            <p class="an-page-subtitle">数据来源：rap2api.taobao.org 接口</p>
        </header>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading">
            <el-icon class="an-loading-icon"><Loading /></el-icon>
            <span>正在加载商品数据...</span>
        </div>

        <!-- 错误提示 -->
        <div v-else-if="error" class="an-error">
            <el-icon><WarningFilled /></el-icon>
            <span>{{ error }}</span>
            <el-button type="primary" @click="fetchGoods">重新加载</el-button>
        </div>

        <!-- 商品列表 -->
        <main v-else class="an-goods-container">
            <div class="an-goods-grid">
                <div
                    v-for="item in goodsList"
                    :key="item.id"
                    class="an-goods-card"
                >
                    <!-- 商品图片 -->
                    <div class="an-goods-image">
                        <img
                            v-if="item.image"
                            :src="item.image"
                            :alt="item.title"
                        />
                        <div v-else class="an-no-image">
                            <el-icon><Picture /></el-icon>
                            <span>暂无图片</span>
                        </div>
                    </div>
                    <!-- 商品信息 -->
                    <div class="an-goods-info">
                        <h3 class="an-goods-title">{{ item.title }}</h3>
                        <p class="an-goods-desc">{{ item.titleTwo }}</p>
                        <div class="an-goods-price">
                            <span class="an-price-symbol">¥</span>
                            <span class="an-price-value">{{ item.price }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 空状态 -->
            <div v-if="goodsList.length === 0" class="an-empty">
                <el-icon><Box /></el-icon>
                <span>暂无商品数据</span>
            </div>
        </main>
    </div>
</template>

<script setup>
/**
 * anApiGoods 组件
 * 119安扬 - 展示API接口返回的商品数据
 * 使用 Vue3 组合式 API + inject 获取 axios
 */
import { ref, onMounted, inject } from 'vue'
import { Loading, WarningFilled, Picture, Box } from '@element-plus/icons-vue'

// 通过 inject 获取全局注入的 axios
const axios = inject('axios')

// 商品列表数据
const goodsList = ref([])
// 加载状态
const loading = ref(false)
// 错误信息
const error = ref('')

/**
 * 获取商品数据
 */
const fetchGoods = async () => {
    loading.value = true
    error.value = ''
    try {
        const response = await axios.get('http://rap2api.taobao.org/app/mock/321623/goods2')
        goodsList.value = response.data || []
    } catch (err) {
        console.error('获取商品数据失败:', err)
        error.value = '获取商品数据失败，请稍后重试'
    } finally {
        loading.value = false
    }
}

// 组件挂载时获取数据
onMounted(() => {
    fetchGoods()
})
</script>

<style scoped>
/* 页面容器 */
.an-api-goods-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.an-page-subtitle {
    color: rgba(255, 255, 255, 0.8);
    font-size: 16px;
    margin: 0;
}

/* 加载状态 */
.an-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;
    padding: 80px 20px;
    color: white;
    font-size: 18px;
}

.an-loading-icon {
    font-size: 48px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

/* 错误状态 */
.an-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px 20px;
    color: white;
    font-size: 18px;
}

.an-error .el-icon {
    font-size: 48px;
    color: #f56c6c;
}

/* 商品容器 */
.an-goods-container {
    max-width: 1200px;
    margin: 0 auto;
}

/* 商品网格 */
.an-goods-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
}

/* 商品卡片 */
.an-goods-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.an-goods-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
}

/* 商品图片 */
.an-goods-image {
    width: 100%;
    height: 200px;
    background: #f5f5f5;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.an-goods-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.an-no-image {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: #ccc;
}

.an-no-image .el-icon {
    font-size: 48px;
}

/* 商品信息 */
.an-goods-info {
    padding: 20px;
}

.an-goods-title {
    font-size: 18px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-goods-desc {
    font-size: 14px;
    color: #888;
    margin: 0 0 16px 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-goods-price {
    display: flex;
    align-items: baseline;
    color: #e74c3c;
}

.an-price-symbol {
    font-size: 14px;
    font-weight: 600;
}

.an-price-value {
    font-size: 24px;
    font-weight: 700;
}

/* 空状态 */
.an-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px 20px;
    color: white;
    font-size: 18px;
}

.an-empty .el-icon {
    font-size: 48px;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-page-title {
        font-size: 26px;
    }

    .an-goods-grid {
        grid-template-columns: 1fr;
    }
}
</style>
