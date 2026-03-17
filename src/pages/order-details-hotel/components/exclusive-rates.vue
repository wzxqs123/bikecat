<template>
  <view class="rounded-[24rpx] bg-[#fff] custom-exclusive-rates p-[30rpx] mb-[20rpx]">
    <view class="flex justify-between items-center" @tap="exclusiveFlag = !exclusiveFlag">
      <text class="mr-[50rpx] text-[32rpx] text-[bold]">房费方案</text>
      <view class="custom-exclusive flex flex-1 justify-end items-center">
        <!-- <wd-img
        width="40rpx"
        height="40rpx"
        :src="
          isEnglish
            ? 'https://hx-mp-res.hitrips.cn/bikecat/chinese.png'
            : 'https://hx-mp-res.hitrips.cn/bikecat/english.png'
        "
        mode="aspectFit"
        custom-class="mr-[22rpx]"
        @tap.stop="isEnglish = !isEnglish"
      /> -->
        <wd-img
          width="20rpx"
          height="20rpx"
          :src="
            exclusiveFlag
              ? 'https://hx-mp-res.hitrips.cn/bikecat/exclusive-bottom.png'
              : 'https://hx-mp-res.hitrips.cn/bikecatexclusive-right.png'
          "
          mode="aspectFit"
          custom-class="text-[#A86A45]"
        />
      </view>
    </view>

    <view class="flex flex-col mt-[30rpx] text-[28rpx] leading-[50rpx]" v-if="exclusiveFlag">
      <template
        v-for="(textItem, textIndex) in props?.interest?.text.trim()?.split(/\r\n|\r|\n/)"
        :key="'text' + textIndex"
      >
        <view v-if="textItem">
          {{ `· ${textItem}` }}
        </view>
      </template>
    </view>
  </view>
</template>

<script setup lang="ts">
const exclusiveFlag = ref(false)
const isEnglish = ref(false)
const props = defineProps<{
  interest: any
}>()
</script>

<style lang="scss" scoped>
.custom-exclusive-rates {
  background-image: linear-gradient(180deg, #ffecd4 0%, #ffffff 37%);
  background-repeat: no-repeat;
  background-position: 0 0;
  background-size: 100% 109rpx;
  .custom-exclusive {
    height: 53rpx;
    background-image: url('https://hx-mp-res.hitrips.cn/bikecat/exclusive-price2.png');
    background-repeat: no-repeat;
    background-size: auto 53rpx;
  }
}
</style>
