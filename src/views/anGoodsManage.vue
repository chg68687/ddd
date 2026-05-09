<script setup lang="ts">
import { ref, onMounted, inject } from 'vue'
import { Plus, Delete, Edit, Search, Goods, WarningFilled } from '@element-plus/icons-vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const axios = inject('axios') as any

// 商品数据
const goodsList = ref([])
const loading = ref(false)

// 搜索关键词
const searchKeyword = ref('')

// 对话框控制
const dialogVisible = ref(false)
const dialogTitle = ref('新增商品')
const isEdit = ref(false)

// 表单数据
const formData = ref({
    id: '',
    name: '',
    price: 0,
    sales: '',
    image: '1.jpg',
    tag: '自营',
    discountInfo: ''
})

const API_BASE = 'http://localhost:3001'

// 获取图片URL
const getImageUrl = (name: string) => {
    return `/img/${name}`
}

// 获取商品列表
const fetchGoods = async () => {
    loading.value = true
    try {
        const response = await axios.get(`${API_BASE}/goods`)
        goodsList.value = response.data || []
    } catch (err) {
        console.error('获取商品失败:', err)
        ElMessage.error('获取商品数据失败')
    } finally {
        loading.value = false
    }
}

// 搜索商品
const searchGoods = async () => {
    loading.value = true
    try {
        if (searchKeyword.value.trim()) {
            const response = await axios.get(`${API_BASE}/goods?name_like=${searchKeyword.value}`)
            goodsList.value = response.data || []
        } else {
            await fetchGoods()
        }
    } catch (err) {
        console.error('搜索失败:', err)
        ElMessage.error('搜索失败')
    } finally {
        loading.value = false
    }
}

// 打开新增对话框
const openAddDialog = () => {
    isEdit.value = false
    dialogTitle.value = '新增商品'
    formData.value = {
        id: '',
        name: '',
        price: 0,
        sales: '',
        image: '1.jpg',
        tag: '自营',
        discountInfo: ''
    }
    dialogVisible.value = true
}

// 打开编辑对话框
const openEditDialog = (row: any) => {
    isEdit.value = true
    dialogTitle.value = '编辑商品'
    formData.value = { ...row }
    dialogVisible.value = true
}

// 保存商品（新增/编辑）
const saveGoods = async () => {
    if (!formData.value.name) {
        ElMessage.warning('请输入商品名称')
        return
    }
    if (formData.value.price <= 0) {
        ElMessage.warning('请输入正确的价格')
        return
    }

    try {
        if (isEdit.value) {
            // 修改
            await axios.put(`${API_BASE}/goods/${formData.value.id}`, formData.value)
            ElMessage.success('修改成功')
        } else {
            // 新增
            const { id, ...newGoods } = formData.value
            await axios.post(`${API_BASE}/goods`, newGoods)
            ElMessage.success('新增成功')
        }
        dialogVisible.value = false
        fetchGoods()
    } catch (err) {
        console.error('保存失败:', err)
        ElMessage.error('保存失败')
    }
}

// 删除商品
const deleteGoods = async (row: any) => {
    try {
        await ElMessageBox.confirm(
            `确定要删除商品 "${row.name}" 吗？`,
            '删除确认',
            {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }
        )
        await axios.delete(`${API_BASE}/goods/${row.id}`)
        ElMessage.success('删除成功')
        fetchGoods()
    } catch (err) {
        if (err !== 'cancel') {
            console.error('删除失败:', err)
            ElMessage.error('删除失败')
        }
    }
}

onMounted(() => {
    fetchGoods()
})
</script>

<template>
    <div class="an-manage-page">
        <!-- 页面标题 -->
        <header class="an-page-header">
            <h1 class="an-title">
                <el-icon><Goods /></el-icon>
                商品管理
            </h1>
            <p class="an-subtitle">管理本地接口的商品数据</p>
        </header>

        <!-- 操作栏 -->
        <div class="an-toolbar">
            <el-input
                v-model="searchKeyword"
                placeholder="搜索商品名称"
                class="an-search-input"
                @keyup.enter="searchGoods"
            >
                <template #append>
                    <el-button :icon="Search" @click="searchGoods">搜索</el-button>
                </template>
            </el-input>
            <el-button type="primary" :icon="Plus" @click="openAddDialog">
                新增商品
            </el-button>
        </div>

        <!-- 商品表格 -->
        <div class="an-table-wrap">
            <el-table
                :data="goodsList"
                v-loading="loading"
                border
                stripe
                class="an-table"
            >
                <el-table-column type="index" label="序号" width="60" align="center" />
                <el-table-column label="图片" width="100" align="center">
                    <template #default="{ row }">
                        <img
                            :src="getImageUrl(row.image)"
                            class="an-table-img"
                            @error="(e) => { if(e.target) (e.target as HTMLImageElement).src = getImageUrl('1.jpg') }"
                        />
                    </template>
                </el-table-column>
                <el-table-column prop="name" label="商品名称" min-width="200" show-overflow-tooltip />
                <el-table-column prop="price" label="价格" width="100" align="center">
                    <template #default="{ row }">
                        <span class="an-price">¥{{ row.price.toFixed(2) }}</span>
                    </template>
                </el-table-column>
                <el-table-column prop="sales" label="销量" width="100" align="center" />
                <el-table-column prop="tag" label="标签" width="80" align="center">
                    <template #default="{ row }">
                        <el-tag type="danger" size="small">{{ row.tag }}</el-tag>
                    </template>
                </el-table-column>
                <el-table-column prop="discountInfo" label="优惠信息" min-width="150" show-overflow-tooltip />
                <el-table-column label="操作" width="150" align="center" fixed="right">
                    <template #default="{ row }">
                        <el-button
                            type="primary"
                            size="small"
                            :icon="Edit"
                            @click="openEditDialog(row)"
                        >编辑</el-button>
                        <el-button
                            type="danger"
                            size="small"
                            :icon="Delete"
                            @click="deleteGoods(row)"
                        >删除</el-button>
                    </template>
                </el-table-column>
            </el-table>
        </div>

        <!-- 空状态 -->
        <div v-if="!loading && goodsList.length === 0" class="an-empty">
            <el-icon><WarningFilled /></el-icon>
            <span>暂无商品数据</span>
        </div>

        <!-- 新增/编辑对话框 -->
        <el-dialog
            v-model="dialogVisible"
            :title="dialogTitle"
            width="500px"
            destroy-on-close
        >
            <el-form :model="formData" label-width="80px">
                <el-form-item label="商品名称" required>
                    <el-input v-model="formData.name" placeholder="请输入商品名称" />
                </el-form-item>
                <el-form-item label="价格" required>
                    <el-input-number
                        v-model="formData.price"
                        :min="0"
                        :precision="2"
                        style="width: 100%"
                    />
                </el-form-item>
                <el-form-item label="销量">
                    <el-input v-model="formData.sales" placeholder="如：销量2万+" />
                </el-form-item>
                <el-form-item label="图片名称">
                    <el-input v-model="formData.image" placeholder="如：1.jpg" />
                </el-form-item>
                <el-form-item label="标签">
                    <el-input v-model="formData.tag" placeholder="如：自营" />
                </el-form-item>
                <el-form-item label="优惠信息">
                    <el-input
                        v-model="formData.discountInfo"
                        type="textarea"
                        rows="2"
                        placeholder="如：政府 | 京东支付已预减¥2.45"
                    />
                </el-form-item>
            </el-form>
            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="saveGoods">保存</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<style scoped>
/* 页面容器 */
.an-manage-page {
    min-height: 100vh;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
    padding: 40px 20px;
}

/* 页面标题 */
.an-page-header {
    text-align: center;
    margin-bottom: 30px;
}

.an-title {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    color: white;
    font-size: 32px;
    font-weight: 700;
    margin: 0 0 10px 0;
}

.an-title .el-icon {
    color: #ffd700;
    font-size: 36px;
}

.an-subtitle {
    color: rgba(255, 255, 255, 0.6);
    font-size: 16px;
    margin: 0;
}

/* 工具栏 */
.an-toolbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    max-width: 1200px;
    margin: 0 auto 20px;
    gap: 16px;
}

.an-search-input {
    width: 300px;
}

/* 表格容器 */
.an-table-wrap {
    max-width: 1200px;
    margin: 0 auto;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 16px;
    padding: 20px;
    backdrop-filter: blur(10px);
}

.an-table {
    width: 100%;
}

.an-table :deep(.el-table__header th) {
    background: rgba(255, 255, 255, 0.1);
    color: white;
    font-weight: 600;
}

.an-table :deep(.el-table__row) {
    background: transparent;
    color: white;
}

.an-table :deep(.el-table__row:hover > td) {
    background: rgba(255, 255, 255, 0.05);
}

.an-table :deep(td) {
    color: white;
}

/* 表格图片 */
.an-table-img {
    width: 60px;
    height: 60px;
    object-fit: cover;
    border-radius: 8px;
    border: 1px solid rgba(255, 255, 255, 0.2);
}

/* 价格 */
.an-price {
    color: #ff6b6b;
    font-weight: 600;
    font-size: 15px;
}

/* 空状态 */
.an-empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
    padding: 60px;
    color: rgba(255, 255, 255, 0.5);
    font-size: 16px;
}

.an-empty .el-icon {
    font-size: 48px;
}

/* 对话框样式 */
:deep(.el-dialog) {
    border-radius: 16px;
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    border: 1px solid rgba(255, 255, 255, 0.1);
}

:deep(.el-dialog__title) {
    color: white;
    font-weight: 600;
}

:deep(.el-form-item__label) {
    color: rgba(255, 255, 255, 0.8);
}

:deep(.el-input__inner),
:deep(.el-textarea__inner) {
    background: rgba(255, 255, 255, 0.1);
    border-color: rgba(255, 255, 255, 0.2);
    color: white;
}

:deep(.el-input__inner::placeholder),
:deep(.el-textarea__inner::placeholder) {
    color: rgba(255, 255, 255, 0.4);
}
</style>
