<template>
    <!-- 119安扬 - 猫眼即将上映电影列表 -->
    <div class="an-movie-page">
        <header class="an-page-header">
            <h1 class="an-page-title">119安扬 - 即将上映电影</h1>
            <p class="an-page-subtitle">数据来源：猫眼电影 API</p>
        </header>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading">
            <el-icon class="an-loading-icon"><Loading /></el-icon>
            <span>正在加载电影数据...</span>
        </div>

        <!-- 错误提示 -->
        <div v-else-if="error" class="an-error">
            <el-icon><WarningFilled /></el-icon>
            <span>{{ error }}</span>
            <el-button type="primary" @click="fetchMovies">重新加载</el-button>
        </div>

        <!-- 电影列表 -->
        <main v-else class="an-movie-container">
            <!-- 按日期分组显示 -->
            <div
                v-for="(group, title) in groupedMovies"
                :key="title"
                class="an-movie-group"
            >
                <h2 class="an-group-title">{{ title }}</h2>
                <div class="an-movie-grid">
                    <div
                        v-for="movie in group"
                        :key="movie.id"
                        class="an-movie-card"
                    >
                        <!-- 电影海报 -->
                        <div class="an-movie-poster">
                            <img
                                v-if="movie.img"
                                :src="movie.img.replace('w.h', '128.180')"
                                :alt="movie.nm"
                            />
                            <div v-else class="an-no-poster">
                                <el-icon><Film /></el-icon>
                            </div>
                            <!-- 想看人数 -->
                            <div class="an-wish-count">
                                <el-icon><Star /></el-icon>
                                {{ movie.wish }}人想看
                            </div>
                        </div>
                        <!-- 电影信息 -->
                        <div class="an-movie-info">
                            <h3 class="an-movie-name">{{ movie.nm }}</h3>
                            <p class="an-movie-star">
                                <el-icon><User /></el-icon>
                                {{ movie.star || '暂无演员信息' }}
                            </p>
                            <p class="an-movie-date">
                                <el-icon><Calendar /></el-icon>
                                {{ movie.rt }}
                            </p>
                            <div v-if="movie.sc > 0" class="an-movie-score">
                                <span class="an-score-value">{{ movie.sc }}</span>
                                <span class="an-score-label">分</span>
                            </div>
                            <el-tag v-else size="small" type="info">暂无评分</el-tag>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 空状态 -->
            <div v-if="movieList.length === 0" class="an-empty">
                <el-icon><Film /></el-icon>
                <span>暂无即将上映的电影</span>
            </div>
        </main>
    </div>
</template>

<script setup>
/**
 * anMovieList 组件
 * 119安扬 - 展示猫眼即将上映电影数据
 * 使用 Vue3 组合式 API + inject 获取 axios
 * 通过 Vite 代理解决跨域问题
 */
import { ref, computed, onMounted, inject } from 'vue'
import { Loading, WarningFilled, Film, Star, User, Calendar } from '@element-plus/icons-vue'

// 通过 inject 获取全局注入的 axios
const axios = inject('axios')

// 电影列表数据
const movieList = ref([])
// 加载状态
const loading = ref(false)
// 错误信息
const error = ref('')

/**
 * 按上映日期分组电影
 */
const groupedMovies = computed(() => {
    const groups = {}
    movieList.value.forEach(movie => {
        const title = movie.comingTitle || movie.rt
        if (!groups[title]) {
            groups[title] = []
        }
        groups[title].push(movie)
    })
    return groups
})

/**
 * 获取电影数据
 * 使用代理路径 /maoyan 转发到 https://m.maoyan.com
 */
const fetchMovies = async () => {
    loading.value = true
    error.value = ''
    try {
        const response = await axios.get('/maoyan/ajax/comingList', {
            params: {
                ci: 10,
                token: '',
                limit: 20
            }
        })
        movieList.value = response.data?.coming || []
    } catch (err) {
        console.error('获取电影数据失败:', err)
        error.value = '获取电影数据失败，请稍后重试'
    } finally {
        loading.value = false
    }
}

// 组件挂载时获取数据
onMounted(() => {
    fetchMovies()
})
</script>

<style scoped>
/* 页面容器 */
.an-movie-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    padding: 40px 20px 60px;
}

/* 页面头部 */
.an-page-header {
    text-align: center;
    margin-bottom: 40px;
}

.an-page-title {
    color: white;
    font-size: 36px;
    font-weight: 700;
    margin: 0 0 12px 0;
    text-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
}

.an-page-subtitle {
    color: rgba(255, 255, 255, 0.7);
    font-size: 16px;
    margin: 0;
}

/* 加载状态 */
.an-loading {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px 20px;
    color: white;
    font-size: 18px;
}

.an-loading-icon {
    font-size: 48px;
    animation: spin 1s linear infinite;
}

@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}

/* 错误状态 */
.an-error {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px 20px;
    color: white;
    font-size: 18px;
}

.an-error .el-icon {
    font-size: 48px;
    color: #f56c6c;
}

/* 电影容器 */
.an-movie-container {
    max-width: 1200px;
    margin: 0 auto;
}

/* 分组 */
.an-movie-group {
    margin-bottom: 40px;
}

.an-group-title {
    color: #ffd700;
    font-size: 20px;
    font-weight: 600;
    margin: 0 0 20px 0;
    padding-left: 12px;
    border-left: 4px solid #ffd700;
}

/* 电影网格 */
.an-movie-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
}

/* 电影卡片 */
.an-movie-card {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    overflow: hidden;
    display: flex;
    transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.an-movie-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.4);
    border-color: rgba(255, 215, 0, 0.3);
}

/* 电影海报 */
.an-movie-poster {
    width: 100px;
    min-width: 100px;
    height: 140px;
    background: #2a2a4a;
    position: relative;
    flex-shrink: 0;
}

.an-movie-poster img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.an-no-poster {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #555;
    font-size: 36px;
}

.an-wish-count {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.75);
    color: #ffd700;
    font-size: 11px;
    padding: 4px 6px;
    display: flex;
    align-items: center;
    gap: 4px;
}

/* 电影信息 */
.an-movie-info {
    flex: 1;
    padding: 14px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.an-movie-name {
    color: white;
    font-size: 16px;
    font-weight: 600;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-movie-star,
.an-movie-date {
    color: rgba(255, 255, 255, 0.6);
    font-size: 12px;
    margin: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.an-movie-star .el-icon,
.an-movie-date .el-icon {
    flex-shrink: 0;
}

.an-movie-score {
    display: flex;
    align-items: baseline;
    gap: 2px;
    margin-top: auto;
}

.an-score-value {
    color: #ffd700;
    font-size: 22px;
    font-weight: 700;
}

.an-score-label {
    color: #ffd700;
    font-size: 12px;
}

/* 空状态 */
.an-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 80px 20px;
    color: rgba(255, 255, 255, 0.6);
    font-size: 18px;
}

.an-empty .el-icon {
    font-size: 48px;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-page-title {
        font-size: 26px;
    }

    .an-movie-grid {
        grid-template-columns: 1fr;
    }
}
</style>
