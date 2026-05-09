<template>
    <div class="an-movie-on-page">
        <!-- 幻灯片 -->
        <AnSlide :images="['1.jpg', '2.jpg', '3.jpg']" height="300px" />
        <!-- 页面标题 -->
        <div class="an-page-header">
            <h2 class="an-page-title">
                <el-icon class="an-title-icon"><Film /></el-icon>
                正在热映
            </h2>
            <p class="an-page-subtitle">数据来源：猫眼电影 · 共 {{ movieList.length }} 部</p>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading-wrap">
            <el-icon class="an-loading-icon is-loading"><Loading /></el-icon>
            <span>正在加载电影数据...</span>
        </div>

        <!-- 错误提示 -->
        <div v-else-if="error" class="an-error-wrap">
            <el-icon class="an-error-icon"><WarningFilled /></el-icon>
            <span>{{ error }}</span>
            <el-button type="primary" round @click="fetchMovies">重新加载</el-button>
        </div>

        <!-- 电影网格 -->
        <div v-else class="an-movie-grid">
            <div
                v-for="movie in movieList"
                :key="movie.id"
                class="an-movie-card"
                @click="goToDetail(movie.id)"
            >
                <!-- 海报 -->
                <div class="an-poster-wrap">
                    <img
                        v-if="movie.img"
                        :src="movie.img"
                        :alt="movie.nm"
                        class="an-poster-img"
                    />
                    <div v-else class="an-no-poster">
                        <el-icon><Film /></el-icon>
                    </div>
                    <!-- 评分角标 -->
                    <div v-if="movie.sc > 0" class="an-score-badge">
                        {{ movie.sc }}
                    </div>
                    <div v-else class="an-score-badge an-score-none">暂无</div>
                    <!-- 版本标签 -->
                    <div v-if="movie.version" class="an-version-tag">{{ movie.version }}</div>
                </div>

                <!-- 信息区 -->
                <div class="an-movie-info">
                    <h3 class="an-movie-name">{{ movie.nm }}</h3>
                    <p class="an-movie-meta">
                        <el-icon><User /></el-icon>
                        <span>{{ movie.star || '暂无演员' }}</span>
                    </p>
                    <p class="an-movie-meta">
                        <el-icon><Calendar /></el-icon>
                        <span>{{ movie.rt }} 上映</span>
                    </p>
                    <p class="an-movie-meta an-show-info">
                        <el-icon><VideoCamera /></el-icon>
                        <span>{{ movie.showInfo }}</span>
                    </p>
                    <!-- 想看人数 -->
                    <div class="an-wish-bar">
                        <el-icon><Star /></el-icon>
                        <span>{{ formatWish(movie.wish) }} 人想看</span>
                    </div>
                </div>

                <!-- 购票按钮 -->
                <div class="an-buy-btn">查看详情</div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { useRouter } from 'vue-router'
import { Film, Loading, WarningFilled, User, Calendar, Star, VideoCamera } from '@element-plus/icons-vue'
import AnSlide from '../components/AnSlide.vue'
import { ElMessage } from 'element-plus'
import type { AxiosInstance } from 'axios'

interface MovieItem {
    id: number
    nm: string
    img: string
    sc: number
    star: string
    rt: string
    wish: number
    showInfo: string
    version: string
    comingTitle: string
}

const axios = inject<AxiosInstance>('axios')!
const router = useRouter()

const movieList = ref<MovieItem[]>([])
const loading = ref(true)
const error = ref('')

const formatWish = (n: number) => {
    if (n >= 10000) return (n / 10000).toFixed(1) + '万'
    return n
}

const fetchMovies = async () => {
    loading.value = true
    error.value = ''
    try {
        const res = await axios.get('/maoyan/ajax/movieOnInfoList', {
            params: { token: '' }
        })
        movieList.value = res.data?.movieList || []
    } catch (err) {
        error.value = '获取电影数据失败，请稍后重试'
        ElMessage.error('获取热映电影失败')
    } finally {
        loading.value = false
    }
}

const goToDetail = (id: number) => {
    router.push({ path: `/anmoviedetail/${id}` })
}

onMounted(() => {
    fetchMovies()
})
</script>

<style scoped>
.an-movie-on-page {
    max-width: 1200px;
    margin: 0 auto;
}

/* 页面头部 */
.an-page-header {
    text-align: center;
    margin-bottom: 32px;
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
    color: #f5576c;
}

.an-page-subtitle {
    color: #999;
    font-size: 14px;
    margin: 0;
}

/* 加载 */
.an-loading-wrap {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 80px 0;
    color: #999;
    font-size: 16px;
}

.an-loading-icon { font-size: 24px; color: #f5576c; }

/* 错误 */
.an-error-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px 0;
    color: #999;
}

.an-error-icon { font-size: 48px; color: #f56c6c; }

/* 电影网格 */
.an-movie-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 20px;
}

/* 电影卡片 */
.an-movie-card {
    background: white;
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    flex-direction: column;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    border: 1px solid transparent;
}

.an-movie-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 36px rgba(245, 87, 108, 0.15);
    border-color: rgba(245, 87, 108, 0.2);
}

/* 海报 */
.an-poster-wrap {
    position: relative;
    width: 100%;
    height: 200px;
    background: #1a1a2e;
    overflow: hidden;
}

.an-poster-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
}

.an-movie-card:hover .an-poster-img {
    transform: scale(1.05);
}

.an-no-poster {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #555;
    font-size: 48px;
}

/* 评分角标 */
.an-score-badge {
    position: absolute;
    top: 12px;
    right: 12px;
    background: linear-gradient(135deg, #f5576c, #ff6a88);
    color: white;
    font-size: 14px;
    font-weight: 700;
    padding: 4px 10px;
    border-radius: 20px;
    box-shadow: 0 2px 8px rgba(245, 87, 108, 0.4);
}

.an-score-none {
    background: rgba(0, 0, 0, 0.5);
    font-size: 12px;
    font-weight: 400;
}

/* 版本标签 */
.an-version-tag {
    position: absolute;
    top: 12px;
    left: 12px;
    background: rgba(0, 0, 0, 0.6);
    color: #4facfe;
    font-size: 11px;
    padding: 2px 8px;
    border-radius: 10px;
    text-transform: uppercase;
}

/* 信息区 */
.an-movie-info {
    padding: 16px;
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.an-movie-name {
    font-size: 18px;
    font-weight: 600;
    color: #1a1a2e;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-movie-meta {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: #888;
    margin: 0;
}

.an-movie-meta .el-icon {
    color: #aaa;
    flex-shrink: 0;
}

.an-movie-meta span {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-show-info { color: #667eea; }

/* 想看 */
.an-wish-bar {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 12px;
    color: #f5576c;
    margin-top: auto;
    padding-top: 4px;
}

/* 购票按钮 */
.an-buy-btn {
    text-align: center;
    padding: 12px;
    background: linear-gradient(135deg, #f5576c, #ff6a88);
    color: white;
    font-size: 14px;
    font-weight: 600;
    transition: all 0.3s;
}

.an-movie-card:hover .an-buy-btn {
    background: linear-gradient(135deg, #e0445a, #f5576c);
}

/* 响应式 */
@media (max-width: 768px) {
    .an-movie-grid {
        grid-template-columns: 1fr;
    }
}
</style>
