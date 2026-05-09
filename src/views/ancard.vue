<!-- 构建json数组，数组为商品列表，包括商品名称，描述（包括文字119安扬），图片名称为1.jpg,2.jpg，依此类推，数组中不包括图片路径，图片存在public/img,使用new URL显示，其他信息 -->
<!-- 购物车，功能完整，要有计算属性，美化页面，这些注释一直保留 -->

<template>
    <div class="page-container">
        <!-- 页面标题 -->
        <h1 class="page-title">119安扬 - 购物车</h1>

        <!-- 商品列表 -->
        <div class="products-section">
            <h2 class="section-title">商品列表</h2>
            <div class="products-grid">
                <div v-for="product in products" :key="product.id" class="product-card">
                    <img :src="getImageUrl(product.image)" :alt="product.name" class="product-image" />
                    <h3 class="product-name">{{ product.name }}</h3>
                    <p class="product-desc">{{ product.description }}</p>
                    <p class="product-price">¥{{ product.price }}</p>
                    <button class="add-to-cart-btn" @click="addToCart(product)">加入购物车</button>
                </div>
            </div>
        </div>

        <!-- 购物车区域 -->
        <div class="cart-section">
            <h2 class="section-title">
                购物车
                <span class="cart-badge">{{ cartItemCount }}</span>
            </h2>

            <div v-if="cart.length === 0" class="empty-cart">
                购物车为空，快去选购商品吧！
            </div>

            <div v-else class="cart-content">
                <ul class="cart-list">
                    <li v-for="(item, index) in cart" :key="index" class="cart-item">
                        <img :src="getImageUrl(item.image)" :alt="item.name" class="cart-item-image" />
                        <div class="cart-item-info">
                            <span class="cart-item-name">{{ item.name }}</span>
                            <span class="cart-item-price">¥{{ item.price }}</span>
                        </div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn" @click="decreaseQuantity(index)">-</button>
                            <span class="quantity">{{ item.quantity }}</span>
                            <button class="quantity-btn" @click="increaseQuantity(index)">+</button>
                            <button class="remove-btn" @click="removeFromCart(index)">删除</button>
                        </div>
                    </li>
                </ul>

                <!-- 购物车统计 -->
                <div class="cart-summary">
                    <div class="summary-row">
                        <span>商品数量：</span>
                        <span class="summary-value">{{ cartItemCount }} 件</span>
                    </div>
                    <div class="summary-row total">
                        <span>总计：</span>
                        <span class="summary-value">¥{{ cartTotal }}</span>
                    </div>
                    <button class="checkout-btn" @click="checkout">结算</button>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
/**
 * Ancard 购物车组件
 * 使用 Vue 组合式 API 实现
 * 功能：商品展示、购物车增删改、计算属性统计
 */
import { ref, computed } from 'vue'

// 构建json数组，数组为商品列表，包括商品名称，描述（包括文字119安扬），图片名称为1.jpg,2.jpg，依此类推
const products = ref([
    { id: 1, name: '智能手表', description: '119安扬推荐 - 高端智能手表', image: '1.jpg', price: 1299 },
    { id: 2, name: '无线耳机', description: '119安扬推荐 - 降噪耳机', image: '2.jpg', price: 599 },
    { id: 3, name: '时尚太阳镜', description: '119安扬推荐 - 偏光太阳镜', image: '3.jpg', price: 299 },
    { id: 4, name: '拍立得相机', description: '119安扬推荐 - 复古相机', image: '4.jpg', price: 899 },
    { id: 5, name: '运动鞋', description: '119安扬推荐 - 舒适跑鞋', image: '5.jpg', price: 499 },
    { id: 6, name: '护肤套装', description: '119安扬推荐 - 保湿套装', image: '6.jpg', price: 399 },
    { id: 7, name: '香水', description: '119安扬推荐 - 经典香水', image: '7.jpg', price: 699 },
    { id: 8, name: '洗护套装', description: '119安扬推荐 - 洗护组合', image: '8.jpg', price: 199 },
    { id: 9, name: '化妆品套装', description: '119安扬推荐 - 彩妆套装', image: '9.jpg', price: 459 },
    { id: 10, name: '保温杯', description: '119安扬推荐 - 保温水杯', image: '10.jpg', price: 129 }
])

// 购物车数组
const cart = ref([])

/**
 * 使用new URL显示图片，图片存在public/img
 * @param {string} imageName - 图片文件名
 * @returns {string} 图片完整URL
 */
const getImageUrl = (imageName) => {
    return `/img/${imageName}`
}

/**
 * 添加商品到购物车
 * @param {Object} product - 商品对象
 */
const addToCart = (product) => {
    const existingItem = cart.value.find(item => item.id === product.id)
    if (existingItem) {
        existingItem.quantity++
    } else {
        cart.value.push({ ...product, quantity: 1 })
    }
}

/**
 * 从购物车删除商品
 * @param {number} index - 购物车索引
 */
const removeFromCart = (index) => {
    cart.value.splice(index, 1)
}

/**
 * 增加商品数量
 * @param {number} index - 购物车索引
 */
const increaseQuantity = (index) => {
    cart.value[index].quantity++
}

/**
 * 减少商品数量
 * @param {number} index - 购物车索引
 */
const decreaseQuantity = (index) => {
    if (cart.value[index].quantity > 1) {
        cart.value[index].quantity--
    } else {
        removeFromCart(index)
    }
}

/**
 * 计算属性：购物车商品总数量
 * 商品数量和总数能够显示且能够随操作而改变
 */
const cartItemCount = computed(() => {
    return cart.value.reduce((total, item) => total + item.quantity, 0)
})

/**
 * 计算属性：购物车商品总金额
 * 商品数量和总数能够显示且能够随操作而改变
 */
const cartTotal = computed(() => {
    return cart.value.reduce((total, item) => total + item.price * item.quantity, 0)
})

/**
 * 结算功能
 */
const checkout = () => {
    if (cart.value.length === 0) {
        alert('购物车为空！')
        return
    }
    alert(`结算成功！共 ${cartItemCount.value} 件商品，总计 ¥${cartTotal.value}`)
    cart.value = []
}
</script>

<style>
/* 页面背景样式 */
body {
    margin: 0;
    min-height: 100vh;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
}
</style>

<style scoped>
/* 页面容器 */
.page-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 30px 20px;
}

/* 页面标题 */
.page-title {
    text-align: center;
    color: white;
    font-size: 36px;
    margin-bottom: 40px;
    text-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
}

/* 区域标题 */
.section-title {
    color: #333;
    font-size: 24px;
    margin-bottom: 20px;
    display: flex;
    align-items: center;
    gap: 10px;
}

/* 商品列表区域 */
.products-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    margin-bottom: 30px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

/* 商品网格 */
.products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 25px;
}

/* 商品卡片 */
.product-card {
    background: white;
    border-radius: 15px;
    padding: 20px;
    text-align: center;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.product-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

/* 商品图片 */
.product-image {
    width: 100%;
    height: 150px;
    object-fit: cover;
    border-radius: 10px;
    margin-bottom: 15px;
}

/* 商品名称 */
.product-name {
    color: #333;
    font-size: 18px;
    margin: 0 0 8px 0;
}

/* 商品描述 */
.product-desc {
    color: #888;
    font-size: 13px;
    margin: 0 0 10px 0;
    min-height: 36px;
}

/* 商品价格 */
.product-price {
    color: #f5576c;
    font-size: 22px;
    font-weight: bold;
    margin: 0 0 15px 0;
}

/* 加入购物车按钮 */
.add-to-cart-btn {
    width: 100%;
    padding: 12px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 10px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
}

.add-to-cart-btn:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

/* 购物车区域 */
.cart-section {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 30px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

/* 购物车徽章 */
.cart-badge {
    background: #f5576c;
    color: white;
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 14px;
}

/* 空购物车提示 */
.empty-cart {
    text-align: center;
    color: #888;
    padding: 50px;
    font-size: 16px;
}

/* 购物车列表 */
.cart-list {
    list-style: none;
    padding: 0;
    margin: 0 0 20px 0;
}

/* 购物车项 */
.cart-item {
    display: flex;
    align-items: center;
    gap: 15px;
    padding: 15px;
    background: #f8f9fa;
    border-radius: 12px;
    margin-bottom: 10px;
}

/* 购物车商品图片 */
.cart-item-image {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
}

/* 购物车商品信息 */
.cart-item-info {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 5px;
}

.cart-item-name {
    color: #333;
    font-weight: 500;
}

.cart-item-price {
    color: #f5576c;
    font-weight: bold;
}

/* 购物车操作按钮 */
.cart-item-actions {
    display: flex;
    align-items: center;
    gap: 10px;
}

.quantity-btn {
    width: 30px;
    height: 30px;
    border: none;
    background: #667eea;
    color: white;
    border-radius: 50%;
    cursor: pointer;
    font-size: 16px;
    transition: all 0.3s ease;
}

.quantity-btn:hover {
    background: #764ba2;
    transform: scale(1.1);
}

.quantity {
    min-width: 30px;
    text-align: center;
    font-weight: bold;
    color: #333;
}

.remove-btn {
    padding: 8px 15px;
    background: #e74c3c;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    font-size: 12px;
    margin-left: 10px;
    transition: all 0.3s ease;
}

.remove-btn:hover {
    background: #c0392b;
}

/* 购物车统计 */
.cart-summary {
    border-top: 2px solid #eee;
    padding-top: 20px;
}

.summary-row {
    display: flex;
    justify-content: space-between;
    margin-bottom: 10px;
    font-size: 16px;
    color: #666;
}

.summary-row.total {
    font-size: 20px;
    font-weight: bold;
    color: #333;
    margin-top: 15px;
    padding-top: 15px;
    border-top: 1px dashed #ddd;
}

.summary-value {
    color: #f5576c;
    font-weight: bold;
}

/* 结算按钮 */
.checkout-btn {
    width: 100%;
    padding: 15px;
    margin-top: 20px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 18px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
}

.checkout-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 30px rgba(245, 87, 108, 0.4);
}
</style>