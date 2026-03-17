<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2026-01-14 15:51:28
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2026-01-15 10:20:22
 * @FilePath: /bikecat/src/components/position-modal/position-modal.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <view class="">
    <wd-overlay :zIndex="999" :show="show" @click="closeModal">
      <view class="flex flex-col center h-100vh">
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/no-positioning-icon.png"
          mode="scaleToFill"
          class="w-[580rpx] h-[723rpx]"
        />
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/no-positioning-close-icon.png"
          mode="scaleToFill"
          class="w-[68rpx] h-[68rpx] mt-[50rpx]"
        />
      </view>
    </wd-overlay>
  </view>
</template>

<script lang="ts" setup>
//
import { useOrderStore, useSysStore } from '@/store/index'

const show = ref(false)

watch(
  () => useOrderStore().showPostionModal,
  () => {
    if (useOrderStore().showPostionModal) {
      openModal()
    } else {
      closeModal()
    }
  },
  { deep: true },
)

const openModal = () => {
  useOrderStore().showPostionModal = true
  show.value = true
}
const closeModal = () => {
  useOrderStore().showPostionModal = false
  show.value = false
}
</script>

<style lang="scss" scoped>
//
</style>
