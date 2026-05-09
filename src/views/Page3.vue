<script setup lang="ts"></script>

<template>
  <div class="page">
    <h1 class="title">欢迎来到119安扬的网站</h1>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 80px);
  background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
}

.title {
  font-size: 48px;
  font-weight: bold;
  color: #2d3748;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.1);
  animation: slideIn 0.8s ease-out;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateX(-50px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
</style>
