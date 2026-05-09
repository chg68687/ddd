<template>
    <div class="an-icons-page">
        <anHeader />

        <main class="an-icons-main">
            <div class="an-container">
                <h2 class="an-page-title">ElementPlus 图标与徽章展示</h2>
                <p class="an-page-desc">展示 ElementPlus 图标组件和徽章组件的使用</p>

                <div class="an-icons-grid">
                    <!-- 图标1：消息 - 带徽章 -->
                    <div class="an-icon-card">
                        <el-badge :value="12" class="an-badge-item">
                            <el-button circle>
                                <el-icon><Message /></el-icon>
                            </el-button>
                        </el-badge>
                        <span class="an-icon-label">消息</span>
                    </div>

                    <!-- 图标2：通知 - 带徽章 -->
                    <div class="an-icon-card">
                        <el-badge :value="3" class="an-badge-item">
                            <el-button circle>
                                <el-icon><Bell /></el-icon>
                            </el-button>
                        </el-badge>
                        <span class="an-icon-label">通知</span>
                    </div>

                    <!-- 图标3：购物车 - 带徽章 -->
                    <div class="an-icon-card">
                        <el-badge :value="5" class="an-badge-item">
                            <el-button circle>
                                <el-icon><ShoppingCart /></el-icon>
                            </el-button>
                        </el-badge>
                        <span class="an-icon-label">购物车</span>
                    </div>

                    <!-- 图标4：用户 - 带红点徽章 -->
                    <div class="an-icon-card">
                        <el-badge is-dot class="an-badge-item">
                            <el-button circle>
                                <el-icon><User /></el-icon>
                            </el-button>
                        </el-badge>
                        <span class="an-icon-label">用户</span>
                    </div>

                    <!-- 图标5：设置 - 带徽章 -->
                    <div class="an-icon-card">
                        <el-badge :value="newFeatures" class="an-badge-item">
                            <el-button circle>
                                <el-icon><Setting /></el-icon>
                            </el-button>
                        </el-badge>
                        <span class="an-icon-label">设置</span>
                    </div>
                </div>

                <!-- 徽章类型展示 -->
                <section class="an-badge-section">
                    <h3 class="an-section-title">徽章类型</h3>
                    <div class="an-badge-types">
                        <div class="an-badge-type">
                            <el-badge :value="200" :max="99">
                                <el-button>评论</el-button>
                            </el-badge>
                            <span class="an-type-label">最大值限制</span>
                        </div>
                        <div class="an-badge-type">
                            <el-badge value="new">
                                <el-button>回复</el-button>
                            </el-badge>
                            <span class="an-type-label">自定义内容</span>
                        </div>
                        <div class="an-badge-type">
                            <el-badge value="hot">
                                <el-button>热门</el-button>
                            </el-badge>
                            <span class="an-type-label">热门标记</span>
                        </div>
                        <div class="an-badge-type">
                            <el-badge is-dot>
                                <el-button>查询</el-button>
                            </el-badge>
                            <span class="an-type-label">小红点</span>
                        </div>
                    </div>
                </section>
            </div>
        </main>

        <anFooter />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { Message, Bell, ShoppingCart, User, Setting } from '@element-plus/icons-vue'
import anHeader from '../components/anHeader.vue'
import anFooter from '../components/anFooter.vue'

const newFeatures = ref(8)
</script>

<style scoped>
.an-icons-page {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
}

.an-icons-main {
    flex: 1;
    padding: 40px 0;
    background: linear-gradient(135deg, #f5f7fa 0%, #e4e8ec 100%);
}

.an-container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.an-page-title {
    font-size: 36px;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 10px;
}

.an-page-desc {
    text-align: center;
    color: #666;
    font-size: 16px;
    margin-bottom: 50px;
}

.an-icons-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 30px;
    margin-bottom: 60px;
}

.an-icon-card {
    background: white;
    border-radius: 16px;
    padding: 30px 20px;
    text-align: center;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
}

.an-icon-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
}

.an-badge-item {
    display: block;
    margin-bottom: 15px;
}

.an-badge-item .el-button {
    width: 60px;
    height: 60px;
    font-size: 24px;
}

.an-icon-label {
    font-size: 16px;
    font-weight: 600;
    color: #333;
}

.an-section-title {
    font-size: 28px;
    font-weight: 700;
    color: #333;
    text-align: center;
    margin-bottom: 30px;
}

.an-badge-section {
    background: white;
    border-radius: 20px;
    padding: 40px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
}

.an-badge-types {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 30px;
}

.an-badge-type {
    text-align: center;
}

.an-badge-type .el-button {
    width: 100%;
}

.an-type-label {
    display: block;
    margin-top: 15px;
    font-size: 14px;
    color: #666;
}

@media (max-width: 992px) {
    .an-icons-grid {
        grid-template-columns: repeat(3, 1fr);
    }
}

@media (max-width: 768px) {
    .an-icons-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .an-badge-types {
        grid-template-columns: repeat(2, 1fr);
    }

    .an-page-title {
        font-size: 28px;
    }
}

@media (max-width: 480px) {
    .an-icons-grid {
        grid-template-columns: 1fr;
    }

    .an-badge-types {
        grid-template-columns: 1fr;
    }
}
</style>
