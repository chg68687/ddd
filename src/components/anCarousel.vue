<template>
    <!-- 119安扬 - 走马灯组件 -->
    <div class="an-carousel">
        <div class="an-carousel-container" :style="containerStyle">
            <div
                v-for="(image, index) in displayImages"
                :key="index"
                class="an-carousel-item"
            >
                <img :src="image" :alt="`幻灯片${index + 1}`" class="an-carousel-image" />
            </div>
        </div>

        <!-- 指示器 -->
        <div class="an-carousel-indicators">
            <button
                v-for="(_, index) in images"
                :key="index"
                :class="['an-indicator', { active: currentIndex === index }]"
                @click="goToSlide(index)"
            />
        </div>

        <!-- 左右箭头 -->
        <button class="an-carousel-arrow an-arrow-left" @click="prevSlide">‹</button>
        <button class="an-carousel-arrow an-arrow-right" @click="nextSlide">›</button>
    </div>
</template>

<script setup>
/**
 * anCarousel 走马灯组件
 * 119安扬 - 图片轮播展示
 * 使用 Vue3 组合式 API
 */
import { ref, computed, onMounted, onUnmounted } from 'vue'

// Props
const props = defineProps({
    images: {
        type: Array,
        default: () => ['1.jpg', '2.jpg', '3.jpg', '4.jpg', '5.jpg']
    },
    interval: {
        type: Number,
        default: 3000
    }
})

// 当前索引
const currentIndex = ref(0)

// 定时器
let timer = null

// 图片完整路径
const imageUrls = computed(() => {
    return props.images.map(name => `/img/${name}`)
})

// 为了实现无缝轮播，需要在首尾各添加一张图片
const displayImages = computed(() => {
    const urls = imageUrls.value
    if (urls.length <= 1) return urls
    return [urls[urls.length - 1], ...urls, urls[0]]
})

// 容器样式
const containerStyle = computed(() => ({
    transform: `translateX(-${(currentIndex.value + 1) * 100}%)`,
    transition: 'transform 0.5s ease'
}))

// 下一张
const nextSlide = () => {
    currentIndex.value++
    if (currentIndex.value >= props.images.length) {
        setTimeout(() => {
            currentIndex.value = 0
        }, 500)
    }
}

// 上一张
const prevSlide = () => {
    currentIndex.value--
    if (currentIndex.value < 0) {
        setTimeout(() => {
            currentIndex.value = props.images.length - 1
        }, 500)
    }
}

// 跳转到指定幻灯片
const goToSlide = (index) => {
    currentIndex.value = index
}

// 自动播放
const startAutoplay = () => {
    timer = setInterval(nextSlide, props.interval)
}

const stopAutoplay = () => {
    clearInterval(timer)
}

onMounted(() => {
    startAutoplay()
})

onUnmounted(() => {
    stopAutoplay()
})
</script>

<style scoped>
/* 走马灯容器 */
.an-carousel {
    position: relative;
    width: 100%;
    max-width: 800px;
    height: 400px;
    overflow: hidden;
    border-radius: 16px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
    margin: 0 auto;
}

/* 图片容器 */
.an-carousel-container {
    display: flex;
    height: 100%;
}

/* 单个图片项 */
.an-carousel-item {
    flex: 0 0 100%;
    height: 100%;
}

.an-carousel-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

/* 指示器 */
.an-carousel-indicators {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 10px;
}

.an-indicator {
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.5);
    border: none;
    cursor: pointer;
    transition: all 0.3s ease;
}

.an-indicator.active {
    background: white;
    transform: scale(1.2);
}

.an-indicator:hover {
    background: rgba(255, 255, 255, 0.8);
}

/* 左右箭头 */
.an-carousel-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 50px;
    height: 50px;
    background: rgba(255, 255, 255, 0.3);
    border: none;
    border-radius: 50%;
    color: white;
    font-size: 30px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.an-carousel-arrow:hover {
    background: rgba(255, 255, 255, 0.5);
}

.an-arrow-left {
    left: 20px;
}

.an-arrow-right {
    right: 20px;
}

/* 响应式 */
@media (max-width: 768px) {
    .an-carousel {
        height: 250px;
    }

    .an-carousel-arrow {
        width: 40px;
        height: 40px;
        font-size: 24px;
    }
}
</style>
