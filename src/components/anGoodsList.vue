<template>
    <!-- 119安扬 - 商品列表组件 -->
    <section class="an-goods-list-section">
        <!-- 类别标题 -->
        <h2 v-if="categoryName" class="an-category-title">{{ categoryName }}</h2>

        <!-- 商品网格 -->
        <div class="an-goods-grid">
            <anGoods
                v-for="(goods, index) in goodsList"
                :key="index"
                :imageName="goods.imageName"
                :title="goods.title"
                :subtitle="goods.subtitle"
                :price="goods.price"
                :sales="goods.sales"
                :tag="goods.tag"
                :promotion="goods.promotion"
                @add="handleAdd(goods)"
            />
        </div>
    </section>
</template>

<script setup>
/**
 * anGoodsList 商品列表组件
 * 119安扬 - 展示多个商品
 * 使用 Vue3 组合式 API
 * 
 * Props:
 * - categoryName: 类别名称
 * - goodsList: 商品数组，每个元素包含 anGoods 所需的所有属性
 */
import anGoods from './anGoods.vue'

// 定义 props
const props = defineProps({
    categoryName: {
        type: String,
        default: ''
    },
    goodsList: {
        type: Array,
        required: true,
        // 数组元素格式：{ imageName, title, subtitle, price, sales, tag, promotion }
        default: () => []
    }
})

// 定义 emits
const emit = defineEmits(['add'])

/**
 * 处理商品添加事件
 * @param {Object} goods - 商品信息
 */
const handleAdd = (goods) => {
    emit('add', goods)
}
</script>

<style scoped>
/* 商品列表区域 */
.an-goods-list-section {
    width: 100%;
    padding: 20px 0;
}

/* 类别标题 */
.an-category-title {
    font-size: 24px;
    font-weight: 700;
    color: #333;
    margin: 0 0 25px 0;
    padding-left: 15px;
    border-left: 4px solid #667eea;
}

/* 商品网格 */
.an-goods-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 25px;
    justify-items: center;
}

/* 响应式适配 */
@media (max-width: 1200px) {
    .an-goods-grid {
        grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
        gap: 20px;
    }
}

@media (max-width: 768px) {
    .an-category-title {
        font-size: 20px;
        margin-bottom: 20px;
    }

    .an-goods-grid {
        grid-template-columns: repeat(2, 1fr);
        gap: 15px;
    }
}

@media (max-width: 480px) {
    .an-goods-grid {
        grid-template-columns: 1fr;
    }
}
</style>
