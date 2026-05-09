<template>
    <div class="an-user-list-page">
        <!-- 幻灯片 -->
        <AnSlide :images="['7.jpg', '8.jpg', '9.jpg']" height="300px" />
        <!-- 页面标题 -->
        <div class="an-page-header">
            <h2 class="an-page-title">
                <el-icon class="an-title-icon"><User /></el-icon>
                用户列表
            </h2>
            <p class="an-page-subtitle">共 {{ userList.length }} 位用户</p>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading-wrap">
            <el-icon class="an-loading-icon is-loading"><Loading /></el-icon>
            <span>加载用户数据中...</span>
        </div>

        <!-- 用户卡片列表 -->
        <div v-else class="an-user-grid">
            <div
                v-for="user in userList"
                :key="user.id"
                class="an-user-card"
                @click="goToDetail(user.id)"
            >
                <!-- 头像 -->
                <div class="an-user-avatar" :style="{ background: avatarColors[user.id % avatarColors.length] }">
                    {{ user.name.charAt(0) }}
                </div>

                <!-- 信息 -->
                <div class="an-user-info">
                    <h3 class="an-user-name">{{ user.name }}</h3>
                    <p class="an-user-username">@{{ user.username }}</p>
                </div>

                <!-- 联系信息 -->
                <div class="an-user-contact">
                    <div class="an-contact-item">
                        <el-icon><Message /></el-icon>
                        <span>{{ user.email }}</span>
                    </div>
                    <div class="an-contact-item">
                        <el-icon><Location /></el-icon>
                        <span>{{ user.address?.city }}</span>
                    </div>
                </div>

                <!-- 查看详情箭头 -->
                <div class="an-user-arrow">
                    <el-icon><ArrowRight /></el-icon>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import { User, Message, Location, ArrowRight, Loading } from '@element-plus/icons-vue'
import AnSlide from '../components/AnSlide.vue'
import { ElMessage } from 'element-plus'
import type { AxiosInstance } from 'axios'

interface Address {
    street: string
    suite: string
    city: string
    zipcode: string
    geo: { lat: string; lng: string }
}

interface UserItem {
    id: number
    name: string
    username: string
    email: string
    address: Address
    phone?: string
    website?: string
    company?: { name: string; catchPhrase: string; bs: string }
}

const axios = inject<AxiosInstance>('axios')!
const router = useRouter()

const userList = ref<UserItem[]>([])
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

const fetchUsers = async () => {
    loading.value = true
    try {
        const res = await axios.get('http://jsonplaceholder.typicode.com/users')
        userList.value = res.data
    } catch (err) {
        ElMessage.error('获取用户列表失败，请检查网络连接')
    } finally {
        loading.value = false
    }
}

const goToDetail = (id: number) => {
    router.push(`/anuserdetail/${id}`)
}

onMounted(() => {
    fetchUsers()
})
</script>

<style scoped>
.an-user-list-page {
    max-width: 1000px;
    margin: 0 auto;
}

/* 页面头部 */
.an-page-header {
    text-align: center;
    margin-bottom: 36px;
}

.an-page-title {
    font-size: 28px;
    font-weight: 700;
    color: #1a1a2e;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin: 0 0 8px 0;
}

.an-title-icon {
    font-size: 32px;
    color: #667eea;
}

.an-page-subtitle {
    color: #999;
    font-size: 14px;
    margin: 0;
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

/* 用户网格 */
.an-user-grid {
    display: flex;
    flex-direction: column;
    gap: 16px;
}

/* 用户卡片 */
.an-user-card {
    display: flex;
    align-items: center;
    gap: 20px;
    background: white;
    border-radius: 16px;
    padding: 20px 24px;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    border: 1px solid transparent;
}

.an-user-card:hover {
    transform: translateX(6px);
    box-shadow: 0 8px 30px rgba(102, 126, 234, 0.15);
    border-color: rgba(102, 126, 234, 0.3);
}

/* 头像 */
.an-user-avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 22px;
    font-weight: 700;
    flex-shrink: 0;
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.12);
}

/* 用户信息 */
.an-user-info {
    min-width: 160px;
}

.an-user-name {
    font-size: 17px;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0 0 4px 0;
}

.an-user-username {
    font-size: 13px;
    color: #667eea;
    margin: 0;
}

/* 联系信息 */
.an-user-contact {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.an-contact-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #888;
}

.an-contact-item .el-icon {
    color: #aaa;
    font-size: 14px;
}

/* 箭头 */
.an-user-arrow {
    font-size: 20px;
    color: #ccc;
    transition: all 0.3s;
}

.an-user-card:hover .an-user-arrow {
    color: #667eea;
    transform: translateX(4px);
}

/* 响应式 */
@media (max-width: 768px) {
    .an-user-card {
        flex-wrap: wrap;
        gap: 12px;
    }

    .an-user-info {
        min-width: auto;
    }

    .an-user-contact {
        width: 100%;
        padding-left: 76px;
    }

    .an-user-arrow {
        display: none;
    }
}
</style>
