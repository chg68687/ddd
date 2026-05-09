<template>
    <!-- 119安扬 - 管理员端首页 -->
    <div class="an-admin-outer">
        <!-- 全局顶部 Header -->
        <AnHeaderBar>管理后台</AnHeaderBar>

        <div class="an-admin-layout">
        <!-- 左侧导航栏（transition 动画隐藏/显现）-->
        <transition name="an-aside-slide">
        <aside v-show="!isHidden" class="an-aside" :class="{ collapsed: isCollapsed }">
            <!-- LOGO -->
            <div class="an-aside-logo">
                <el-icon class="an-logo-icon"><Setting /></el-icon>
                <span v-if="!isCollapsed" class="an-logo-text">119安扬管理后台</span>
            </div>

            <!-- 导航菜单 -->
            <el-scrollbar class="an-aside-scroll">
                <el-menu
                    :default-active="activeMenu"
                    :collapse="isCollapsed"
                    :collapse-transition="false"
                    class="an-nav-menu"
                    @select="handleMenuSelect"
                >
                    <!-- 分类：首页 -->
                    <el-menu-item-group title="首页">
                        <el-menu-item index="/anindex">
                            <el-icon><HomeFilled /></el-icon>
                            <template #title>项目首页</template>
                        </el-menu-item>
                        <el-menu-item index="/anshouye">
                            <el-icon><Shop /></el-icon>
                            <template #title>商城首页</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：商品 -->
                    <el-menu-item-group title="商品管理">
                        <el-menu-item index="/anproductlist">
                            <el-icon><GoodsFilled /></el-icon>
                            <template #title>商品列表</template>
                        </el-menu-item>
                        <el-menu-item index="/ancart">
                            <el-icon><ShoppingCartFull /></el-icon>
                            <template #title>Pinia购物车</template>
                        </el-menu-item>
                        <el-menu-item index="/products">
                            <el-icon><Box /></el-icon>
                            <template #title>商品管理</template>
                        </el-menu-item>
                        <el-menu-item index="/ancard">
                            <el-icon><ShoppingCart /></el-icon>
                            <template #title>购物车</template>
                        </el-menu-item>
                        <el-menu-item index="/anapigoods">
                            <el-icon><Goods /></el-icon>
                            <template #title>API商品</template>
                        </el-menu-item>
                        <el-menu-item index="/anmovielist">
                            <el-icon><Film /></el-icon>
                            <template #title>电影列表</template>
                        </el-menu-item>
                        <el-menu-item index="/anmultiapi">
                            <el-icon><Connection /></el-icon>
                            <template #title>多接口数据</template>
                        </el-menu-item>
                        <el-menu-item index="/anmovieon">
                            <el-icon><Film /></el-icon>
                            <template #title>热映电影</template>
                        </el-menu-item>
                        <el-menu-item index="/angoodsmanage">
                            <el-icon><Management /></el-icon>
                            <template #title>本地商品管理</template>
                        </el-menu-item>
                        <el-menu-item index="/anlocalgoods">
                            <el-icon><Goods /></el-icon>
                            <template #title>本地商品展示</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：工具 -->
                    <el-menu-item-group title="工具组件">
                        <el-menu-item index="/antodo">
                            <el-icon><Checked /></el-icon>
                            <template #title>Todo清单</template>
                        </el-menu-item>
                        <el-menu-item index="/annav">
                            <el-icon><Compass /></el-icon>
                            <template #title>个人导航</template>
                        </el-menu-item>
                        <el-menu-item index="/ancombined">
                            <el-icon><Grid /></el-icon>
                            <template #title>组合页面</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：计数器 -->
                    <el-menu-item-group title="Vue基础">
                        <el-menu-item index="/anfirst">
                            <el-icon><Plus /></el-icon>
                            <template #title>选项式计数器</template>
                        </el-menu-item>
                        <el-menu-item index="/anref">
                            <el-icon><DataLine /></el-icon>
                            <template #title>组合式API</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：动画 -->
                    <el-menu-item-group title="动画演示">
                        <el-menu-item index="/antransition">
                            <el-icon><MagicStick /></el-icon>
                            <template #title>Transition动画</template>
                        </el-menu-item>
                        <el-menu-item index="/ananimatecss">
                            <el-icon><Star /></el-icon>
                            <template #title>Animate.css</template>
                        </el-menu-item>
                        <el-menu-item index="/anicons">
                            <el-icon><Picture /></el-icon>
                            <template #title>图标徽章</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：图表 -->
                    <el-menu-item-group title="数据可视化">
                        <el-menu-item index="/chartsview">
                            <el-icon><OfficeBuilding /></el-icon>
                            <template #title>RAG流程图</template>
                        </el-menu-item>
                        <el-menu-item index="/anechartsline">
                            <el-icon><TrendCharts /></el-icon>
                            <template #title>堆叠折线图</template>
                        </el-menu-item>
                        <el-menu-item index="/myecharts">
                            <el-icon><DataAnalysis /></el-icon>
                            <template #title>ECharts图表集</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：用户 -->
                    <el-menu-item-group title="用户管理">
                        <el-menu-item index="/anuserlist">
                            <el-icon><User /></el-icon>
                            <template #title>用户列表</template>
                        </el-menu-item>
                    </el-menu-item-group>

                    <!-- 分类：页面 -->
                    <el-menu-item-group title="其他页面">
                        <el-menu-item index="/page1">
                            <el-icon><Document /></el-icon>
                            <template #title>页面一</template>
                        </el-menu-item>
                        <el-menu-item index="/page2">
                            <el-icon><Document /></el-icon>
                            <template #title>页面二</template>
                        </el-menu-item>
                        <el-menu-item index="/page3">
                            <el-icon><Document /></el-icon>
                            <template #title>页面三</template>
                        </el-menu-item>
                    </el-menu-item-group>
                </el-menu>
            </el-scrollbar>
        </aside>
        </transition>

        <!-- 右侧主体 -->
        <div class="an-main-wrapper">
            <!-- 顶部 Header -->
            <header class="an-header">
                <div class="an-header-left">
                    <!-- 侧边栏隐藏/显现切换按钮 -->
                    <button class="an-sidebar-toggle" @click="toggleSidebar" :title="isHidden ? '展开侧边栏' : '隐藏侧边栏'">
                        <transition name="an-icon-flip" mode="out-in">
                            <el-icon :key="isHidden ? 'expand' : 'fold'" class="an-toggle-icon-inner">
                                <Expand v-if="isHidden" />
                                <Fold v-else />
                            </el-icon>
                        </transition>
                        <span class="an-toggle-text">{{ isHidden ? '展开菜单' : '隐藏菜单' }}</span>
                    </button>
                    <!-- 折叠/展开（宽度压缩）按钮 -->
                    <el-icon v-if="!isHidden" class="an-collapse-btn" @click="isCollapsed = !isCollapsed" :title="isCollapsed ? '展开' : '折叠'">
                        <Expand v-if="isCollapsed" />
                        <Fold v-else />
                    </el-icon>
                    <!-- 面包屑 -->
                    <el-breadcrumb separator="/">
                        <el-breadcrumb-item>管理后台</el-breadcrumb-item>
                        <el-breadcrumb-item>{{ currentPageName }}</el-breadcrumb-item>
                    </el-breadcrumb>
                </div>
                <div class="an-header-right">
                    <!-- 暗黑模式切换按钮 -->
                    <anDarkToggle />
                    <el-tag type="success">119安扬</el-tag>
                    <el-avatar :size="36" style="background: linear-gradient(135deg,#667eea,#764ba2)">安</el-avatar>
                </div>
            </header>

            <!-- 内容区域 Main（嵌套路由） -->
            <main class="an-main-content">
                <router-view />
            </main>
        </div>
    </div>

    <!-- 全局底部 Footer -->
    <AnFooterBar />
    </div>
</template>

<script setup>
/**
 * anAdmin 管理员端首页
 * 119安扬 - 后台管理布局
 * 使用 Vue3 组合式 API + 嵌套路由
 * 左侧 Aside 包含所有 views 组件的超链接，分类展示，带 ElementPlus 图标
 */
import { ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import anDarkToggle from '../components/anDarkToggle.vue'
import AnHeaderBar from '../components/AnHeaderBar.vue'
import AnFooterBar from '../components/AnFooterBar.vue'
import {
    HomeFilled, Shop, Box, ShoppingCart, Checked, Compass,
    Grid, Plus, DataLine, MagicStick, Star, Picture,
    Document, Expand, Fold, Setting, Goods, Film, Connection,
    Management, TrendCharts, DataAnalysis, User, GoodsFilled, ShoppingCartFull, OfficeBuilding
} from '@element-plus/icons-vue'

const router = useRouter()
const route = useRoute()

// 侧边栏是否折叠（宽度压缩到64px）
const isCollapsed = ref(false)
// 侧边栏是否完全隐藏（transition 动画）
const isHidden = ref(false)

/**
 * 切换侧边栏完全显示/隐藏
 * 隐藏时顺带取消折叠，避免状态混乱
 */
const toggleSidebar = () => {
    isHidden.value = !isHidden.value
    if (!isHidden.value) isCollapsed.value = false
}

// 当前激活菜单
const activeMenu = computed(() => route.path)

// 路由名称映射
const routeNameMap = {
    '/anindex': '项目首页',
    '/anshouye': '商城首页',
    '/anproductlist': '商品列表',
    '/anproductdetail': '商品详情',
    '/ancart': 'Pinia购物车',
    '/products': '商品管理',
    '/ancard': '购物车',
    '/antodo': 'Todo清单',
    '/annav': '个人导航',
    '/ancombined': '组合页面',
    '/anfirst': '选项式计数器',
    '/anref': '组合式API',
    '/antransition': 'Transition动画',
    '/ananimatecss': 'Animate.css',
    '/anicons': '图标徽章',
    '/anapigoods': 'API商品',
    '/anmovielist': '电影列表',
    '/anmultiapi': '多接口数据',
    '/anlocalgoods': '本地商品展示',
    '/angoodsmanage': '本地商品管理',
    '/anechartsline': '堆叠折线图',
    '/chartsview': 'RAG流程图',
    '/myecharts': 'ECharts图表集',
    '/anuserlist': '用户列表',
    '/anuserdetail': '用户详情',
    '/anmovieon': '热映电影',
    '/anmoviedetail': '电影详情',
    '/page1': '页面一',
    '/page2': '页面二',
    '/page3': '页面三',
}

// 当前页面名称（面包屑）
const currentPageName = computed(() => {
    const path = route.path
    if (path.startsWith('/anproductdetail/')) return '商品详情'
    if (path.startsWith('/anuserdetail/')) return '用户详情'
    if (path.startsWith('/anmoviedetail/')) return '电影详情'
    return routeNameMap[path] || '首页'
})

/**
 * 点击菜单项跳转路由
 * @param {string} path - 路由路径
 */
const handleMenuSelect = (path) => {
    router.push(path)
}
</script>

<style scoped>
/* ===== 左侧 Aside 滑动动画 ===== */
.an-aside-slide-enter-active,
.an-aside-slide-leave-active {
    transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1),
                min-width 0.35s cubic-bezier(0.4, 0, 0.2, 1),
                opacity 0.35s ease;
    overflow: hidden;
}
.an-aside-slide-enter-from,
.an-aside-slide-leave-to {
    width: 0 !important;
    min-width: 0 !important;
    opacity: 0;
}
.an-aside-slide-enter-to,
.an-aside-slide-leave-from {
    width: 240px;
    min-width: 240px;
    opacity: 1;
}

/* 图标翻转动画 */
.an-icon-flip-enter-active,
.an-icon-flip-leave-active {
    transition: transform 0.2s ease, opacity 0.2s ease;
}
.an-icon-flip-enter-from  { transform: rotate(-90deg); opacity: 0; }
.an-icon-flip-leave-to    { transform: rotate(90deg);  opacity: 0; }

/* 整体布局：flex 横向 */
.an-admin-layout {
    display: flex;
    height: 100vh;
    overflow: hidden;
    background: #f0f2f5;
}

/* ===== 左侧 Aside ===== */
.an-aside {
    width: 240px;
    min-width: 240px;
    height: 100vh;
    background: linear-gradient(180deg, #1a1a2e 0%, #16213e 100%);
    display: flex;
    flex-direction: column;
    transition: width 0.3s ease, min-width 0.3s ease;
    overflow: hidden;
}

.an-aside.collapsed {
    width: 64px;
    min-width: 64px;
}

/* Logo 区域 */
.an-aside-logo {
    height: 64px;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 0 20px;
    background: rgba(102, 126, 234, 0.2);
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    flex-shrink: 0;
    overflow: hidden;
    white-space: nowrap;
}

.an-logo-icon {
    font-size: 26px;
    color: #667eea;
    flex-shrink: 0;
}

.an-logo-text {
    color: white;
    font-size: 15px;
    font-weight: 700;
}

/* 滚动区域 */
.an-aside-scroll {
    flex: 1;
}

/* 菜单样式覆盖 */
.an-nav-menu {
    border-right: none !important;
    background: transparent !important;
    --el-menu-bg-color: transparent;
    --el-menu-text-color: rgba(255,255,255,0.75);
    --el-menu-hover-bg-color: rgba(102,126,234,0.2);
    --el-menu-active-color: #667eea;
    --el-menu-item-height: 44px;
}

/* 分组标题 */
:deep(.el-menu-item-group__title) {
    color: rgba(255, 255, 255, 0.35) !important;
    font-size: 11px;
    padding: 12px 20px 4px;
    letter-spacing: 1px;
}

:deep(.el-menu-item) {
    border-radius: 8px;
    margin: 2px 8px;
    padding-left: 16px !important;
}

:deep(.el-menu-item.is-active) {
    background: linear-gradient(90deg, #667eea, #764ba2) !important;
    color: white !important;
}

:deep(.el-menu--collapse .el-menu-item) {
    padding-left: 0 !important;
    display: flex;
    justify-content: center;
}

/* ===== 右侧 Header + Main ===== */
.an-main-wrapper {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
}

/* 顶部 Header */
.an-header {
    height: 64px;
    background: white;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    flex-shrink: 0;
    z-index: 10;
}

.an-header-left {
    display: flex;
    align-items: center;
    gap: 16px;
}

/* 侧边栏显示/隐藏切换主按钮 */
.an-sidebar-toggle {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: linear-gradient(135deg, #667eea, #764ba2);
    color: white;
    border: none;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.35);
}
.an-sidebar-toggle:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 18px rgba(102, 126, 234, 0.5);
}
.an-sidebar-toggle:active {
    transform: translateY(0);
}
.an-toggle-icon-inner {
    font-size: 18px;
}
.an-toggle-text {
    white-space: nowrap;
}

.an-collapse-btn {
    font-size: 22px;
    cursor: pointer;
    color: #666;
    transition: color 0.3s;
}

.an-collapse-btn:hover {
    color: #667eea;
}

.an-header-right {
    display: flex;
    align-items: center;
    gap: 14px;
}

/* 内容区 Main（嵌套路由出口）*/
.an-main-content {
    flex: 1;
    overflow: auto;
    padding: 20px;
    background: #f0f2f5;
}
</style>
