<template>
    <!-- 119安扬 - 购物车页面 -->
    <div class="an-cart-page">
        <div class="an-cart-header">
            <h2 class="an-cart-title">
                <el-icon><ShoppingCart /></el-icon>
                我的购物车
            </h2>
            <el-button @click="$router.push('/anproductlist')" :icon="ArrowLeft" round>
                继续购物
            </el-button>
        </div>

        <!-- 空购物车 -->
        <el-empty v-if="cartStore.items.length === 0" description="购物车是空的，快去挑选商品吧~">
            <el-button type="primary" @click="$router.push('/anproductlist')">去逛逛</el-button>
        </el-empty>

        <!-- 购物车列表 -->
        <div v-else>
            <div class="an-cart-list">
                <transition-group name="an-cart-item">
                    <div v-for="item in cartStore.items" :key="item.id" class="an-cart-item">
                        <!-- 商品图片 -->
                        <div class="an-cart-img-wrap" @click="$router.push('/anproductdetail/' + item.id)">
                            <img :src="'/img/' + item.image" :alt="item.name" class="an-cart-img" />
                        </div>

                        <!-- 商品信息 -->
                        <div class="an-cart-info">
                            <h3 class="an-cart-name" @click="$router.push('/anproductdetail/' + item.id)">
                                {{ item.name }}
                            </h3>
                            <span class="an-cart-price">¥{{ item.price }}</span>
                        </div>

                        <!-- 数量控制 -->
                        <div class="an-cart-quantity">
                            <el-input-number
                                :model-value="item.quantity"
                                @change="(val) => cartStore.updateQuantity(item.id, val)"
                                :min="1"
                                :max="99"
                                size="default"
                            />
                        </div>

                        <!-- 小计 -->
                        <div class="an-cart-subtotal">
                            <span class="an-cart-subtotal-label">小计</span>
                            <span class="an-cart-subtotal-price">¥{{ (item.price * item.quantity).toFixed(2) }}</span>
                        </div>

                        <!-- 删除 -->
                        <el-button
                            type="danger"
                            :icon="Delete"
                            circle
                            @click="handleRemove(item)"
                        />
                    </div>
                </transition-group>
            </div>

            <!-- 结算栏 -->
            <div class="an-cart-footer">
                <div class="an-cart-footer-left">
                    <el-popconfirm title="确定清空购物车吗？" @confirm="cartStore.clearCart()">
                        <template #reference>
                            <el-button type="danger" plain>清空购物车</el-button>
                        </template>
                    </el-popconfirm>
                </div>
                <div class="an-cart-footer-right">
                    <div class="an-cart-summary">
                        <span class="an-cart-summary-count">共 <b>{{ cartStore.totalCount }}</b> 件商品</span>
                        <span class="an-cart-summary-total">
                            合计：<b class="an-cart-total-price">¥{{ cartStore.totalPrice.toFixed(2) }}</b>
                        </span>
                    </div>
                    <el-button type="danger" size="large" round class="an-cart-checkout">
                        去结算
                    </el-button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
/**
 * 购物车页面 - 119安扬
 * Pinia 持久化购物车数据
 * 支持：总数量、添加、删除、修改数量、总价格
 */
import { useCartStore } from '../stores/cart'
import { ShoppingCart, ArrowLeft, Delete } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'

const cartStore = useCartStore()

const handleRemove = (item) => {
    cartStore.removeItem(item.id)
    ElMessage.success(`已移除「${item.name}」`)
}
</script>

<style scoped>
.an-cart-page {
    max-width: 1000px;
    margin: 0 auto;
}

.an-cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 24px;
}

.an-cart-title {
    font-size: 28px;
    font-weight: 700;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.an-cart-title .el-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}

.an-cart-list {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* 列表项动画 */
.an-cart-item-enter-active,
.an-cart-item-leave-active {
    transition: all 0.4s ease;
}
.an-cart-item-enter-from,
.an-cart-item-leave-to {
    opacity: 0;
    transform: translateX(30px);
}

.an-cart-item {
    display: flex;
    align-items: center;
    gap: 20px;
    background: white;
    border-radius: 16px;
    padding: 16px 24px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
    transition: all 0.3s ease;
}

.an-cart-item:hover {
    box-shadow: 0 8px 24px rgba(102, 126, 234, 0.12);
}

.an-cart-img-wrap {
    width: 80px;
    height: 80px;
    border-radius: 12px;
    overflow: hidden;
    flex-shrink: 0;
    cursor: pointer;
    background: #f5f5f5;
}

.an-cart-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}

.an-cart-img:hover {
    transform: scale(1.1);
}

.an-cart-info {
    flex: 1;
    min-width: 0;
}

.an-cart-name {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin: 0 0 6px;
    cursor: pointer;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.an-cart-name:hover {
    color: #667eea;
}

.an-cart-price {
    font-size: 14px;
    color: #999;
}

.an-cart-quantity {
    flex-shrink: 0;
}

.an-cart-subtotal {
    text-align: right;
    min-width: 100px;
    flex-shrink: 0;
}

.an-cart-subtotal-label {
    display: block;
    font-size: 12px;
    color: #999;
}

.an-cart-subtotal-price {
    font-size: 18px;
    font-weight: 700;
    color: #ff4757;
}

/* 底部结算栏 */
.an-cart-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 24px;
    padding: 20px 28px;
    background: white;
    border-radius: 16px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.05);
}

.an-cart-footer-right {
    display: flex;
    align-items: center;
    gap: 24px;
}

.an-cart-summary {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 4px;
}

.an-cart-summary-count {
    font-size: 14px;
    color: #666;
}

.an-cart-total-price {
    font-size: 28px;
    color: #ff4757;
}

.an-cart-checkout {
    padding: 14px 40px;
    font-size: 16px;
    font-weight: 600;
}

@media (max-width: 768px) {
    .an-cart-item {
        flex-wrap: wrap;
        gap: 12px;
        padding: 16px;
    }

    .an-cart-footer {
        flex-direction: column;
        gap: 16px;
    }

    .an-cart-footer-right {
        width: 100%;
        justify-content: space-between;
    }
}
</style>
