<!--
 * @Author: Czy
 * @Date: 2024-09-04 16:56:27
 * @FilePath: /bikecat/src/components/login-toolbar/login-toolbar.vue
 *  
-->
<template>
  <view
    class="fixed w-full px-[30rpx] box-border z-9999 mt-[20px]"
    v-if="!isLogined"
    :style="{ bottom: `calc(env(safe-area-inset-bottom) + ${offsetBottom} )` }"
  >
    <view
      class="px-[24rpx] bg-[#0F182F] bg-opacity-80 w-full box-border h-[100rpx] flex justify-between items-center rounded-[20rpx]"
    >
      <view class="flex items-center gap-x-[14rpx]">
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/logo.png"
          mode="scaleToFill"
          class="w-[58rpx] h-[58rpx]"
        />
        <text class="color-[#fff] text-[28rpx]">登录后海量酒店任你选~</text>
      </view>

      <wd-button
        size="small"
        @click="goLogin"
        custom-class="custom-bg text-[28px] !h-[60rpx] !px-[26rpx] !mx-0"
      >
        立即登录
      </wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
const props = defineProps({
  isLogined: {
    type: Boolean,
    default: false,
  },
  offsetBottom: {
    type: String,
    default: '70px',
  },
})

const goLogin = () => {
  uni.navigateTo({ url: '/pages/login/index?isShowNav=true' })
}
</script>

<style lang="scss" scoped>
.custom-bg {
  background: linear-gradient(270deg, #36d3ff 0%, #00d7e5 100%);
}
</style>
