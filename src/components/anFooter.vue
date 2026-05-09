<template>
    <!-- 119安扬 - 网站底部组件 -->
    <footer class="an-footer">
        <div class="an-footer-container">
            <!-- 上部内容 -->
            <div class="an-footer-top">
                <!-- 品牌信息 -->
                <div class="an-footer-brand">
                    <h3 class="an-brand-title">119安扬</h3>
                    <p class="an-brand-desc">用心创作，展示精彩作品</p>
                    <div class="an-social-links">
                        <a href="https://github.com" target="_blank" class="an-social-link" title="GitHub">💻</a>
                        <a href="https://www.zhihu.com" target="_blank" class="an-social-link" title="知乎">📚</a>
                        <a href="https://weibo.com" target="_blank" class="an-social-link" title="微博">📱</a>
                    </div>
                </div>

                <!-- 快速链接 -->
                <div class="an-footer-links">
                    <h4 class="an-links-title">快速链接</h4>
                    <ul class="an-links-list">
                        <li><router-link to="/">首页</router-link></li>
                        <li><router-link to="/page2">作品展示</router-link></li>
                        <li><router-link to="/page3">关于我</router-link></li>
                    </ul>
                </div>

                <!-- 联系方式 -->
                <div class="an-footer-contact">
                    <h4 class="an-links-title">联系方式</h4>
                    <ul class="an-contact-list">
                        <li class="an-contact-item">
                            <span class="an-contact-icon">📧</span>
                            <span>23001010119@example.com</span>
                        </li>
                        <li class="an-contact-item">
                            <span class="an-contact-icon">📍</span>
                            <span>中国 · 安阳</span>
                        </li>
                    </ul>
                </div>
            </div>

            <!-- 分隔线 -->
            <div class="an-footer-divider"></div>

            <!-- 版权信息 -->
            <div class="an-footer-bottom">
                <p class="an-copyright">
                    © 2026 119安扬作品展示 | 使用 Vue3 + Vite 构建
                </p>
            </div>
        </div>
    </footer>
</template>

<script setup>
/**
 * anFooter 底部组件
 * 119安扬作品展示网站底部
 * 使用 Vue3 组合式 API
 */
</script>

<style scoped>
/* 底部容器 */
.an-footer {
    width: 100%;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    color: white;
    padding: 50px 20px 20px;
}

/* 底部内容区 */
.an-footer-container {
    max-width: 1200px;
    margin: 0 auto;
}

/* 上部内容 */
.an-footer-top {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: 50px;
    margin-bottom: 40px;
}

/* 品牌信息 */
.an-footer-brand {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.an-brand-title {
    font-size: 24px;
    font-weight: 700;
    margin: 0;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.an-brand-desc {
    color: rgba(255, 255, 255, 0.7);
    font-size: 14px;
    margin: 0;
    line-height: 1.6;
}

/* 社交链接 */
.an-social-links {
    display: flex;
    gap: 12px;
    margin-top: 10px;
}

.an-social-link {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    font-size: 18px;
    text-decoration: none;
    transition: all 0.3s ease;
}

.an-social-link:hover {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    transform: translateY(-3px);
}

/* 链接区域 */
.an-footer-links,
.an-footer-contact {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.an-links-title {
    font-size: 16px;
    font-weight: 600;
    margin: 0 0 10px 0;
    color: white;
}

.an-links-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.an-links-list a {
    color: rgba(255, 255, 255, 0.7);
    text-decoration: none;
    font-size: 14px;
    transition: all 0.3s ease;
}

.an-links-list a:hover {
    color: #667eea;
    padding-left: 5px;
}

/* 联系方式 */
.an-contact-list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.an-contact-item {
    display: flex;
    align-items: center;
    gap: 10px;
    color: rgba(255, 255, 255, 0.7);
    font-size: 14px;
}

.an-contact-icon {
    font-size: 16px;
}

/* 分隔线 */
.an-footer-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
    margin-bottom: 20px;
}

/* 底部版权 */
.an-footer-bottom {
    text-align: center;
}

.an-copyright {
    color: rgba(255, 255, 255, 0.5);
    font-size: 13px;
    margin: 0;
}

/* 响应式适配 */
@media (max-width: 768px) {
    .an-footer {
        padding: 30px 15px 15px;
    }

    .an-footer-top {
        grid-template-columns: 1fr;
        gap: 30px;
        text-align: center;
    }

    .an-social-links {
        justify-content: center;
    }

    .an-links-list {
        align-items: center;
    }

    .an-contact-list {
        align-items: center;
    }
}
</style>
