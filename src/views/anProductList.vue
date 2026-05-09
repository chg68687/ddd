<template>
    <!-- 119安扬 - 商品列表页 -->
    <div class="an-product-list">
        <div class="an-pl-header">
            <h2 class="an-pl-title">商品列表</h2>
            <div class="an-pl-cart-badge" @click="$router.push('/ancart')">
                <el-badge :value="cartStore.totalCount" :max="99" type="danger">
                    <el-button type="primary" :icon="ShoppingCart" circle size="large" />
                </el-badge>
            </div>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-pl-loading">
            <el-skeleton :rows="3" animated />
            <el-skeleton :rows="3" animated style="margin-top: 20px" />
        </div>

        <!-- 商品网格 -->
        <div v-else class="an-pl-grid">
            <div
                v-for="item in goodsList"
                :key="item.id"
                class="an-pl-card"
                @click="goDetail(item.id)"
            >
                <div class="an-pl-img-wrap">
                    <img :src="'/img/' + item.image" :alt="item.name" class="an-pl-img" />
                    <span v-if="item.tag" class="an-pl-tag">{{ item.tag }}</span>
                </div>
                <div class="an-pl-info">
                    <h3 class="an-pl-name">{{ item.name }}</h3>
                    <p class="an-pl-discount" v-if="item.discount">{{ item.discount }}</p>
                    <div class="an-pl-bottom">
                        <span class="an-pl-price">¥{{ item.price }}</span>
                        <span class="an-pl-sales">{{ item.sales }}人付款</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
/**
 * 商品列表页 - 119安扬
 * 使用 axios 从 json-server 获取商品数据
 */
import { ref, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { ShoppingCart } from '@element-plus/icons-vue'

const axios = inject('axios')
const router = useRouter()
const cartStore = useCartStore()

const goodsList = ref([])
const loading = ref(true)

onMounted(async () => {
    try {
        const res = await axios.get('http://localhost:3001/goods')
        goodsList.value = res.data
    } catch (e) {
        console.error('获取商品列表失败', e)
    } finally {
        loading.value = false
    }
})

const goDetail = (id) => {
    router.push('/anproductdetail/' + id)
}
</script>

<style scoped>
.an-product-list {
    max-width: 1200px;
    margin: 0 auto;
}

.an-pl-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
}

.an-pl-title {
    font-size: 28px;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0;
}

.an-pl-cart-badge {
    cursor: pointer;
    transition: transform 0.3s;
}

.an-pl-cart-badge:hover {
    transform: scale(1.1);
}

.an-pl-loading {
    padding: 40px;
}

.an-pl-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 24px;
}

.an-pl-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    cursor: pointer;
    transition: all 0.35s ease;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
}

.an-pl-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 12px 36px rgba(102, 126, 234, 0.18);
}

.an-pl-img-wrap {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
    overflow: hidden;
    background: #f5f5f5;
}

.an-pl-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.an-pl-card:hover .an-pl-img {
    transform: scale(1.08);
}

.an-pl-tag {
    position: absolute;
    top: 12px;
    left: 12px;
    background: linear-gradient(135deg, #ff6b6b, #ee5a24);
    color: white;
    padding: 4px 12px;
    border-radius: 20px;
    font-size: 12px;
    font-weight: 600;
}

.an-pl-info {
    padding: 16px;
}

.an-pl-name {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.5;
}

.an-pl-discount {
    font-size: 12px;
    color: #ff6b6b;
    margin: 0 0 10px;
    background: #fff2f0;
    padding: 4px 8px;
    border-radius: 4px;
    display: inline-block;
}

.an-pl-bottom {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
}

.an-pl-price {
    font-size: 22px;
    font-weight: 700;
    color: #ff4757;
}

.an-pl-sales {
    font-size: 12px;
    color: #999;
}
</style>
