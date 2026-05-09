<template>
    <footer class="an-footer-bar">
        <div class="an-footer-inner">
            <div class="an-footer-logo">
                <img src="/img/logo.png" alt="119安扬" class="an-footer-logo-img" />
            </div>
            <div class="an-footer-info">
                <p class="an-footer-name">119安扬</p>
                <p class="an-footer-sub">学号：23001010119 | Vue3 + Vite + Element Plus</p>
            </div>
            <div class="an-footer-copy">
                &copy; 2026 119安扬 All Rights Reserved
            </div>
        </div>
    </footer>
</template>

<script setup lang="ts">
</script>

<style scoped>
.an-footer-bar {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    padding: 32px;
    margin-top: 40px;
}

.an-footer-inner {
    max-width: 1200px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
}

.an-footer-logo-img {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    object-fit: cover;
    box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
    border: 3px solid rgba(102, 126, 234, 0.3);
}

.an-footer-name {
    font-size: 20px;
    font-weight: 700;
    color: white;
    margin: 0;
    letter-spacing: 2px;
}

.an-footer-sub {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.5);
    margin: 4px 0 0 0;
}

.an-footer-copy {
    font-size: 12px;
    color: rgba(255, 255, 255, 0.3);
    border-top: 1px solid rgba(255, 255, 255, 0.08);
    padding-top: 16px;
    width: 100%;
    text-align: center;
}
</style>
