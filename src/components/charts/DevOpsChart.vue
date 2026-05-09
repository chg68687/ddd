<template>
    <div class="devops-chart-wrapper">
        <h3 class="devops-chart-title">云原生 DevOps CI/CD 流水线架构</h3>
        <svg viewBox="0 0 1200 560" class="devops-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="do-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6c757d" />
                </marker>
                <filter id="do-shadow"><feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity="0.1" /></filter>
                <linearGradient id="do-grad-dev" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#667eea" /><stop offset="100%" stop-color="#764ba2" /></linearGradient>
                <linearGradient id="do-grad-code" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#4facfe" /><stop offset="100%" stop-color="#00f2fe" /></linearGradient>
                <linearGradient id="do-grad-ci" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f7971e" /><stop offset="100%" stop-color="#ffd200" /></linearGradient>
                <linearGradient id="do-grad-cd" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#11998e" /><stop offset="100%" stop-color="#38ef7d" /></linearGradient>
                <linearGradient id="do-grad-mon" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e74c3c" /><stop offset="100%" stop-color="#c0392b" /></linearGradient>
                <linearGradient id="do-grad-k8s" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#326ce5" /><stop offset="100%" stop-color="#1a4bb3" /></linearGradient>
            </defs>

            <!-- 背景 -->
            <rect width="1200" height="560" fill="#f8f9fc" rx="14" />
            <!-- 标题 -->
            <text x="600" y="36" text-anchor="middle" font-size="22" font-weight="bold" fill="#2c3e50" font-family="Microsoft YaHei, sans-serif">云原生 DevOps CI/CD 流水线全流程</text>

            <!-- ===== 开发阶段 ===== -->
            <rect x="40" y="55" width="260" height="470" rx="10" fill="rgba(102,126,234,0.05)" stroke="#667eea" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="170" y="76" text-anchor="middle" font-size="14" fill="#667eea" font-weight="bold" font-family="Microsoft YaHei">开发与编码</text>

            <!-- 代码编写 -->
            <rect x="60" y="95" width="220" height="72" rx="10" fill="url(#do-grad-dev)" filter="url(#do-shadow)" />
            <text x="170" y="127" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">代码编写</text>
            <text x="170" y="148" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Code / IDE</text>

            <!-- Git版本控制 -->
            <rect x="60" y="187" width="220" height="72" rx="10" fill="url(#do-grad-code)" filter="url(#do-shadow)" />
            <text x="170" y="219" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">Git 版本控制</text>
            <text x="170" y="240" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Commit / Push / PR</text>

            <!-- 代码审查 -->
            <rect x="60" y="279" width="220" height="72" rx="10" fill="url(#do-grad-code)" filter="url(#do-shadow)" />
            <text x="170" y="311" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">代码审查</text>
            <text x="170" y="332" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Code Review / Merge</text>

            <!-- 开发阶段内箭头 -->
            <line x1="170" y1="167" x2="170" y2="185" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />
            <line x1="170" y1="259" x2="170" y2="277" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />

            <!-- ===== 持续集成 CI ===== -->
            <rect x="330" y="55" width="500" height="230" rx="10" fill="rgba(247,151,30,0.05)" stroke="#f7971e" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="580" y="76" text-anchor="middle" font-size="14" fill="#f7971e" font-weight="bold" font-family="Microsoft YaHei">持续集成（CI）</text>

            <!-- 构建 -->
            <rect x="350" y="95" width="140" height="65" rx="10" fill="url(#do-grad-ci)" filter="url(#do-shadow)" />
            <text x="420" y="124" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">构建</text>
            <text x="420" y="143" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Build / Compile</text>

            <!-- 单元测试 -->
            <rect x="520" y="95" width="140" height="65" rx="10" fill="url(#do-grad-ci)" filter="url(#do-shadow)" />
            <text x="590" y="124" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">单元测试</text>
            <text x="590" y="143" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Unit Tests / Jest</text>

            <!-- 代码质量扫描 -->
            <rect x="690" y="95" width="120" height="65" rx="10" fill="url(#do-grad-ci)" filter="url(#do-shadow)" />
            <text x="750" y="124" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">代码质量扫描</text>
            <text x="750" y="143" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">SonarQube</text>

            <!-- Docker镜像构建 -->
            <rect x="420" y="185" width="200" height="65" rx="10" fill="url(#do-grad-ci)" filter="url(#do-shadow)" />
            <text x="520" y="214" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">Docker 镜像构建</text>
            <text x="520" y="233" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">docker build / push</text>

            <!-- CI内水平箭头 -->
            <line x1="490" y1="127" x2="518" y2="127" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />
            <line x1="660" y1="127" x2="688" y2="127" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />
            <!-- CI内垂直箭头 -->
            <line x1="520" y1="160" x2="520" y2="183" stroke="#f7971e" stroke-width="2" />
            <line x1="420" y1="183" x2="520" y2="183" stroke="#f7971e" stroke-width="2" />

            <!-- 开发→CI 箭头 -->
            <line x1="280" y1="315" x2="348" y2="315" stroke="#667eea" stroke-width="2" marker-end="url(#do-arrow)" />
            <line x1="348" y1="315" x2="520" y2="315" stroke="#667eea" stroke-width="2" />
            <line x1="520" y1="315" x2="520" y2="250" stroke="#667eea" stroke-width="2" marker-end="url(#do-arrow)" />
            <text x="434" y="309" text-anchor="middle" fill="#667eea" font-size="11" font-family="Arial">Push to Main Branch</text>

            <!-- ===== 持续部署 CD ===== -->
            <rect x="860" y="55" width="310" height="230" rx="10" fill="rgba(56,239,125,0.05)" stroke="#38ef7d" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="1015" y="76" text-anchor="middle" font-size="14" fill="#38ef7d" font-weight="bold" font-family="Microsoft YaHei">持续部署（CD）</text>

            <!-- Staging -->
            <rect x="880" y="95" width="270" height="65" rx="10" fill="url(#do-grad-cd)" filter="url(#do-shadow)" />
            <text x="1015" y="124" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">Staging 预发布</text>
            <text x="1015" y="143" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Helm / Manifest Apply</text>

            <!-- 集成测试 -->
            <rect x="880" y="175" width="130" height="65" rx="10" fill="url(#do-grad-cd)" filter="url(#do-shadow)" />
            <text x="945" y="204" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">集成测试</text>
            <text x="945" y="223" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">E2E Tests</text>

            <!-- 生产发布 -->
            <rect x="1030" y="175" width="120" height="65" rx="10" fill="#27ae60" filter="url(#do-shadow)" />
            <text x="1090" y="204" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">生产发布</text>
            <text x="1090" y="223" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="11" font-family="Arial">Rolling Update</text>

            <!-- CD内箭头 -->
            <line x1="1015" y1="160" x2="1015" y2="173" stroke="#6c757d" stroke-width="2" />
            <line x1="1015" y1="173" x2="945" y2="173" stroke="#6c757d" stroke-width="2" />
            <line x1="1015" y1="173" x2="1090" y2="173" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />

            <!-- CI→CD 箭头 -->
            <line x1="810" y1="127" x2="878" y2="127" stroke="#f7971e" stroke-width="2" marker-end="url(#do-arrow)" />
            <line x1="1015" y1="250" x2="1015" y2="285" stroke="#38ef7d" stroke-width="2" />

            <!-- ===== K8s 集群 ===== -->
            <rect x="860" y="320" width="310" height="200" rx="10" fill="rgba(50,108,229,0.05)" stroke="#326ce5" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="1015" y="342" text-anchor="middle" font-size="14" fill="#326ce5" font-weight="bold" font-family="Microsoft YaHei">Kubernetes 集群</text>

            <!-- Pod -->
            <rect x="880" y="355" width="120" height="55" rx="8" fill="url(#do-grad-k8s)" filter="url(#do-shadow)" />
            <text x="940" y="380" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">Pod</text>
            <text x="940" y="397" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="10" font-family="Arial">Container</text>

            <!-- Service -->
            <rect x="1030" y="355" width="120" height="55" rx="8" fill="url(#do-grad-k8s)" filter="url(#do-shadow)" />
            <text x="1090" y="380" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">Service</text>
            <text x="1090" y="397" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="10" font-family="Arial">LoadBalancer</text>

            <line x1="1000" y1="382" x2="1028" y2="382" stroke="#6c757d" stroke-width="2" marker-end="url(#do-arrow)" />

            <!-- Deployment -->
            <rect x="880" y="425" width="270" height="55" rx="8" fill="url(#do-grad-k8s)" filter="url(#do-shadow)" />
            <text x="1015" y="450" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">Deployment 控制器</text>
            <text x="1015" y="467" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="10" font-family="Arial">Desired State → Actual State</text>

            <!-- CD→K8s 箭头 -->
            <line x1="1015" y1="285" x2="1015" y2="320" stroke="#38ef7d" stroke-width="2" />

            <!-- ===== 监控与日志 ===== -->
            <rect x="40" y="360" width="260" height="165" rx="10" fill="rgba(231,76,60,0.05)" stroke="#e74c3c" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="170" y="382" text-anchor="middle" font-size="14" fill="#e74c3c" font-weight="bold" font-family="Microsoft YaHei">监控与日志</text>

            <!-- Prometheus/Grafana -->
            <rect x="60" y="395" width="220" height="55" rx="8" fill="url(#do-grad-mon)" filter="url(#do-shadow)" />
            <text x="170" y="420" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">Prometheus + Grafana</text>
            <text x="170" y="437" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="10" font-family="Arial">Metrics / Dashboard</text>

            <!-- ELK日志 -->
            <rect x="60" y="462" width="220" height="50" rx="8" fill="#e67e22" filter="url(#do-shadow)" />
            <text x="170" y="487" text-anchor="middle" fill="#fff" font-size="13" font-weight="bold" font-family="Microsoft YaHei">ELK 日志分析</text>
            <text x="170" y="502" text-anchor="middle" fill="rgba(255,255,255,0.75)" font-size="10" font-family="Arial">Elasticsearch / Kibana</text>

            <!-- 反馈环：监控→开发 -->
            <path d="M 170 395 L 170 350 L 170 315" fill="none" stroke="#e74c3c" stroke-width="2" stroke-dasharray="6,4" />
            <text x="260" y="368" font-size="11" fill="#e74c3c" font-family="Arial" transform="rotate(-90, 260, 368)">Alert → Bugfix</text>

            <!-- K8s→监控 箭头 -->
            <line x1="860" y1="400" x2="300" y2="400" stroke="#326ce5" stroke-width="1.5" stroke-dasharray="6,4" marker-end="url(#do-arrow)" />

            <!-- 底部注释 -->
            <text x="30" y="550" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei">图注：实线为构建部署主流程，虚线为监控反馈与数据流向</text>
        </svg>
    </div>
</template>

<script setup>
/**
 * 云原生DevOps CI/CD流水线架构图 - SVG
 * 119安扬
 */
</script>

<style scoped>
.devops-chart-wrapper {
    width: 100%;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    box-sizing: border-box;
}
.devops-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
    text-align: center;
}
.devops-svg {
    width: 100%;
    height: auto;
    border-radius: 10px;
    border: 1px solid #eee;
    display: block;
}
</style>
