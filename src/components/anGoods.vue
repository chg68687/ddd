<template>
    <!-- 119安扬 - 商品展示组件 -->
    <div class="an-goods-card">
        <!-- 商品图片区域 -->
        <div class="an-goods-image-wrapper">
            <img :src="getImageUrl(imageName)" :alt="title" class="an-goods-image" />
            <!-- 标签 -->
            <span v-if="tag" class="an-goods-tag">{{ tag }}</span>
        </div>

        <!-- 商品信息区域 -->
        <div class="an-goods-info">
            <!-- 标题 -->
            <h3 class="an-goods-title">{{ title }}</h3>

            <!-- 副标题/描述 -->
            <p v-if="subtitle" class="an-goods-subtitle">{{ subtitle }}</p>

            <!-- 促销信息 -->
            <div v-if="promotion" class="an-goods-promotion">
                <span class="an-promotion-text">{{ promotion }}</span>
            </div>

            <!-- 价格区域 -->
            <div class="an-goods-price-row">
                <span class="an-goods-price">¥{{ price }}</span>
                <span v-if="sales" class="an-goods-sales">销量{{ sales }}</span>
            </div>

            <!-- 添加按钮 -->
            <button class="an-goods-add-btn" @click="handleAdd">
                <span class="an-add-icon">+</span>
            </button>
        </div>
    </div>
</template>

<script setup>
/**
 * anGoods 商品展示组件
 * 119安扬 - 商品信息展示
 * 使用 Vue3 组合式 API
 * 
 * Props:
 * - imageName: 图片名称（如：1.jpg）
 * - title: 商品标题
 * - subtitle: 副标题/描述（可选）
 * - price: 价格
 * - sales: 销量（可选）
 * - tag: 标签，如"自营"（可选）
 * - promotion: 促销信息（可选）
 */

// 定义 props
const props = defineProps({
    imageName: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true
    },
    subtitle: {
        type: String,
        default: ''
    },
    price: {
        type: [Number, String],
        required: true
    },
    sales: {
        type: String,
        default: ''
    },
    tag: {
        type: String,
        default: ''
    },
    promotion: {
        type: String,
        default: ''
    }
})

// 定义 emits
const emit = defineEmits(['add'])

/**
 * 引用本地图片
 * 图片位置：public/img 目录
 * @param {string} name - 图片文件名
 * @returns {string} 图片完整路径
 */
const getImageUrl = (name) => {
    return `/img/${name}`
}

/**
 * 处理添加按钮点击
 */
const handleAdd = () => {
    emit('add', {
        imageName: props.imageName,
        title: props.title,
        price: props.price
    })
}
</script>

<style scoped>
/* 商品卡片容器 */
.an-goods-card {
    width: 100%;
    max-width: 280px;
    background: white;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
    position: relative;
}

.an-goods-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* 图片区域 */
.an-goods-image-wrapper {
    position: relative;
    width: 100%;
    height: 200px;
    overflow: hidden;
    background: #f5f5f5;
}

.an-goods-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
}

.an-goods-card:hover .an-goods-image {
    transform: scale(1.05);
}

/* 标签 */
.an-goods-tag {
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 4px 10px;
    background: linear-gradient(135deg, #ff6b6b 0%, #ee5a5a 100%);
    color: white;
    font-size: 12px;
    font-weight: 600;
    border-radius: 4px;
}

/* 商品信息区域 */
.an-goods-info {
    padding: 15px;
    position: relative;
}

/* 商品标题 */
.an-goods-title {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin: 0 0 8px 0;
    line-height: 1.4;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
}

/* 副标题 */
.an-goods-subtitle {
    font-size: 13px;
    color: #666;
    margin: 0 0 8px 0;
    line-height: 1.4;
}

/* 促销信息 */
.an-goods-promotion {
    margin-bottom: 10px;
}

.an-promotion-text {
    font-size: 12px;
    color: #999;
}

/* 价格区域 */
.an-goods-price-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.an-goods-price {
    font-size: 20px;
    font-weight: 700;
    color: #ff6b6b;
}

.an-goods-sales {
    font-size: 12px;
    color: #999;
}

/* 添加按钮 */
.an-goods-add-btn {
    position: absolute;
    bottom: 15px;
    right: 15px;
    width: 36px;
    height: 36px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    border: none;
    border-radius: 50%;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s ease;
    box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
}

.an-goods-add-btn:hover {
    transform: scale(1.1);
    box-shadow: 0 6px 15px rgba(102, 126, 234, 0.4);
}

.an-add-icon {
    color: white;
    font-size: 20px;
    font-weight: 300;
    line-height: 1;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-goods-card {
        max-width: 100%;
    }

    .an-goods-image-wrapper {
        height: 180px;
    }
}
</style>
