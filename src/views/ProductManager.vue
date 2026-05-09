<template>
    <div class="page-container">
        <!-- 管理员信息卡片 -->
        <div class="admin-card">
            <div class="admin-avatar">安</div>
            <div class="admin-info">
                <h2 class="admin-name">管理员：安扬</h2>
                <p class="admin-id">工号：23001010119</p>
            </div>
        </div>

        <!-- 商品管理卡片 -->
        <div class="product-card">
            <h3 class="card-title">商品管理</h3>

            <!-- 添加商品区域 -->
            <div class="add-section">
                <input
                    v-model="newProduct"
                    type="text"
                    class="product-input"
                    placeholder="请输入商品名称..."
                    @keyup.enter="addProduct"
                />
                <button class="add-btn" @click="addProduct">添加商品</button>
            </div>

            <!-- 错误提示 -->
            <p v-if="errorMsg" class="error-msg">{{ errorMsg }}</p>

            <!-- 商品列表 -->
            <div class="product-list-section">
                <h4 class="list-title">
                    商品列表
                    <span class="product-count">({{ productList.length }} 件)</span>
                </h4>
                <ul class="product-list">
                    <li v-for="(product, index) in productList" :key="index" class="product-item">
                        <span class="product-name">{{ product }}</span>
                        <button class="delete-btn" @click="removeProduct(index)">删除</button>
                    </li>
                </ul>
                <p v-if="productList.length === 0" class="empty-tip">暂无商品，请添加</p>
            </div>
        </div>
    </div>
</template>

<script setup>
/**
 * ProductManager 商品管理组件
 * 使用 Vue 组合式 API 实现
 * 功能：管理员信息展示、商品增删管理
 */
import { ref, reactive } from 'vue'

// 管理员信息
const admin = reactive({
    name: '安扬',
    id: '23001010119'
})

// 新商品输入
const newProduct = ref('')

// 错误提示
const errorMsg = ref('')

// 商品列表 - 使用 reactive 定义数组
const productList = reactive(['苹果', '橘子', '香蕉', '葡萄'])

/**
 * 添加商品
 * 验证：商品名不能为空
 */
const addProduct = () => {
    const productName = newProduct.value.trim()

    // 验证为空
    if (!productName) {
        errorMsg.value = '商品名称不能为空！'
        return
    }

    // 验证重复
    if (productList.includes(productName)) {
        errorMsg.value = '该商品已存在！'
        return
    }

    // 添加商品
    productList.push(productName)
    newProduct.value = ''
    errorMsg.value = ''
}

/**
 * 删除商品
 * @param {number} index - 商品索引
 */
const removeProduct = (index) => {
    productList.splice(index, 1)
}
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
/* 页面容器 */
.page-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 25px;
    padding: 40px 20px;
    max-width: 600px;
    margin: 0 auto;
}

/* 管理员卡片 */
.admin-card {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 20px;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 25px 35px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

/* 管理员头像 */
.admin-avatar {
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 28px;
    font-weight: bold;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

/* 管理员信息 */
.admin-info {
    flex: 1;
}

.admin-name {
    color: #2c3e50;
    font-size: 24px;
    margin: 0 0 8px 0;
    font-weight: 600;
}

.admin-id {
    color: #7f8c8d;
    font-size: 14px;
    margin: 0;
}

/* 商品管理卡片 */
.product-card {
    width: 100%;
    background: rgba(255, 255, 255, 0.95);
    border-radius: 20px;
    padding: 35px;
    box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.card-title {
    color: #667eea;
    font-size: 26px;
    margin: 0 0 25px 0;
    text-align: center;
    font-weight: 600;
}

/* 添加商品区域 */
.add-section {
    display: flex;
    gap: 12px;
    margin-bottom: 15px;
}

.product-input {
    flex: 1;
    padding: 14px 20px;
    border: 2px solid #e0e0e0;
    border-radius: 12px;
    font-size: 16px;
    transition: border-color 0.3s ease;
    outline: none;
}

.product-input:focus {
    border-color: #667eea;
}

.add-btn {
    padding: 14px 28px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    border-radius: 12px;
    font-size: 16px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
}

.add-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
}

/* 错误提示 */
.error-msg {
    color: #e74c3c;
    font-size: 14px;
    margin: 0 0 15px 0;
    padding: 10px 15px;
    background: #fdeaea;
    border-radius: 8px;
    border-left: 4px solid #e74c3c;
}

/* 商品列表区域 */
.product-list-section {
    margin-top: 25px;
}

.list-title {
    color: #2c3e50;
    font-size: 18px;
    margin: 0 0 15px 0;
    display: flex;
    align-items: center;
    gap: 10px;
}

.product-count {
    color: #7f8c8d;
    font-size: 14px;
    font-weight: normal;
}

/* 商品列表 */
.product-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.product-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    background: #f8f9fa;
    border-radius: 12px;
    transition: all 0.3s ease;
}

.product-item:hover {
    background: #e9ecef;
    transform: translateX(5px);
}

.product-name {
    color: #2c3e50;
    font-size: 16px;
    font-weight: 500;
}

.delete-btn {
    padding: 8px 16px;
    background: #e74c3c;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 13px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.delete-btn:hover {
    background: #c0392b;
    transform: scale(1.05);
}

/* 空提示 */
.empty-tip {
    text-align: center;
    color: #95a5a6;
    font-size: 14px;
    padding: 30px;
    font-style: italic;
}
</style>
