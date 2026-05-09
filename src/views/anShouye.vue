<template>
    <!-- 119安扬 - 商城首页 -->
    <div class="an-shouye-page">
        <!-- 头部组件 -->
        <anHeader />

        <!-- 主要内容区域 -->
        <main class="an-main-content">
            <!-- 轮播横幅 -->
            <section class="an-banner-section">
                <div class="an-banner-content">
                    <h2 class="an-banner-title">119安扬 - 品质商城</h2>
                    <p class="an-banner-subtitle">精选好物，品质生活</p>
                </div>
            </section>

            <!-- 商品列表区域 -->
            <section class="an-goods-section">
                <div class="an-container">
                    <!-- 热门推荐 -->
                    <anGoodsList
                        categoryName="🔥 热门推荐"
                        :goodsList="hotGoods"
                        @add="handleAdd"
                    />

                    <!-- 数码电器 -->
                    <anGoodsList
                        categoryName="💻 数码电器"
                        :goodsList="digitalGoods"
                        @add="handleAdd"
                    />

                    <!-- 美妆护肤 -->
                    <anGoodsList
                        categoryName="💄 美妆护肤"
                        :goodsList="beautyGoods"
                        @add="handleAdd"
                    />

                    <!-- 食品饮料 -->
                    <anGoodsList
                        categoryName="🍔 食品饮料"
                        :goodsList="foodGoods"
                        @add="handleAdd"
                    />
                </div>
            </section>
        </main>

        <!-- 底部组件 -->
        <anFooter />
    </div>
</template>

<script setup>
/**
 * anShouye 商城首页组件
 * 119安扬 - 商品展示首页
 * 使用 Vue3 组合式 API
 * 包含 anHeader、anFooter 和 4个 anGoodsList 组件
 */
import anHeader from '../components/anHeader.vue'
import anFooter from '../components/anFooter.vue'
import anGoodsList from '../components/anGoodsList.vue'

// 热门推荐商品数据（使用图片1-4）
const hotGoods = [
    {
        imageName: '1.jpg',
        title: '智能手表 Pro',
        subtitle: '政府 | 已补贴¥50',
        price: 1299,
        sales: '10万+',
        tag: '自营'
    },
    {
        imageName: '2.jpg',
        title: '无线降噪耳机',
        subtitle: '京东支付已预减¥30',
        price: 599,
        sales: '5万+',
        tag: '热卖'
    },
    {
        imageName: '3.jpg',
        title: '时尚太阳镜',
        subtitle: '限时特惠',
        price: 299,
        sales: '2万+',
        tag: '新品'
    },
    {
        imageName: '4.jpg',
        title: '拍立得相机',
        subtitle: '送相纸10张',
        price: 899,
        sales: '1万+',
        tag: '自营'
    }
]

// 数码电器商品数据（使用图片5-8）
const digitalGoods = [
    {
        imageName: '5.jpg',
        title: '运动跑鞋',
        subtitle: '专业缓震科技',
        price: 499,
        sales: '8万+',
        tag: '自营'
    },
    {
        imageName: '6.jpg',
        title: '护肤套装',
        subtitle: '补水保湿三件套',
        price: 399,
        sales: '3万+',
        tag: '热卖'
    },
    {
        imageName: '7.jpg',
        title: '经典香水',
        subtitle: '持久留香24小时',
        price: 699,
        sales: '2万+',
        tag: '新品'
    },
    {
        imageName: '8.jpg',
        title: '洗护套装',
        subtitle: '天然植物精华',
        price: 199,
        sales: '6万+',
        tag: '自营'
    }
]

// 美妆护肤商品数据（使用图片9-10和1-2）
const beautyGoods = [
    {
        imageName: '9.jpg',
        title: '彩妆套装',
        subtitle: '新手入门必备',
        price: 459,
        sales: '4万+',
        tag: '自营'
    },
    {
        imageName: '10.jpg',
        title: '保温杯',
        subtitle: '316不锈钢内胆',
        price: 129,
        sales: '12万+',
        tag: '热卖'
    },
    {
        imageName: '1.jpg',
        title: '智能手环',
        subtitle: '健康监测专家',
        price: 299,
        sales: '15万+',
        tag: '新品'
    },
    {
        imageName: '2.jpg',
        title: '蓝牙耳机',
        subtitle: '超长续航30小时',
        price: 199,
        sales: '20万+',
        tag: '自营'
    }
]

// 食品饮料商品数据（使用图片3-6）
const foodGoods = [
    {
        imageName: '3.jpg',
        title: '偏光墨镜',
        subtitle: 'UV400防护',
        price: 159,
        sales: '3万+',
        tag: '自营'
    },
    {
        imageName: '4.jpg',
        title: '复古相机',
        subtitle: '即拍即得',
        price: 799,
        sales: '8000+',
        tag: '新品'
    },
    {
        imageName: '5.jpg',
        title: '休闲运动鞋',
        subtitle: '透气舒适',
        price: 359,
        sales: '5万+',
        tag: '热卖'
    },
    {
        imageName: '6.jpg',
        title: '护肤精华',
        subtitle: '深层滋养修复',
        price: 599,
        sales: '2万+',
        tag: '自营'
    }
]

/**
 * 处理商品添加事件
 * @param {Object} goods - 商品信息
 */
const handleAdd = (goods) => {
    console.log('119安扬 - 添加商品：', goods)
    // 可以在这里添加购物车逻辑
    alert(`已将「${goods.title}」添加到购物车`)
}
</script>

<style scoped>
/* 页面容器 */
.an-shouye-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background: #f5f5f5;
}

/* 主要内容区域 */
.an-main-content {
    flex: 1;
}

/* 轮播横幅 */
.an-banner-section {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 80px 20px;
    text-align: center;
}

.an-banner-content {
    max-width: 800px;
    margin: 0 auto;
}

.an-banner-title {
    color: white;
    font-size: 48px;
    font-weight: 700;
    margin: 0 0 20px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
}

.an-banner-subtitle {
    color: rgba(255, 255, 255, 0.9);
    font-size: 20px;
    margin: 0;
}

/* 商品列表区域 */
.an-goods-section {
    padding: 60px 20px;
}

/* 通用容器 */
.an-container {
    max-width: 1200px;
    margin: 0 auto;
}

/* 商品列表间距 */
.an-container > * {
    margin-bottom: 50px;
}

.an-container > *:last-child {
    margin-bottom: 0;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-banner-section {
        padding: 50px 20px;
    }

    .an-banner-title {
        font-size: 32px;
    }

    .an-banner-subtitle {
        font-size: 16px;
    }

    .an-goods-section {
        padding: 40px 15px;
    }

    .an-container > * {
        margin-bottom: 30px;
    }
}
</style>
