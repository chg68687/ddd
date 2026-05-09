<template>
    <div class="nn-chart-wrapper">
        <h3 class="nn-chart-title">深度神经网络训练流程图</h3>
        <svg viewBox="0 0 1200 700" class="nn-svg" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="nn-arrow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#6c757d" />
                </marker>
                <marker id="nn-arrow-red" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#e74c3c" />
                </marker>
                <filter id="nn-shadow">
                    <feDropShadow dx="0" dy="3" stdDeviation="5" flood-color="#000" flood-opacity="0.1" />
                </filter>
                <linearGradient id="nn-grad-data" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#4facfe" /><stop offset="100%" stop-color="#00f2fe" />
                </linearGradient>
                <linearGradient id="nn-grad-layer" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#667eea" /><stop offset="100%" stop-color="#764ba2" />
                </linearGradient>
                <linearGradient id="nn-grad-loss" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f7971e" /><stop offset="100%" stop-color="#ffd200" />
                </linearGradient>
                <linearGradient id="nn-grad-bp" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#e74c3c" /><stop offset="100%" stop-color="#c0392b" />
                </linearGradient>
                <linearGradient id="nn-grad-opt" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#11998e" /><stop offset="100%" stop-color="#38ef7d" />
                </linearGradient>
                <linearGradient id="nn-grad-eval" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f953c6" /><stop offset="100%" stop-color="#b91d73" />
                </linearGradient>
            </defs>

            <!-- 背景 -->
            <rect width="1200" height="700" fill="#f8f9fc" rx="14" />
            <!-- 标题 -->
            <text x="600" y="40" text-anchor="middle" font-size="22" font-weight="bold" fill="#2c3e50" font-family="Microsoft YaHei, sans-serif">深度神经网络（DNN）完整训练流程</text>

            <!-- ===== 阶段一：数据准备 ===== -->
            <rect x="80" y="70" width="1040" height="115" rx="10" fill="rgba(79,172,254,0.06)" stroke="#4facfe" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="106" y="92" font-size="13" fill="#4facfe" font-weight="bold" font-family="Microsoft YaHei">阶段一：数据准备</text>

            <!-- 数据集加载 -->
            <rect x="105" y="100" width="180" height="70" rx="10" fill="url(#nn-grad-data)" filter="url(#nn-shadow)" />
            <text x="195" y="131" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">数据集加载</text>
            <text x="195" y="152" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Dataset Loading</text>
            <!-- 数据增强 -->
            <rect x="335" y="100" width="180" height="70" rx="10" fill="url(#nn-grad-data)" filter="url(#nn-shadow)" />
            <text x="425" y="131" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">数据增强</text>
            <text x="425" y="152" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Data Augmentation</text>
            <!-- 批次化 -->
            <rect x="565" y="100" width="180" height="70" rx="10" fill="url(#nn-grad-data)" filter="url(#nn-shadow)" />
            <text x="655" y="131" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">批次化处理</text>
            <text x="655" y="152" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Mini-batch</text>
            <!-- 归一化 -->
            <rect x="795" y="100" width="180" height="70" rx="10" fill="url(#nn-grad-data)" filter="url(#nn-shadow)" />
            <text x="885" y="131" text-anchor="middle" fill="#fff" font-size="15" font-weight="bold" font-family="Microsoft YaHei">归一化</text>
            <text x="885" y="152" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Normalization</text>

            <!-- 阶段一内箭头 -->
            <line x1="285" y1="135" x2="333" y2="135" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />
            <line x1="515" y1="135" x2="563" y2="135" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />
            <line x1="745" y1="135" x2="793" y2="135" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />

            <!-- ===== 阶段二：前向传播 ===== -->
            <rect x="80" y="210" width="1040" height="135" rx="10" fill="rgba(102,126,234,0.06)" stroke="#667eea" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="106" y="232" font-size="13" fill="#667eea" font-weight="bold" font-family="Microsoft YaHei">阶段二：前向传播（Forward Pass）</text>

            <!-- 输入层 -->
            <rect x="105" y="242" width="150" height="88" rx="10" fill="url(#nn-grad-layer)" filter="url(#nn-shadow)" />
            <text x="180" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">输入层</text>
            <text x="180" y="295" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Input Layer</text>
            <text x="180" y="316" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">x ∈ ℝⁿ</text>

            <!-- 隐藏层1 -->
            <rect x="310" y="242" width="160" height="88" rx="10" fill="url(#nn-grad-layer)" filter="url(#nn-shadow)" />
            <text x="390" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">隐藏层 1</text>
            <text x="390" y="295" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Hidden Layer 1</text>
            <text x="390" y="316" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">ReLU / BN</text>

            <!-- 隐藏层N -->
            <rect x="530" y="242" width="160" height="88" rx="10" fill="url(#nn-grad-layer)" filter="url(#nn-shadow)" />
            <text x="610" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">隐藏层 N</text>
            <text x="610" y="295" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Hidden Layer N</text>
            <text x="610" y="316" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">Dropout</text>

            <!-- 省略号 -->
            <text x="502" y="293" text-anchor="middle" fill="#764ba2" font-size="22" font-weight="bold">···</text>

            <!-- 输出层 -->
            <rect x="752" y="242" width="150" height="88" rx="10" fill="url(#nn-grad-layer)" filter="url(#nn-shadow)" />
            <text x="827" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">输出层</text>
            <text x="827" y="295" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Output Layer</text>
            <text x="827" y="316" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">Softmax / ŷ</text>

            <!-- 前向传播箭头 -->
            <line x1="255" y1="286" x2="308" y2="286" stroke="#667eea" stroke-width="2.5" marker-end="url(#nn-arrow)" />
            <line x1="470" y1="286" x2="497" y2="286" stroke="#667eea" stroke-width="2.5" marker-end="url(#nn-arrow)" />
            <line x1="525" y1="286" x2="528" y2="286" stroke="#667eea" stroke-width="2" />
            <line x1="690" y1="286" x2="750" y2="286" stroke="#667eea" stroke-width="2.5" marker-end="url(#nn-arrow)" />

            <!-- 数据→输入层 -->
            <line x1="885" y1="170" x2="885" y2="205" stroke="#4facfe" stroke-width="2" />
            <line x1="885" y1="205" x2="827" y2="205" stroke="#4facfe" stroke-width="2" />
            <line x1="180" y1="205" x2="180" y2="240" stroke="#4facfe" stroke-width="2" marker-end="url(#nn-arrow)" />
            <line x1="180" y1="205" x2="885" y2="205" stroke="#4facfe" stroke-width="2" />
            <text x="600" y="200" text-anchor="middle" fill="#4facfe" font-size="11" font-family="Arial">Normalized Input Data</text>

            <!-- ===== 阶段三：损失计算 ===== -->
            <rect x="952" y="242" width="160" height="88" rx="10" fill="url(#nn-grad-loss)" filter="url(#nn-shadow)" />
            <text x="1032" y="276" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">损失计算</text>
            <text x="1032" y="295" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Loss Function</text>
            <text x="1032" y="316" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">CE / MSE</text>
            <line x1="902" y1="286" x2="950" y2="286" stroke="#f7971e" stroke-width="2.5" marker-end="url(#nn-arrow)" />

            <!-- ===== 阶段三：反向传播 ===== -->
            <rect x="80" y="390" width="1040" height="130" rx="10" fill="rgba(231,76,60,0.05)" stroke="#e74c3c" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="106" y="412" font-size="13" fill="#e74c3c" font-weight="bold" font-family="Microsoft YaHei">阶段三：反向传播（Backward Pass）</text>

            <!-- 梯度计算 -->
            <rect x="105" y="422" width="190" height="85" rx="10" fill="url(#nn-grad-bp)" filter="url(#nn-shadow)" />
            <text x="200" y="456" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">梯度计算</text>
            <text x="200" y="475" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Gradient ∂L/∂W</text>
            <text x="200" y="494" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">Chain Rule</text>

            <!-- 梯度裁剪 -->
            <rect x="355" y="422" width="190" height="85" rx="10" fill="url(#nn-grad-bp)" filter="url(#nn-shadow)" />
            <text x="450" y="456" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">梯度裁剪</text>
            <text x="450" y="475" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Gradient Clipping</text>
            <text x="450" y="494" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">∥g∥ ≤ threshold</text>

            <!-- 权重更新 -->
            <rect x="605" y="422" width="190" height="85" rx="10" fill="url(#nn-grad-opt)" filter="url(#nn-shadow)" />
            <text x="700" y="456" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">权重更新</text>
            <text x="700" y="475" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Adam / SGD</text>
            <text x="700" y="494" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">W = W - η·g</text>

            <!-- 学习率调度 -->
            <rect x="855" y="422" width="190" height="85" rx="10" fill="url(#nn-grad-opt)" filter="url(#nn-shadow)" />
            <text x="950" y="456" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">学习率调度</text>
            <text x="950" y="475" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">LR Scheduler</text>
            <text x="950" y="494" text-anchor="middle" fill="rgba(255,255,255,0.65)" font-size="10" font-family="Arial">CosineAnnealing</text>

            <!-- 反向传播内箭头 -->
            <!-- 损失→梯度计算（垂直+水平） -->
            <line x1="1032" y1="330" x2="1032" y2="380" stroke="#e74c3c" stroke-width="2" />
            <line x1="200" y1="380" x2="1032" y2="380" stroke="#e74c3c" stroke-width="2" />
            <line x1="200" y1="380" x2="200" y2="420" stroke="#e74c3c" stroke-width="2" marker-end="url(#nn-arrow-red)" />
            <text x="616" y="374" text-anchor="middle" fill="#e74c3c" font-size="11" font-family="Arial">∂L/∂x (Backpropagation)</text>

            <line x1="295" y1="464" x2="353" y2="464" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />
            <line x1="545" y1="464" x2="603" y2="464" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />
            <line x1="795" y1="464" x2="853" y2="464" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />

            <!-- ===== 阶段四：评估与决策 ===== -->
            <rect x="80" y="548" width="480" height="110" rx="10" fill="rgba(249,83,198,0.06)" stroke="#f953c6" stroke-width="1.5" stroke-dasharray="6,4" />
            <text x="106" y="568" font-size="13" fill="#f953c6" font-weight="bold" font-family="Microsoft YaHei">阶段四：评估与决策</text>

            <rect x="105" y="576" width="190" height="70" rx="10" fill="url(#nn-grad-eval)" filter="url(#nn-shadow)" />
            <text x="200" y="606" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">验证集评估</text>
            <text x="200" y="626" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Acc / F1 / AUC</text>

            <rect x="340" y="576" width="190" height="70" rx="10" fill="url(#nn-grad-eval)" filter="url(#nn-shadow)" />
            <text x="435" y="606" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">收敛判断</text>
            <text x="435" y="626" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Early Stopping</text>

            <line x1="295" y1="611" x2="338" y2="611" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />

            <!-- 下箭头：权重更新→评估 -->
            <line x1="200" y1="507" x2="200" y2="574" stroke="#6c757d" stroke-width="2" marker-end="url(#nn-arrow)" />

            <!-- 迭代循环箭头 -->
            <text x="665" y="588" font-size="13" fill="#667eea" font-weight="bold" font-family="Microsoft YaHei">若未收敛：</text>
            <path d="M 530 611 L 580 611 L 580 640 L 1060 640 L 1060 464 L 1045 464" fill="none" stroke="#667eea" stroke-width="2.5" stroke-dasharray="8,4" marker-end="url(#nn-arrow)" />
            <text x="820" y="655" text-anchor="middle" fill="#667eea" font-size="12" font-family="Microsoft YaHei">迭代（Next Epoch）</text>

            <!-- 模型保存 -->
            <rect x="660" y="576" width="190" height="70" rx="10" fill="#27ae60" filter="url(#nn-shadow)" />
            <text x="755" y="606" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold" font-family="Microsoft YaHei">模型保存</text>
            <text x="755" y="626" text-anchor="middle" fill="rgba(255,255,255,0.8)" font-size="11" font-family="Arial">Model Checkpoint</text>

            <line x1="530" y1="611" x2="658" y2="611" stroke="#27ae60" stroke-width="2" marker-end="url(#nn-arrow)" />

            <!-- 底部注释 -->
            <text x="30" y="690" font-size="12" fill="#95a5a6" font-family="Microsoft YaHei">图注：实线为正向数据流，虚线/红色为梯度回传路径，蓝色虚线为迭代循环</text>
        </svg>
    </div>
</template>

<script setup>
/**
 * 深度神经网络训练流程图 - SVG 绘制
 * 119安扬
 */
</script>

<style scoped>
.nn-chart-wrapper {
    width: 100%;
    padding: 24px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    box-sizing: border-box;
}
.nn-chart-title {
    font-size: 20px;
    font-weight: 700;
    color: #2c3e50;
    margin: 0 0 16px 0;
    text-align: center;
}
.nn-svg {
    width: 100%;
    height: auto;
    border-radius: 10px;
    border: 1px solid #eee;
    display: block;
}
</style>
