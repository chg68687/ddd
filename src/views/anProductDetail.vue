<template>
    <!-- 119安扬 - 商品详情页 -->
    <div class="an-pd-page">
        <!-- 返回按钮 -->
        <el-button class="an-pd-back" @click="$router.push('/anproductlist')" :icon="ArrowLeft" round>
            返回商品列表
        </el-button>

        <div v-if="loading" class="an-pd-loading">
            <el-skeleton :rows="6" animated />
        </div>

        <div v-else-if="goods" class="an-pd-content">
            <!-- 商品主信息 -->
            <div class="an-pd-main">
                <div class="an-pd-img-wrap">
                    <img :src="'/img/' + goods.image" :alt="goods.name" class="an-pd-img" />
                </div>
                <div class="an-pd-info">
                    <span v-if="goods.tag" class="an-pd-tag">{{ goods.tag }}</span>
                    <h1 class="an-pd-name">{{ goods.name }}</h1>

                    <div class="an-pd-price-box">
                        <span class="an-pd-price-label">价格</span>
                        <span class="an-pd-price">¥{{ goods.price }}</span>
                    </div>

                    <div class="an-pd-meta">
                        <div class="an-pd-meta-item">
                            <span class="an-pd-meta-label">销量</span>
                            <span class="an-pd-meta-value">{{ goods.sales }}人付款</span>
                        </div>
                        <div class="an-pd-meta-item" v-if="goods.discount">
                            <span class="an-pd-meta-label">优惠</span>
                            <span class="an-pd-meta-value an-pd-discount">{{ goods.discount }}</span>
                        </div>
                    </div>

                    <!-- 数量选择 -->
                    <div class="an-pd-quantity">
                        <span class="an-pd-meta-label">数量</span>
                        <el-input-number v-model="quantity" :min="1" :max="99" size="large" />
                    </div>

                    <!-- 操作按钮 -->
                    <div class="an-pd-actions">
                        <el-button type="danger" size="large" round class="an-pd-btn-cart" @click="addToCart">
                            <el-icon><ShoppingCart /></el-icon>
                            加入购物车
                        </el-button>
                        <el-button size="large" round @click="$router.push('/ancart')">
                            <el-icon><View /></el-icon>
                            查看购物车 ({{ cartStore.totalCount }})
                        </el-button>
                    </div>
                </div>
            </div>
        </div>

        <el-empty v-else description="商品不存在" />
    </div>
</template>

<script setup>
/**
 * 商品详情页 - 119安扬
 * 使用 axios 从 json-server 获取单个商品数据
 */
import { ref, onMounted, inject } from 'vue'
import { useRoute } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { ShoppingCart, ArrowLeft, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const axios = inject('axios')
const route = useRoute()
const cartStore = useCartStore()

const goods = ref(null)
const loading = ref(true)
const quantity = ref(1)

onMounted(async () => {
    try {
        const res = await axios.get('http://localhost:3001/goods/' + route.params.id)
        goods.value = res.data
    } catch (e) {
        console.error('获取商品详情失败', e)
    } finally {
        loading.value = false
    }
})

const addToCart = () => {
    if (!goods.value) return
    for (let i = 0; i < quantity.value; i++) {
        cartStore.addItem({
            id: goods.value.id,
            name: goods.value.name,
            price: goods.value.price,
            image: goods.value.image,
        })
    }
    ElMessage.success(`已将 ${quantity.value} 件「${goods.value.name}」加入购物车`)
}
</script>

<style scoped>
.an-pd-page {
    max-width: 1000px;
    margin: 0 auto;
}

.an-pd-back {
    margin-bottom: 24px;
}

.an-pd-loading {
    padding: 40px;
}

.an-pd-content {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.an-pd-main {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0;
}

.an-pd-img-wrap {
    aspect-ratio: 1;
    overflow: hidden;
    background: #f5f5f5;
}

.an-pd-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.5s ease;
}

.an-pd-img:hover {
    transform: scale(1.05);
}

.an-pd-info {
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 20px;
}

.an-pd-tag {
    display: inline-block;
    background: linear-gradient(135deg, #ff6b6b, #ee5a24);
    color: white;
    padding: 4px 16px;
    border-radius: 20px;
    font-size: 13px;
    font-weight: 600;
    width: fit-content;
}

.an-pd-name {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    margin: 0;
    line-height: 1.4;
}

.an-pd-price-box {
    background: linear-gradient(135deg, #fff5f5 0%, #ffe8e8 100%);
    padding: 16px 20px;
    border-radius: 12px;
    display: flex;
    align-items: baseline;
    gap: 12px;
}

.an-pd-price-label {
    font-size: 14px;
    color: #999;
}

.an-pd-price {
    font-size: 36px;
    font-weight: 800;
    color: #ff4757;
}

.an-pd-meta {
    display: flex;
    gap: 32px;
}

.an-pd-meta-item {
    display: flex;
    align-items: center;
    gap: 8px;
}

.an-pd-meta-label {
    font-size: 14px;
    color: #999;
    flex-shrink: 0;
}

.an-pd-meta-value {
    font-size: 14px;
    color: #666;
}

.an-pd-discount {
    color: #ff6b6b;
    background: #fff2f0;
    padding: 2px 8px;
    border-radius: 4px;
}

.an-pd-quantity {
    display: flex;
    align-items: center;
    gap: 12px;
}

.an-pd-actions {
    display: flex;
    gap: 16px;
    margin-top: 12px;
}

.an-pd-btn-cart {
    padding: 12px 32px;
    font-size: 16px;
}

@media (max-width: 768px) {
    .an-pd-main {
        grid-template-columns: 1fr;
    }

    .an-pd-info {
        padding: 24px;
    }
}
</style>
