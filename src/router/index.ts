import { createRouter, createWebHistory } from 'vue-router'
import Page1 from '../views/Page1.vue'
import Page2 from '../views/Page2.vue'
import Page3 from '../views/Page3.vue'
import Anfirst from '../views/Anfirst.vue'
import AnRef from '../views/AnRef.vue'
import ProductManager from '../views/ProductManager.vue'
import Ancard from '../views/ancard.vue'
import AnNav from '../views/AnNav.vue'
import AnTodo from '../views/AnTodo.vue'
import AnIndex from '../views/anIndex.vue'
import AnShouye from '../views/anShouye.vue'
import AnIcons from '../views/anIcons.vue'
import AnCombined from '../views/anCombined.vue'
import AnTransition from '../views/anTransition.vue'
import AnAnimateCss from '../views/anAnimateCss.vue'
import AnAdmin from '../views/anAdmin.vue'
import AnApiGoods from '../views/anApiGoods.vue'
import AnMovieList from '../views/anMovieList.vue'
import AnMultiApi from '../views/anMultiApi.vue'
import AnLocalGoods from '../views/anLocalGoods.vue'
import AnGoodsManage from '../views/anGoodsManage.vue'
import AnEchartsLine from '../views/anEchartsLine.vue'
import MyEcharts from '../views/MyEcharts.vue'
import AnUserList from '../views/anUserList.vue'
import AnUserDetail from '../views/anUserDetail.vue'
import AnMovieOn from '../views/anMovieOn.vue'
import AnMovieDetail from '../views/anMovieDetail.vue'
import AnProductList from '../views/anProductList.vue'
import AnProductDetail from '../views/anProductDetail.vue'
import AnCart from '../views/anCart.vue'
import ChartsView from '../views/ChartsView.vue'
import AnBigScreen from '../views/anBigScreen.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/admin' },
    // 数据可视化大屏：独立路由，无侧边栏
    { path: '/anbigscreen', component: AnBigScreen },
    // 管理员端：嵌套路由，子路由在 anAdmin 的 <router-view> 中渲染
    {
      path: '/admin',
      component: AnAdmin,
      redirect: '/anindex',
      children: [
        { path: '/anindex', component: AnIndex },
        { path: '/anshouye', component: AnShouye },
        { path: '/ancombined', component: AnCombined },
        { path: '/antransition', component: AnTransition },
        { path: '/ananimatecss', component: AnAnimateCss },
        { path: '/page1', component: Page1 },
        { path: '/page2', component: Page2 },
        { path: '/page3', component: Page3 },
        { path: '/anfirst', component: Anfirst },
        { path: '/anref', component: AnRef },
        { path: '/products', component: ProductManager },
        { path: '/ancard', component: Ancard },
        { path: '/annav', component: AnNav },
        { path: '/antodo', component: AnTodo },
        { path: '/anicons', component: AnIcons },
        { path: '/anapigoods', component: AnApiGoods },
        { path: '/anmovielist', component: AnMovieList },
        { path: '/anmultiapi', component: AnMultiApi },
        { path: '/anlocalgoods', component: AnLocalGoods },
        { path: '/angoodsmanage', component: AnGoodsManage },
        { path: '/anechartsline', component: AnEchartsLine },
        { path: '/myecharts', component: MyEcharts },
        { path: '/anuserlist', component: AnUserList },
        { path: '/anuserdetail/:id', component: AnUserDetail },
        { path: '/anmovieon', component: AnMovieOn },
        { path: '/anmoviedetail/:id', component: AnMovieDetail },
        { path: '/anproductlist', component: AnProductList },
        { path: '/anproductdetail/:id', component: AnProductDetail },
        { path: '/ancart', component: AnCart },
        { path: '/chartsview', component: ChartsView },
      ]
    },
  ],
})

export default router
