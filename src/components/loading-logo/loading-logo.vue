<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-08 13:54:02
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2025-12-11 17:59:06
 * @FilePath: /bikecat/src/components/loading-logo/loading-logo.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <!-- <view class="h-[60rpx] w-[180rpx] bg-[red]"> -->
  <canvas id="canvas" type="2d" class="h-[90rpx] w-[180rpx]"></canvas>
  <!-- </view> -->
</template>

<script lang="ts" setup>
//
import lottie from 'lottie-miniprogram'

onMounted(() => {
  const instance = getCurrentInstance()
  uni
    .createSelectorQuery()
    .in(instance)
    .select('#canvas')
    .node((res) => {
      const canvas = res.node
      const context = canvas.getContext('2d')
      // canvas.width = 180
      // canvas.height = 40
      //需要在任何 lottie 接口调用之前调用，传入 canvas 对象
      lottie.setup(canvas)
      //创建动画实例
      lottie.loadAnimation({
        //是否循环播放
        loop: true,
        //是否自动播放
        autoplay: true,
        //path:这里替换成你要用的动画链接 在线的使用path,本地的使用animationData，通过require引入
        path: 'https://hx-mp-res.hitrips.cn/bikecat/data.json',
        renderer: 'canvas',
        rendererSettings: { context },
      })
    })
    .exec()
})
</script>

<style lang="scss" scoped>
//
</style>
