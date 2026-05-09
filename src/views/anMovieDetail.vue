<template>
    <div class="an-movie-detail-page">
        <!-- 幻灯片 -->
        <AnSlide :images="['4.jpg', '5.jpg', '6.jpg']" height="300px" />
        <!-- 返回按钮 -->
        <div class="an-back-bar">
            <el-button type="primary" plain round @click="goBack">
                <el-icon><ArrowLeft /></el-icon>
                返回电影列表
            </el-button>
        </div>

        <!-- 加载状态 -->
        <div v-if="loading" class="an-loading-wrap">
            <el-icon class="an-loading-icon is-loading"><Loading /></el-icon>
            <span>正在加载电影详情...</span>
        </div>

        <!-- 电影详情 -->
        <div v-else-if="movie" class="an-detail-container">
            <!-- 顶部卡片：海报 + 基本信息 -->
            <div class="an-hero-card">
                <div class="an-hero-bg" :style="{ backgroundColor: movie.backgroundColor || '#1a1a2e' }"></div>
                <div class="an-hero-body">
                    <!-- 海报 -->
                    <div class="an-hero-poster">
                        <img :src="movie.img" :alt="movie.nm" />
                    </div>
                    <!-- 基本信息 -->
                    <div class="an-hero-info">
                        <h1 class="an-movie-title">{{ movie.nm }}</h1>
                        <p v-if="movie.enm" class="an-movie-enm">{{ movie.enm }}</p>

                        <!-- 评分 -->
                        <div v-if="movie.sc && movie.sc > 0" class="an-score-area">
                            <span class="an-score-big">{{ movie.sc }}</span>
                            <span class="an-score-label">分</span>
                        </div>
                        <el-tag v-else type="info" round>暂无评分</el-tag>

                        <!-- 标签 -->
                        <div class="an-tag-row">
                            <el-tag v-for="c in catList" :key="c" type="danger" round size="small">{{ c }}</el-tag>
                            <el-tag type="warning" round size="small">{{ movie.fra }}</el-tag>
                            <el-tag type="primary" round size="small">{{ movie.dur }}分钟</el-tag>
                        </div>

                        <!-- 关键信息 -->
                        <div class="an-key-info">
                            <div class="an-key-item">
                                <el-icon><User /></el-icon>
                                <span>导演：{{ movie.dir }}</span>
                            </div>
                            <div class="an-key-item">
                                <el-icon><Calendar /></el-icon>
                                <span>上映：{{ movie.frt }}</span>
                            </div>
                            <div v-if="movie.oriLang" class="an-key-item">
                                <el-icon><ChatDotRound /></el-icon>
                                <span>语言：{{ movie.oriLang }}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 评分分布 -->
            <div v-if="movie.distributions && movie.distributions.length" class="an-info-card">
                <div class="an-card-header">
                    <el-icon style="color:#ffd700"><Star /></el-icon>
                    <h3>评分分布</h3>
                </div>
                <div class="an-card-body">
                    <div v-for="d in movie.distributions" :key="d.movieScoreLevel" class="an-dist-row">
                        <span class="an-dist-label">{{ d.movieScoreLevel }}</span>
                        <div class="an-dist-bar-wrap">
                            <div class="an-dist-bar" :style="{ width: d.proportion + '%' }"></div>
                        </div>
                        <span class="an-dist-val">{{ d.proportion }}%</span>
                    </div>
                </div>
            </div>

            <!-- 剧情简介 -->
            <div v-if="movie.dra" class="an-info-card">
                <div class="an-card-header">
                    <el-icon style="color:#667eea"><Document /></el-icon>
                    <h3>剧情简介</h3>
                </div>
                <div class="an-card-body">
                    <p class="an-dra-text">{{ movie.dra }}</p>
                </div>
            </div>

            <!-- 剧照 -->
            <div v-if="movie.photos && movie.photos.length" class="an-info-card">
                <div class="an-card-header">
                    <el-icon style="color:#43e97b"><Picture /></el-icon>
                    <h3>剧照（{{ movie.photos.length }}张）</h3>
                </div>
                <div class="an-card-body">
                    <div class="an-photo-grid">
                        <div v-for="(photo, idx) in (movie.photos as string[]).slice(0, 8)" :key="idx" class="an-photo-item">
                            <img :src="photo" :alt="'剧照' + String(idx + 1)" />
                        </div>
                    </div>
                </div>
            </div>

            <!-- 其他信息 -->
            <div class="an-info-card">
                <div class="an-card-header">
                    <el-icon style="color:#a18cd1"><InfoFilled /></el-icon>
                    <h3>其他信息</h3>
                </div>
                <div class="an-card-body">
                    <div v-if="movie.filmAlias" class="an-other-row">
                        <span class="an-other-label">别名</span>
                        <span class="an-other-value">{{ movie.filmAlias }}</span>
                    </div>
                    <div v-if="movie.musicName" class="an-other-row">
                        <span class="an-other-label">原声</span>
                        <span class="an-other-value">{{ movie.musicName }} ({{ movie.musicNum }}首) - {{ movie.musicStar }}</span>
                    </div>
                    <div class="an-other-row">
                        <span class="an-other-label">时长</span>
                        <span class="an-other-value">{{ movie.dur }} 分钟</span>
                    </div>
                    <div v-if="movie.multiPub" class="an-other-row">
                        <span class="an-other-label">多地上映</span>
                        <span class="an-other-value">是</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- 加载失败 -->
        <div v-else class="an-error-wrap">
            <el-icon class="an-error-icon"><WarningFilled /></el-icon>
            <span>未能获取到电影详情</span>
            <el-button type="primary" round @click="goBack">返回列表</el-button>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, inject } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
    ArrowLeft, Loading, User, Calendar, Star, Document,
    Picture, InfoFilled, WarningFilled, ChatDotRound
} from '@element-plus/icons-vue'
import AnSlide from '../components/AnSlide.vue'
import { ElMessage } from 'element-plus'
import type { AxiosInstance } from 'axios'

const axios = inject<AxiosInstance>('axios')!
const route = useRoute()
const router = useRouter()

const movie = ref<any>(null)
const loading = ref(true)

const catList = computed(() => {
    if (!movie.value?.cat) return []
    return movie.value.cat.split(',').map((s: string) => s.trim())
})

const fetchDetail = async () => {
    const movieId = route.params.id
    loading.value = true
    try {
        const res = await axios.get('/maoyan/ajax/detailmovie', {
            params: { movieId }
        })
        movie.value = res.data?.detailMovie || null
    } catch (err) {
        ElMessage.error('获取电影详情失败')
    } finally {
        loading.value = false
    }
}

const goBack = () => {
    router.push('/anmovieon')
}

onMounted(() => {
    fetchDetail()
})
</script>

<style scoped>
.an-movie-detail-page {
    max-width: 960px;
    margin: 0 auto;
}

.an-back-bar { margin-bottom: 20px; }

/* 加载 & 错误 */
.an-loading-wrap, .an-error-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 14px;
    padding: 80px 0;
    color: #999;
    font-size: 16px;
}

.an-loading-icon { font-size: 24px; color: #f5576c; }
.an-error-icon { font-size: 48px; color: #f56c6c; }

/* 顶部英雄卡 */
.an-hero-card {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
    margin-bottom: 24px;
}

.an-hero-bg {
    height: 140px;
}

.an-hero-body {
    display: flex;
    gap: 28px;
    padding: 0 32px 32px;
    margin-top: -70px;
}

.an-hero-poster {
    width: 160px;
    min-width: 160px;
    height: 224px;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
    flex-shrink: 0;
}

.an-hero-poster img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.an-hero-info {
    padding-top: 78px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.an-movie-title {
    font-size: 26px;
    font-weight: 700;
    color: #1a1a2e;
    margin: 0;
}

.an-movie-enm {
    font-size: 14px;
    color: #999;
    margin: 0;
}

.an-score-area {
    display: flex;
    align-items: baseline;
    gap: 3px;
}

.an-score-big {
    font-size: 36px;
    font-weight: 800;
    color: #f5576c;
}

.an-score-label {
    font-size: 14px;
    color: #f5576c;
}

.an-tag-row {
    display: flex;
    gap: 6px;
    flex-wrap: wrap;
}

.an-key-info {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 4px;
}

.an-key-item {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    color: #666;
}

.an-key-item .el-icon { color: #aaa; }

/* 通用信息卡 */
.an-info-card {
    background: white;
    border-radius: 16px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
    margin-bottom: 20px;
    overflow: hidden;
    transition: all 0.3s;
}

.an-info-card:hover {
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.1);
}

.an-card-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 18px 24px;
    border-bottom: 1px solid #f0f0f0;
}

.an-card-header h3 {
    font-size: 16px;
    font-weight: 600;
    color: #333;
    margin: 0;
}

.an-card-header .el-icon { font-size: 20px; }

.an-card-body { padding: 20px 24px; }

/* 评分分布 */
.an-dist-row {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 12px;
}

.an-dist-row:last-child { margin-bottom: 0; }

.an-dist-label {
    width: 70px;
    font-size: 13px;
    color: #666;
    flex-shrink: 0;
}

.an-dist-bar-wrap {
    flex: 1;
    height: 12px;
    background: #f0f0f0;
    border-radius: 6px;
    overflow: hidden;
}

.an-dist-bar {
    height: 100%;
    background: linear-gradient(90deg, #ffd700, #f5576c);
    border-radius: 6px;
    transition: width 0.6s ease;
}

.an-dist-val {
    width: 50px;
    text-align: right;
    font-size: 13px;
    color: #f5576c;
    font-weight: 600;
}

/* 剧情 */
.an-dra-text {
    font-size: 14px;
    line-height: 1.8;
    color: #555;
    margin: 0;
    text-indent: 2em;
}

/* 剧照 */
.an-photo-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.an-photo-item {
    border-radius: 8px;
    overflow: hidden;
    aspect-ratio: 16/10;
}

.an-photo-item img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s;
}

.an-photo-item:hover img {
    transform: scale(1.08);
}

/* 其他信息 */
.an-other-row {
    display: flex;
    padding: 10px 0;
    border-bottom: 1px dashed #f5f5f5;
}

.an-other-row:last-child { border-bottom: none; }

.an-other-label {
    width: 80px;
    font-size: 13px;
    color: #999;
    flex-shrink: 0;
}

.an-other-value {
    font-size: 14px;
    color: #333;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-hero-body {
        flex-direction: column;
        align-items: center;
        text-align: center;
        padding: 0 20px 24px;
        margin-top: -50px;
    }

    .an-hero-poster {
        width: 130px;
        min-width: 130px;
        height: 182px;
    }

    .an-hero-info { padding-top: 12px; align-items: center; }
    .an-tag-row { justify-content: center; }
    .an-key-info { align-items: center; }

    .an-photo-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
