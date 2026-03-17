<template>
  <view class="flex mt-[30rpx] px-[30rpx]" v-for="item in 5" :key="item">
    <wd-skeleton
      animation="gradient"
      :row-col="[{ width: '200rpx', height: '252rpx', type: 'rect' }]"
    />
    <wd-skeleton
      animation="gradient"
      :custom-style="{
        width: '100%',
        marginLeft: '12px',
      }"
      :row-col="[
        { width: '60%', height: '30rpx' },
        { width: '25%', height: '30rpx' },
        { width: '70%', height: '30rpx' },
        { width: '70%', height: '30rpx' },
        { width: '30%', height: '30rpx', marginLeft: '330rpx' },
      ]"
    />
  </view>
</template>

<script lang="ts" setup>
//
</script>

<style lang="scss" scoped>
//
</style>
