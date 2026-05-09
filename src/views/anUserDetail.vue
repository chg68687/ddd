<template>
    <div class="an-user-detail-page">
        <!-- 幻灯片 -->
        <AnSlide :images="['10.jpg', '1.jpg', '5.jpg']" height="300px" />
        <!-- 返回按钮 -->
        <div class="an-back-bar">
            <el-button type="primary" plain round @click="goBack">
                <el-icon><ArrowLeft /></el-icon>
                返回用户列表
            </el-button>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading-wrap">
            <el-icon class="an-loading-icon is-loading"><Loading /></el-icon>
            <span>加载用户详情中...</span>
        </div>

        <!-- 用户详情 -->
        <div v-else-if="user" class="an-detail-container">
            <!-- 用户头部卡片 -->
            <div class="an-profile-card">
                <div class="an-profile-bg"></div>
                <div class="an-profile-body">
                    <div class="an-profile-avatar" :style="{ background: avatarColor }">
                        {{ user.name.charAt(0) }}
                    </div>
                    <div class="an-profile-main">
                        <h2 class="an-profile-name">{{ user.name }}</h2>
                        <p class="an-profile-username">@{{ user.username }}</p>
                        <div class="an-profile-tags">
                            <el-tag type="primary" round>ID: {{ user.id }}</el-tag>
                            <el-tag type="success" round>{{ user.website }}</el-tag>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 信息卡片网格 -->
            <div class="an-info-grid">
                <!-- 联系方式 -->
                <div class="an-info-card">
                    <div class="an-info-card-header">
                        <el-icon class="an-card-icon" style="color:#667eea"><Message /></el-icon>
                        <h3>联系方式</h3>
                    </div>
                    <div class="an-info-card-body">
                        <div class="an-info-row">
                            <span class="an-info-label">邮箱</span>
                            <span class="an-info-value">{{ user.email }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">电话</span>
                            <span class="an-info-value">{{ user.phone }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">网站</span>
                            <span class="an-info-value an-link">{{ user.website }}</span>
                        </div>
                    </div>
                </div>

                <!-- 地址信息 -->
                <div class="an-info-card">
                    <div class="an-info-card-header">
                        <el-icon class="an-card-icon" style="color:#43e97b"><Location /></el-icon>
                        <h3>地址信息</h3>
                    </div>
                    <div class="an-info-card-body">
                        <div class="an-info-row">
                            <span class="an-info-label">城市</span>
                            <span class="an-info-value">{{ user.address?.city }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">街道</span>
                            <span class="an-info-value">{{ user.address?.street }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">门牌</span>
                            <span class="an-info-value">{{ user.address?.suite }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">邮编</span>
                            <span class="an-info-value">{{ user.address?.zipcode }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">坐标</span>
                            <span class="an-info-value">{{ user.address?.geo?.lat }}, {{ user.address?.geo?.lng }}</span>
                        </div>
                    </div>
                </div>

                <!-- 公司信息 -->
                <div class="an-info-card an-info-card-full">
                    <div class="an-info-card-header">
                        <el-icon class="an-card-icon" style="color:#f5576c"><OfficeBuilding /></el-icon>
                        <h3>公司信息</h3>
                    </div>
                    <div class="an-info-card-body">
                        <div class="an-info-row">
                            <span class="an-info-label">公司名称</span>
                            <span class="an-info-value">{{ user.company?.name }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">口号</span>
                            <span class="an-info-value">{{ user.company?.catchPhrase }}</span>
                        </div>
                        <div class="an-info-row">
                            <span class="an-info-label">业务</span>
                            <span class="an-info-value">{{ user.company?.bs }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Message, Location, OfficeBuilding, Loading } from '@element-plus/icons-vue'
import AnSlide from '../components/AnSlide.vue'
import { ElMessage } from 'element-plus'
import type { AxiosInstance } from 'axios'

interface UserDetail {
    id: number
    name: string
    username: string
    email: string
    address: {
        street: string
        suite: string
        city: string
        zipcode: string
        geo: { lat: string; lng: string }
    }
    phone: string
    website: string
    company: {
        name: string
        catchPhrase: string
        bs: string
    }
}

const axios = inject<AxiosInstance>('axios')!
const route = useRoute()
const router = useRouter()

const user = ref<UserDetail | null>(null)
const loading = ref(true)

const avatarColors = [
    'linear-gradient(135deg, #667eea, #764ba2)',
    'linear-gradient(135deg, #f093fb, #f5576c)',
    'linear-gradient(135deg, #4facfe, #00f2fe)',
    'linear-gradient(135deg, #43e97b, #38f9d7)',
    'linear-gradient(135deg, #fa709a, #fee140)',
    'linear-gradient(135deg, #a18cd1, #fbc2eb)',
    'linear-gradient(135deg, #fccb90, #d57eeb)',
    'linear-gradient(135deg, #e0c3fc, #8ec5fc)',
    'linear-gradient(135deg, #f5576c, #ff6a88)',
    'linear-gradient(135deg, #667eea, #43e97b)',
]

const avatarColor = ref(avatarColors[0])

const fetchUser = async () => {
    const id = route.params.id
    loading.value = true
    try {
        const res = await axios.get(`https://jsonplaceholder.typicode.com/users/${id}`)
        user.value = res.data
        avatarColor.value = avatarColors[Number(id) % avatarColors.length]
    } catch (err) {
        ElMessage.error('获取用户详情失败，请检查网络连接')
    } finally {
        loading.value = false
    }
}

const goBack = () => {
    router.push('/anuserlist')
}

onMounted(() => {
    fetchUser()
})
</script>

<style scoped>
.an-user-detail-page {
    max-width: 900px;
    margin: 0 auto;
}

/* 返回按钮 */
.an-back-bar {
    margin-bottom: 24px;
}

/* 加载状态 */
.an-loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 80px 0;
    color: #999;
    font-size: 16px;
}

.an-loading-icon {
    font-size: 24px;
    color: #667eea;
}

/* 用户头部卡片 */
.an-profile-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    margin-bottom: 24px;
}

.an-profile-bg {
    height: 120px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.an-profile-body {
    display: flex;
    align-items: flex-end;
    gap: 24px;
    padding: 0 32px 28px;
    margin-top: -48px;
}

.an-profile-avatar {
    width: 96px;
    height: 96px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 40px;
    font-weight: 700;
    border: 4px solid white;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
    flex-shrink: 0;
}

.an-profile-main {
    padding-bottom: 4px;
}

.an-profile-name {
    font-size: 26px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0 0 4px 0;
}

.an-profile-username {
    font-size: 15px;
    color: #667eea;
    margin: 0 0 12px 0;
}

.an-profile-tags {
    display: flex;
    gap: 8px;
}

/* 信息卡片网格 */
.an-info-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
}

.an-info-card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    overflow: hidden;
    transition: all 0.3s ease;
}

.an-info-card:hover {
    box-shadow: 0 8px 28px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
}

.an-info-card-full {
    grid-column: 1 / -1;
}

.an-info-card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 18px 24px;
    border-bottom: 1px solid #f0f0f0;
}

.an-info-card-header h3 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0;
}

.an-card-icon {
    font-size: 22px;
}

.an-info-card-body {
    padding: 16px 24px 20px;
}

.an-info-row {
    display: flex;
    align-items: center;
    padding: 10px 0;
    border-bottom: 1px dashed #f5f5f5;
}

.an-info-row:last-child {
    border-bottom: none;
}

.an-info-label {
    width: 80px;
    font-size: 13px;
    color: #999;
    flex-shrink: 0;
}

.an-info-value {
    font-size: 14px;
    color: #333;
    word-break: break-all;
}

.an-info-value.an-link {
    color: #667eea;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-info-grid {
        grid-template-columns: 1fr;
    }

    .an-profile-body {
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 0 20px 24px;
        margin-top: -48px;
    }

    .an-profile-tags {
        justify-content: center;
    }
}
</style>
