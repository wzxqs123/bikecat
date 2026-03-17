<template>
  <view @tap="openPop">
    <slot>
      <text class="text-[#767675] text-[24rpx] leading-[34rpx]">星级说明</text>
    </slot>
  </view>

  <wd-popup
    v-model="popupShow"
    position="bottom"
    safe-area-inset-bottom
    @close="handleClose"
    custom-class="rounded-t-[24rpx] overflow-hidden text-[#2F2F2F]"
    custom-style="height: 70vh"
  >
    <view class="h-full" @touchmove.stop.prevent="noop">
      <view
        class="flex justify-end sticky top-[47rpx] right-[0rpx] z-[2] h-[0] pr-[30rpx]"
        @click="handleClose"
      >
        <wd-icon name="close-circle" size="36rpx" color="#999A9F"></wd-icon>
      </view>
      <scroll-view scroll-y class="h-full" enhanced :show-scrollbar="false" @touchmove.stop>
        <view class="relative px-[30rpx] pt-[35rpx]">
          <view class="absolute top-[40rpx] right-[48rpx] w-[163rpx] h-[163rpx] star-bg"></view>
          <view
            class="mb-[45rpx] hm-medium-500 text-[36rpx] text-[#2F2F2F] text-center leading-[52rpx]"
          >
            星级说明
          </view>
          <view class="flex items-center mb-[24rpx]">
            <view class="w-[8rpx] h-[30rpx] mr-[12rpx] bg-[#00D7E5] rounded-full"></view>
            <view class="hm-medium-500 text-[#2F2F2F] text-[30rpx] leading-[30rpx]">
              酒店星级说明
            </view>
          </view>
          <view class="mb-[60rpx] text-[26rpx] leading-[42rpx]">
            "五星级"、"四星级"、"三星级"、"二星级"、"一星级"等为挂牌星级酒店，即通过中国旅游饭店业协会的星级评定并获得相应称号的酒店。
          </view>

          <view class="mb-[50rpx]">
            <view class="flex items-center mb-[20rpx]">
              <view class="hm-medium-500 text-[30rpx]">豪华型酒店</view>
              <view
                class="py-[4rpx] px-[8rpx] ml-[12rpx] bg-[#FFE6CD] leading-[24rpx] text-[20rpx] text-[#704329] skew-x-[5rpx] rounded-t-[5rpx] rounded-br-[10rpx] rounded-bl-[5rpx]"
              >
                豪华
              </view>
            </view>
            <view class="text-[#999A9F] text-[26rpx] leading-[42rpx]">
              设备十分豪华，设施贴心，除了房间设施豪华外，服务设施齐全，可提供较多的增值服务。
            </view>
          </view>
          <view class="mb-[50rpx]">
            <view class="flex items-center mb-[20rpx]">
              <view class="hm-medium-500 text-[30rpx]">高档型酒店</view>
              <view
                class="py-[4rpx] px-[8rpx] ml-[12rpx] bg-[#FFE6CD] leading-[24rpx] text-[20rpx] text-[#704329] skew-x-[5rpx] rounded-t-[5rpx] rounded-br-[10rpx] rounded-bl-[5rpx]"
              >
                高档
              </view>
            </view>
            <view class="text-[#999A9F] text-[26rpx] leading-[42rpx]">
              室内环境艺术，设备豪华，装修高档，综合服务设施完善，服务质量优良，提供全面的优质服务。
            </view>
          </view>
          <view class="mb-[50rpx]">
            <view class="flex items-center mb-[20rpx]">
              <view class="hm-medium-500 text-[30rpx]">舒适型酒店</view>
              <view
                class="box-border py-[4rpx] ml-[12rpx] px-[8rpx] bg-[#F7F7F7] leading-[24rpx] text-[20rpx] text-[#767675] skew-x-[5rpx] rounded-[8rpx] border border-solid border-[rgba(112,122,134,0.1)]"
              >
                舒适
              </view>
            </view>
            <view class="text-[#999A9F] text-[26rpx] leading-[42rpx]">
              装修良好，提供食宿外，还有商务相关的综合服务设施，提供良好的服务。
            </view>
          </view>
          <view class="mb-[50rpx]">
            <view class="flex items-center mb-[20rpx]">
              <view class="hm-medium-500 text-[30rpx]">经济型酒店</view>
              <view
                class="box-border py-[4rpx] ml-[12rpx] px-[8rpx] bg-[#F7F7F7] leading-[24rpx] text-[20rpx] text-[#767675] skew-x-[5rpx] rounded-[8rpx] border border-solid border-[rgba(112,122,134,0.1)]"
              >
                经济
              </view>
            </view>
            <view class="text-[#999A9F] text-[26rpx] leading-[42rpx]">
              装修简单，提供食宿和基本的设施服务，配套部分综合服务设施，提供基本的服务。
            </view>
          </view>
        </view>
      </scroll-view>
    </view>
  </wd-popup>
</template>
<script lang="ts" setup>
const popupShow = ref(false)

const noop = () => {}

const openPop = () => {
  popupShow.value = true
}

const handleClose = () => {
  popupShow.value = false
}
</script>
<style lang="scss" scoped>
.star-bg {
  background: url('https://hx-mp-res.hitrips.cn/bikecat/star-describe-bg.png') 0 0 no-repeat;
  background-size: contain;
}
</style>
