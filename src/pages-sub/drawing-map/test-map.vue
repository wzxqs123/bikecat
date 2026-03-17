<!--
 * @Author: Czy
 * @Date: 2025-06-16 17:03:03
 * @FilePath: /bikecat/src/pages-sub/drawing-map/test-map.vue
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
  <view class=""></view>
</template>

<script lang="ts" setup>
//
const props = defineProps<{
  longitude: string
  latitude: string
}>()
onMounted(() => {
  uni.openLocation({
    longitude: Number(props.longitude),
    latitude: Number(props.latitude),
    success: (success) => {
      console.log('打开成功')
    },
    complete: (complete) => {
      setTimeout(() => {
        uni.navigateBack()
      }, 1000)
    },
  })
})
</script>

<style lang="scss" scoped>
//
</style>
