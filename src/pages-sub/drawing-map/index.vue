<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/drawing-map/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
  },
}
</route>

<template>
  <view class="">
    <!-- <web-view
      :src="query.webUrl"
      v-if="query.webUrl"
      @message="onMessage"
      @onPostMessage="handlePostMessage"
      @load="handleLoad"
    ></web-view>
    <view class="mt-2" v-else>暂无内容</view> -->

    <web-view
      :src="testUrl"
      @message="onMessage"
      @onPostMessage="handlePostMessage"
      @load="handleLoad"
    ></web-view>
    <!-- <button @click="sendMessageToH5">Send Message to H5</button> -->
  </view>
</template>

<script lang="ts" setup>
//
import { useUserStore } from '@/store'

const userStore = useUserStore()

const query = withDefaults(
  defineProps<{
    webUrl?: string
    isLog?: string
  }>(),
  {
    webUrl: `http://192.168.10.118:9000/#/?lon=118.03684662289918&lat=24.625825618686697&token=db7d3c9ff708a9fb94021a68ee36b7fdcd95f00a671c5ae9d62cedce2592ad8bab7973ec2616b0d1b35c6c7f76b7ae46561d3ae9c59dbd00071436ec5e3ff770c1be0fc25f80b724cefe66cae056cf8a9dd42861bb1dacea294becd5c200d801446b670468c5a05834ed92e3b601f160`,
  },
)

const testUrl = computed(() => {
  console.log('登', query.isLog)
  if (query.isLog == '1') {
    console.log('====================================')
    console.log('登录了')
    console.log('====================================')
    return 'http://192.168.10.179:9000/#/?lon=118.03684662289918&lat=24.625825618686697&token=db7d3c9ff708a9fb94021a68ee36b7fdcd95f00a671c5ae9d62cedce2592ad8bab7973ec2616b0d1b35c6c7f76b7ae46561d3ae9c59dbd00071436ec5e3ff770c1be0fc25f80b724cefe66cae056cf8a9dd42861bb1dacea294becd5c200d801446b670468c5a05834ed92e3b601f160'
  } else {
    console.log('没登录')
    return 'http://192.168.10.179:9000/#/?lon=118.03684662289918&lat=24.625825618686697&from=xmy'
  }
})

const onMessage = (params) => {
  console.log('sssssss', params)

  // console.log('返回的', params)
}
const handlePostMessage = (params) => {
  console.log('handlePostMessage', params)
}
const handleLoad = (params) => {
  // console.log('handleLoad', params)
}
// const sendMessageToH5 = () => {
//   uni.postMessage({
//     data: {
//       message: 'Hello from UniApp',
//     },
//   })
// }

const autoRef = ref()
onShow(() => {
  // autoRef.value = uni.getBackgroundAudioManager()
  // // autoRef.value = null
  // autoRef.value.destory()
  // autoRef.value = null
  // alert(autoRef.value)
})

onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '嗨行旅游',
    // imageUrl: 'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})
</script>

<style lang="scss" scoped>
//
</style>
