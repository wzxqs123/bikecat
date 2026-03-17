<template>
  <view class="h-[100vh] overflow-hidden">
    <wd-skeleton :row-col="headImgGroup" animation="gradient" />
    <view class="p-[30rpx] bg-[#fff] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]">
      <wd-skeleton :row-col="titGroup" animation="gradient" />
    </view>
    <div class="p-[30rpx] bg-[#fff]">
      <wd-skeleton :row-col="timeGroup" animation="gradient" />
    </div>
    <view
      class="px-[30rpx] pb-[30rpx] bg-[#fff] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]"
    >
      <view v-for="rPItem in 4" :key="'skeletonRp' + rPItem" class="mb-[30rpx]">
        <view class="flex p-[30rpx] re-item-main">
          <wd-skeleton :row-col="[{ size: '170rpx', type: 'rect' }]" animation="gradient" />
          <wd-skeleton
            :custom-style="{ width: '100%', marginLeft: '24rpx' }"
            :row-col="[1, { width: '50%' }, { width: '30%' }]"
            animation="gradient"
          />
        </view>
      </view>
    </view>
    <view
      class="bg-[#fff] pt-[30rpx] pb-[10rpx] px-[30rpx] border-b-[16rpx] border-b-solid border-b-[#FAFAFA]"
    >
      <view class="mb-[30rpx]">
        <wd-skeleton :row-col="[[{ width: '160rpx' }, { width: '120rpx' }]]" animation="gradient" />
      </view>

      <wd-skeleton
        :row-col="[
          [
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
          ],
          [
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
          ],
          [
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
            { width: '48px', height: '48px' },
          ],
          [
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
            { width: '48px', height: '16px' },
          ],
        ]"
        animation="gradient"
      />
    </view>
  </view>
</template>

<script lang="ts" setup>
import { SkeletonRowCol } from 'wot-design-uni/components/wd-skeleton/types'
const headImgGroup = ref<SkeletonRowCol[]>([{ height: '635rpx' }])
const titGroup = ref<SkeletonRowCol[]>([
  1,
  [{ width: '20%' }, { width: '20%' }, { width: '20%' }, { width: '20%' }],
  { height: '127rpx' },
])
const timeGroup = ref<SkeletonRowCol[]>([
  [{ width: '15%' }, { width: '15%' }, { width: '15%' }, { width: '15%' }, { width: '15%' }],
])
</script>

<style lang="scss" scoped>
.re-item-main {
  background: #ffffff;
  border-radius: 30rpx 30rpx 30rpx 30rpx;
  box-shadow: 0rpx 8rpx 20rpx 0rpx rgba(155, 155, 155, 0.16);
}
</style>
