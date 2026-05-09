<template>
    <div class="er-chart-wrapper">
        <h3 class="er-chart-title">网络商城购物系统 ER 图</h3>
        <div ref="mermaidRef" class="mermaid-container" v-html="svgContent" />
    </div>
</template>

<script setup>
/**
 * 网络商城购物系统 ER 图 - Mermaid 绘制
 * 119安扬
 */
import { ref, onMounted } from 'vue'
import mermaid from 'mermaid'

const mermaidRef = ref(null)
const svgContent = ref('')

const erDefinition = `
erDiagram
    USER ||--o{ ADDRESS : "拥有"
    USER ||--|| CART : "持有"
    USER ||--o{ ORDER : "下单"
    USER ||--o{ REVIEW : "发表"
    CATEGORY ||--o{ PRODUCT : "包含"
    PRODUCT ||--o{ CART_ITEM : "在购物车内"
    PRODUCT ||--o{ ORDER_ITEM : "在订单中"
    PRODUCT ||--o{ REVIEW : "被评价"
    CART ||--o{ CART_ITEM : "包含"
    ORDER ||--o{ ORDER_ITEM : "包含"
    ORDER |o--|| REVIEW : "可评价"

    USER {
        int id PK "主键"
        varchar username "用户名"
        varchar password "密码"
        varchar email "邮箱"
        varchar phone "手机号"
        datetime created_at "注册时间"
    }

    ADDRESS {
        int id PK "主键"
        int user_id FK "用户ID"
        varchar province "省"
        varchar city "市"
        varchar district "区"
        varchar detail "详细地址"
        boolean is_default "是否默认"
    }

    CATEGORY {
        int id PK "主键"
        varchar name "分类名称"
        int parent_id FK "父分类ID"
        int sort_order "排序"
    }

    PRODUCT {
        int id PK "主键"
        int category_id FK "分类ID"
        varchar name "商品名称"
        decimal price "价格"
        int stock "库存"
        varchar image "商品图片"
        text description "描述"
        tinyint status "状态:0下架1上架"
    }

    CART {
        int id PK "主键"
        int user_id FK "用户ID"
        datetime updated_at "更新时间"
    }

    CART_ITEM {
        int id PK "主键"
        int cart_id FK "购物车ID"
        int product_id FK "商品ID"
        int quantity "数量"
    }

    ORDER {
        int id PK "主键"
        int user_id FK "用户ID"
        int address_id FK "地址ID"
        decimal total_amount "订单总价"
        varchar status "状态"
        datetime created_at "下单时间"
    }

    ORDER_ITEM {
        int id PK "主键"
        int order_id FK "订单ID"
        int product_id FK "商品ID"
        int quantity "数量"
        decimal unit_price "单价"
    }

    REVIEW {
        int id PK "主键"
        int user_id FK "用户ID"
        int product_id FK "商品ID"
        int order_id FK "订单ID"
        int rating "评分1-5"
        text content "评价内容"
        datetime created_at "评价时间"
    }
`

onMounted(async () => {
    mermaid.initialize({
        startOnLoad: false,
        theme: 'default',
        er: {
            diagramPadding: 24,
            entityPadding: 16,
            useMaxWidth: true
        }
    })
    try {
        const { svg } = await mermaid.render('shop-er-diagram', erDefinition)
        svgContent.value = svg
    } catch (e) {
        console.error('Mermaid ER图渲染失败', e)
    }
})
</script>

<style scoped>
.er-chart-wrapper {
    width: 100%;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    box-sizing: border-box;
    overflow-x: auto;
}
.er-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 20px 0;
    text-align: center;
}
.mermaid-container {
    display: flex;
    justify-content: center;
    min-height: 300px;
}
.mermaid-container :deep(svg) {
    max-width: 100%;
    height: auto;
}
</style>
