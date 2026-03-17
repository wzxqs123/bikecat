<!--
 * @Author: Czy
 * @Date: 2024-08-15 11:33:00
 * @FilePath: /bikecat/src/components/fly-navbar/fly-navbar.vue
 *  
-->
<template>
  <!-- 自定义导航栏: 默认透明不可见, scroll-view 滚动到 50 时展示 -->
  <view
    class="fly-navbar"
    id="navbar"
    :style="{
      position: noFixed ? 'unset' : 'fixed',
      paddingTop: (safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 'px',
      ...(bgColor ? { backgroundColor: bgColor } : {}),
      ...(linearGradient ? { background: linearGradient } : {}),
    }"
    :class="immersiveTop > props.scrollTopHandleNum ? 'immersive-nav-bar' : ''"
  >
    <!-- 1/3，多于1个页面，用返回图标 -->
    <navigator v-if="pages.length > 1" open-type="navigateBack" class="left-icon">
      <view class="w-8 h-8 flex items-center justify-center">
        <button
          class="i-carbon-chevron-left w-7 h-7"
          :class="
            immersiveTop > props.scrollTopHandleNum
              ? 'text-[#000]'
              : returnButColorClass
                ? returnButColorClass
                : 'text-white'
          "
        ></button>
      </view>
    </navigator>
    <!-- 2/3，只有1个页面，如果不是tabbar，需要首页图标 -->
    <!-- 这种情况一般出现在用户直接打开分享出去的详情页面，或者使用redirectTo等API -->
    <navigator
      v-else-if="!isTabbar"
      open-type="switchTab"
      url="/pages/index/index"
      class="left-icon"
    >
      <view class="w-8 h-8 flex items-center justify-center">
        <button
          class="i-carbon-home w-6 h-6"
          :class="
            immersiveTop > props.scrollTopHandleNum
              ? 'text-[#000]'
              : returnButColorClass
                ? returnButColorClass
                : 'text-white'
          "
        ></button>
      </view>
    </navigator>
    <!-- 3/3，如果当前页就是tabbar页，不用去首页，也就是什么图标都不需要 -->
    <view
      class="title"
      :style="{
        color: immersiveTop > props.scrollTopHandleNum ? '#000' : textColor ? textColor : '#fff',
        paddingRight: isSlot?.default ? capsuleWidth + 'px' : '',
      }"
    >
      <slot>
        {{ title || '' }}
      </slot>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { getIsTabbar } from '@/utils/index'
const isSlot = useSlots()
const props = withDefaults(
  defineProps<{
    title?: string
    bgColor?: string
    textColor?: string
    linearGradient?: string
    noFixed?: boolean
    returnButColorClass?: string
    immersiveTop?: number
    scrollTopHandleNum?: number
  }>(),
  {
    scrollTopHandleNum: 100,
  },
)
import { getCurrentInstance } from 'vue'

import { getRect, isArray } from 'wot-design-uni/components/common/util'
const instance = getCurrentInstance()
onMounted(() => {
  getRect('#navbar', false, instance.proxy).then((res) => {
    // 单行高度
    const singleLineHeight = res.height
  })
})
// 获取页面栈
const pages = getCurrentPages()
const isTabbar = getIsTabbar()

// 获取屏幕边界到安全区域距离
const { safeAreaInsets, safeArea, statusBarHeight } = uni.getWindowInfo()

// 获取胶囊按钮信息，计算右侧安全距离
const capsuleWidth = (() => {
  // #ifdef MP-WEIXIN
  const menuButtonInfo = uni.getMenuButtonBoundingClientRect()
  // 胶囊宽度 + 胶囊距离右边的距离
  return menuButtonInfo.width + (uni.getWindowInfo().windowWidth - menuButtonInfo.right) + 12
  // #endif
})()
onMounted(() => {
  // console.log('isSlot', isSlot?.default)
})
</script>

<style lang="scss" scoped>
.fly-navbar {
  top: 0;
  left: 0;
  z-index: 9;
  width: 100vw;
  color: #000;
  background-color: transparent;

  .left-icon {
    position: absolute;
    left: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    font-size: 44rpx;
    color: #000;
  }

  .title {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 44px;
    font-size: 32rpx;
    color: transparent;
  }
}
.immersive-nav-bar {
  width: 100%;
  // background: red;
  background-color: rgba(255, 255, 255, 1);
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  // transition:
  //   background-color 0.5s,
  //   box-shadow 0.5s;
}
</style>
