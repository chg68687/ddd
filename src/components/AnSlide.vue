<template>
    <div class="an-slide">
        <el-carousel :interval="3000" :height="height" arrow="hover" indicator-position="outside">
            <el-carousel-item v-for="(img, idx) in images" :key="idx">
                <div class="an-slide-item">
                    <img :src="'/img/' + img" :alt="'幻灯片 ' + String(idx + 1)" class="an-slide-img" />
                </div>
            </el-carousel-item>
        </el-carousel>
    </div>
</template>

<script setup lang="ts">
defineProps<{
    images: string[]
    height?: string
}>()
</script>

<style scoped>
.an-slide {
    margin: 20px 0;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.an-slide-item {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #1a1a2e;
}

.an-slide-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

:deep(.el-carousel__indicators--outside) {
    margin-top: 8px;
}

:deep(.el-carousel__button) {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: rgba(102, 126, 234, 0.4);
}

:deep(.el-carousel__indicator.is-active .el-carousel__button) {
    background: #667eea;
    width: 24px;
    border-radius: 5px;
}
</style>
