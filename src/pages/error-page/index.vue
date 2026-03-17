<!--
 * @Author: Czy
 * @Date: 2025-02-08 10:22:37
 * @FilePath: /bikecat/src/pages/error-page/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
    navigationStyle: 'custom',
  },
}
</route>

<template>
  <view class="h-screen w-full flex flex-col justify-center items-center">
    <image
      src="https://hx-mp-res.hitrips.cn/museum-wechat/503-new-error.png"
      mode="scaleToFill"
      class="w-[420rpx] h-[334rpx]"
    />
    <span class="text-[#999A9F] text-[30rpx] mt-[90rpx] mb-[106rpx]">抱歉，我们遇到了一些问题</span>

    <view class="w-[280rpx]">
      <wd-button custom-class="!w-full !text-[32rpx]  !font-bold " size="large" @click="goHome">
        返回首页
      </wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { useSearchStore } from '@/store'
const goHome = () => {
  uni.reLaunch({
    url: '/pages/index/index',
  })
}
onShow(() => {
  // if (useSearchStore().hideCityCityCodeList.includes(useSearchStore().hotelCityInfo.cityCode)) {
  //   useSearchStore().resetHotelCityInfo()
  // }
})
</script>

<style lang="scss" scoped>
//
</style>
