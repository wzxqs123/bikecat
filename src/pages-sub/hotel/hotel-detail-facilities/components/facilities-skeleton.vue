<template>
  <view class="p-[30rpx]">
    <wd-skeleton
      :row-col="[[{ width: '60%', height: '108rpx' }, { width: '30%' }]]"
      animation="gradient"
    />
  </view>

  <!-- 开业时间等 -->
  <view class="p-[30rpx]">
    <wd-skeleton
      :row-col="[
        [{ width: '15%' }, { width: '25%' }, { width: '15%' }, { width: '25%' }],
        [{ width: '15%' }, { width: '25%' }, { width: '15%' }, { width: '25%' }],
      ]"
      animation="gradient"
    />
  </view>

  <!--酒店功能设施 -->
  <view class="rounded-t-[24rpx] overflow-hidden">
    <view class="bg-[rgba(0,0,0,0.16)] flex items-center justify-between">
      <view class="p-[30rpx] flex-1 h-[86rpx]">
        <wd-skeleton
          :row-col="[
            [{ width: '20%' }, { width: '20%' }, { width: '20%' }, { width: '20%' }],
            [{ width: '20%' }, { width: '20%' }, { width: '20%' }, { width: '20%' }],
          ]"
          animation="gradient"
        />
      </view>
      <view class="shrink-0 basis-[60rpx] py-[30rpx]">
        <wd-skeleton :row-col="[{ width: '60rpx', height: '70rpx' }]" animation="gradient" />
      </view>
    </view>
  </view>
  <!-- 介绍 -->
  <view
    class="rounded-t-[24rpx] bg-[#fff] pt-[24rpx] px-[30rpx]"
    :style="{
      paddingBottom: `calc(128rpx + env(safe-area-inset-bottom))`,
    }"
  >
    <!-- tab栏 -->
    <view class="bg-[#fff] mb-[28rpx] py-[12rpx]">
      <wd-skeleton
        :row-col="[[{ width: '25%' }, { width: '25%' }, { width: '25%' }]]"
        animation="gradient"
      />
    </view>
    <!-- 酒店介绍 -->
    <view>
      <view class="mb-[20rpx]">
        <wd-skeleton :row-col="[{ width: '20%' }]" animation="gradient" />
      </view>
      <wd-skeleton theme="paragraph" />
      <view class="bg-[#F2F3F7] h-[16rpx] -ml-[30rpx] -mr-[30rpx] my-[30rpx]"></view>
    </view>
    <!-- 订房必读 -->
    <view class="pb-14rpx">
      <view class="mb-[20rpx]">
        <wd-skeleton :row-col="[{ width: '20%' }]" animation="gradient" />
      </view>
      <wd-skeleton theme="paragraph" />
      <view class="bg-[#F2F3F7] h-[16rpx] -ml-[30rpx] -mr-[30rpx] my-[30rpx]"></view>
    </view>
    <!-- 酒店政策 -->
    <view>
      <view class="mb-[20rpx]">
        <wd-skeleton :row-col="[{ width: '20%' }]" animation="gradient" />
      </view>
      <wd-skeleton theme="paragraph" />
      <view class="bg-[#F2F3F7] h-[16rpx] -ml-[30rpx] -mr-[30rpx] my-[30rpx]"></view>
    </view>
  </view>
</template>
<script lang="ts" setup></script>
<style lang="less" scoped></style>
