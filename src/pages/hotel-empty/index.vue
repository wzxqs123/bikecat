<!--
 * @Author: Czy
 * @Date: 2025-02-08 10:22:37
 * @FilePath: /bikecat/src/pages/hotel-empty/index.vue
 *  酒店空数据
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
  <view class="h-screen w-full flex flex-col justify-center items-center px-[90rpx] box-border">
    <image
      src="https://hx-mp-res.hitrips.cn/bikecat/no-rp-icon.png"
      mode="scaleToFill"
      class="w-[280rpx] h-[280rpx]"
    />
    <text class="text-[#2F2F2F] text-[36rpx] mt-[22rpx] mb-[20rpx] font-bold">该酒店已下架</text>
    <view class="text-[#999A9F] text-[30rpx] text-center">
       抱歉，此酒店暂不可预订，
      <br />
      建议您返回酒店列表，查看其他可选酒店。
    </view>
    <view class="w-[280rpx] mt-[30rpx]">
      <wd-button custom-class="!w-full !text-[32rpx]  " size="large" @click="goHome">
        查看其他酒店
      </wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
//
const goHome = () => {
  //   uni.reLaunch({
  //     url: '/pages/index/index',
  //   })
  uni.navigateBack()
}
</script>

<style lang="scss" scoped>
//
</style>
