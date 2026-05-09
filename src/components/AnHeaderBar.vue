<template>
    <header class="an-header-bar">
        <div class="an-header-inner">
            <div class="an-header-logo">
                <img src="/img/logo.png" alt="119安扬" class="an-logo-img" />
                <span class="an-logo-text">119安扬</span>
            </div>
            <div class="an-header-title">
                <slot>119安扬作品展示</slot>
            </div>
        </div>
    </header>
</template>

<script setup lang="ts">
</script>

<style scoped>
.an-header-bar {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%);
    padding: 0 32px;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
    position: relative;
    overflow: hidden;
}

.an-header-bar::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -10%;
    width: 300px;
    height: 300px;
    background: radial-gradient(circle, rgba(102, 126, 234, 0.15) 0%, transparent 70%);
    border-radius: 50%;
}

.an-header-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 72px;
    position: relative;
    z-index: 1;
}

.an-header-logo {
    display: flex;
    align-items: center;
    gap: 14px;
}

.an-logo-img {
    width: 52px;
    height: 52px;
    border-radius: 12px;
    object-fit: cover;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    border: 2px solid rgba(255, 255, 255, 0.15);
}

.an-logo-text {
    font-size: 22px;
    font-weight: 700;
    color: white;
    letter-spacing: 1px;
    text-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.an-header-title {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 500;
}
</style>
