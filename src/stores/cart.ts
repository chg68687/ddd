import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

// 购物车商品接口
export interface CartItem {
  id: number
  name: string
  price: number
  image: string
  quantity: number
}

/**
 * 购物车 Store（Pinia 持久化）
 * 119安扬
 */
export const useCartStore = defineStore(
  'cart',
  () => {
    // 购物车列表
    const items = ref<CartItem[]>([])

    // 总数量
    const totalCount = computed(() => {
      return items.value.reduce((sum, item) => sum + item.quantity, 0)
    })

    // 总价格
    const totalPrice = computed(() => {
      return items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
    })

    // 添加商品到购物车
    const addItem = (goods: { id: number; name: string; price: number; image: string }) => {
      const exist = items.value.find((item) => item.id === goods.id)
      if (exist) {
        exist.quantity++
      } else {
        items.value.push({ ...goods, quantity: 1 })
      }
    }

    // 删除商品
    const removeItem = (id: number) => {
      const index = items.value.findIndex((item) => item.id === id)
      if (index !== -1) {
        items.value.splice(index, 1)
      }
    }

    // 修改商品数量
    const updateQuantity = (id: number, quantity: number) => {
      const item = items.value.find((item) => item.id === id)
      if (item) {
        if (quantity <= 0) {
          removeItem(id)
        } else {
          item.quantity = quantity
        }
      }
    }

    // 清空购物车
    const clearCart = () => {
      items.value = []
    }

    return { items, totalCount, totalPrice, addItem, removeItem, updateQuantity, clearCart }
  },
  {
    persist: true,
  }
)
