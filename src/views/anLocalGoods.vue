<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { ShoppingCart, Plus, Goods, Loading, WarningFilled } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const axios = inject('axios') as any

// 商品数据类型
interface GoodsItem {
    id: string
    imageName: string
    title: string
    tag: string
    discount: string
    price: number
    sales: string
    description: string
}

// 商品数据
const goodsList = ref<GoodsItem[]>([])
const loading = ref(false)
const error = ref('')

// 获取图片URL
const getImageUrl = (name: string) => {
    return `/img/${name}`
}

// 获取商品数据
const fetchGoods = async () => {
    loading.value = true
    error.value = ''
    try {
        const response = await axios.get('http://localhost:3001/goods')
        goodsList.value = response.data || []
    } catch (err) {
        console.error('获取商品数据失败:', err)
        error.value = '获取商品数据失败，请检查接口服务是否启动'
    } finally {
        loading.value = false
    }
}

// 添加到购物车
const addToCart = (item: any) => {
    // 从localStorage获取现有购物车
    const cart = JSON.parse(localStorage.getItem('anCart') || '[]')
    // 检查是否已存在
    const existIndex = cart.findIndex((g: any) => g.id === item.id)
    if (existIndex > -1) {
        cart[existIndex].quantity += 1
    } else {
        cart.push({ ...item, quantity: 1 })
    }
    // 保存回localStorage
    localStorage.setItem('anCart', JSON.stringify(cart))
    // 提示
    ElMessage.success(`已将 "${item.title}" 加入购物车`)
}

onMounted(() => {
    fetchGoods()
})
</script>

<template>
    <div class="an-goods-page">
        <!-- 页面标题 -->
        <header class="an-page-header">
            <h1 class="an-title">
                <el-icon><Goods /></el-icon>
                本地商品展示
            </h1>
            <p class="an-subtitle">从本地接口加载的商品数据</p>
        </header>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading">
            <el-icon class="an-spin"><Loading /></el-icon>
            <span>加载商品中...</span>
        </div>

        <!-- 错误提示 -->
        <div v-else-if="error" class="an-error">
            <el-icon><WarningFilled /></el-icon>
            <span>{{ error }}</span>
            <el-button type="primary" @click="fetchGoods">重新加载</el-button>
        </div>

        <!-- 商品列表 -->
        <div v-else class="an-goods-grid">
            <div
                v-for="item in goodsList"
                :key="item.id"
                class="an-goods-card"
            >
                <!-- 商品图片 -->
                <div class="an-goods-image">
                    <img :src="getImageUrl(item.imageName)" :alt="item.title" />
                    <div class="an-goods-tag">{{ item.tag }}</div>
                </div>

                <!-- 商品信息 -->
                <div class="an-goods-info">
                    <!-- 标题 -->
                    <h3 class="an-goods-title">{{ item.title }}</h3>

                    <!-- 描述 -->
                    <p class="an-goods-desc">{{ item.description }}</p>

                    <!-- 优惠信息 -->
                    <div class="an-goods-discount">
                        <el-tag type="danger" size="small" effect="plain">
                            {{ item.discount }}
                        </el-tag>
                    </div>

                    <!-- 价格和销量 -->
                    <div class="an-goods-footer">
                        <div class="an-price-wrap">
                            <span class="an-price-symbol">¥</span>
                            <span class="an-price">{{ item.price.toFixed(2) }}</span>
                        </div>
                        <span class="an-sales">{{ item.sales }}</span>
                    </div>

                    <!-- 加入购物车按钮 -->
                    <el-button
                        type="primary"
                        class="an-add-cart"
                        @click="addToCart(item)"
                    >
                        <el-icon><Plus /></el-icon>
                        加入购物车
                    </el-button>
                </div>
            </div>
        </div>

        <!-- 空状态 -->
        <div v-if="!loading && !error && goodsList.length === 0" class="an-empty">
            <el-icon><Goods /></el-icon>
            <span>暂无商品数据</span>
        </div>
    </div>
</template>

<style scoped>
/* 页面容器 */
.an-goods-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    padding: 40px 20px;
}

/* 页面标题 */
.an-page-header {
    text-align: center;
    margin-bottom: 40px;
}

.an-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: white;
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 10px 0;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

.an-title .el-icon {
    color: #ffd700;
    font-size: 36px;
}

.an-subtitle {
    color: rgba(255, 255, 255, 0.6);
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
    padding: 80px;
    color: white;
    font-size: 16px;
}

.an-spin {
    font-size: 40px;
    animation: spin 1s linear infinite;
    color: #ffd700;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

/* 错误提示 */
.an-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px;
    color: #ff6b6b;
    font-size: 16px;
}

.an-error .el-icon {
    font-size: 48px;
}

/* 商品网格 */
.an-goods-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 24px;
    max-width: 1400px;
    margin: 0 auto;
}

/* 商品卡片 */
.an-goods-card {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    overflow: hidden;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.an-goods-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
    border-color: rgba(255, 215, 0, 0.3);
}

/* 商品图片 */
.an-goods-image {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.05);
}

.an-goods-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}

.an-goods-card:hover .an-goods-image img {
    transform: scale(1.05);
}

.an-goods-tag {
    position: absolute;
    top: 12px;
    left: 12px;
    background: linear-gradient(135deg, #ff6b6b, #ff8e8e);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
}

/* 商品信息 */
.an-goods-info {
    padding: 16px;
}

.an-goods-title {
    color: white;
    font-size: 15px;
    font-weight: 600;
    margin: 0 0 8px 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 42px;
}

.an-goods-desc {
    color: rgba(255, 255, 255, 0.5);
    font-size: 13px;
    margin: 0 0 10px 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 1;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

.an-goods-discount {
    margin-bottom: 12px;
}

/* 价格和销量 */
.an-goods-footer {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 12px;
}

.an-price-wrap {
    display: flex;
    align-items: baseline;
    gap: 2px;
}

.an-price-symbol {
    color: #ff6b6b;
    font-size: 14px;
    font-weight: 600;
}

.an-price {
    color: #ff6b6b;
    font-size: 24px;
    font-weight: 700;
}

.an-sales {
    color: rgba(255, 255, 255, 0.5);
    font-size: 13px;
}

/* 加入购物车按钮 */
.an-add-cart {
    width: 100%;
    height: 40px;
    border-radius: 10px;
    font-weight: 600;
    background: linear-gradient(135deg, #667eea, #764ba2);
    border: none;
    transition: all 0.3s;
}

.an-add-cart:hover {
    background: linear-gradient(135deg, #764ba2, #667eea);
    transform: scale(1.02);
}

/* 空状态 */
.an-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px;
    color: rgba(255, 255, 255, 0.5);
    font-size: 16px;
}

.an-empty .el-icon {
    font-size: 48px;
}
</style>
