<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '支付',
  },
}
</route>

<template>
  <view class="">
    <web-view
      :src="query.webUrl"
      v-if="query.webUrl"
      @message="onMessage"
      @onPostMessage="handlePostMessage"
      @load="handleLoad"
    ></web-view>
    <view class="mt-2" v-else>暂无内容</view>
  </view>
</template>

<script lang="ts" setup>
//
import { useUserStore } from '@/store'

const userStore = useUserStore()

const query = withDefaults(
  defineProps<{
    webUrl?: string
  }>(),
  {},
)

const onMessage = (params) => {
  console.log('返回的', params)
}
const handlePostMessage = (params) => {
  console.log('handlePostMessage', params)
}
const handleLoad = (params) => {
  // console.log('handleLoad', params)
}
</script>

<style lang="scss" scoped>
//
</style>
