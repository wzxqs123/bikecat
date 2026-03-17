<!--
 * @Author: Czy
 * @Date: 2024-09-20 15:23:06
 * @FilePath: /bikecat/src/components/customer-fab/customer-fab.vue
 *  
-->
<template>
  <slot>
    <movable-area class="moveRange" v-if="isShow">
      <movable-view
        class="consulting-fab"
        :x="useSysStore().fabPosition.x"
        :y="useSysStore().fabPosition.y"
        direction="horizontal"
        :out-of-bounds="true"
        @change="onChange"
        :disabled="useSysStore().fabPosition.isLeftColl"
      >
        <wd-transition
          :show="!useSysStore().fabPosition.isLeftColl && !useSysStore().fabPosition.isRightColl"
          name="zoom-in"
          :duration="10"
        >
          <image
            src="https://hx-mp-res.hitrips.cn/museum-wechat/kf-icon.png"
            mode="aspectFit"
            @click="openCustomer"
            class="!w-[130rpx] !h-[128rpx] consulting-fab-img"
          />
        </wd-transition>
        <wd-transition :show="useSysStore().fabPosition.isLeftColl" name="zoom-in" :duration="10">
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/coll-kf-icon.png"
            mode="aspectFit"
            class="ml-[-120rpx] w-[94rpx] h-[124rpx]"
            @click="tapHide('left')"
          />
        </wd-transition>
      </movable-view>
    </movable-area>
  </slot>
  <wd-toast />
</template>

<script lang="ts" setup>
//
import { openCustomerServiceChat, useDebounce } from '@/utils/index'
import { GetCustomerInfo } from '@/service/customer'
import { useToast } from 'wot-design-uni'
import { useSysStore } from '@/store'

const toast = useToast()

const openCustomer = () => {
  if (!useSysStore().extUrl) return toast.show('暂无客服在线')
  openCustomerServiceChat(useSysStore().extUrl)
}
const blacklist = ['pages/login/index', 'pages/error-page/index']
const isShow = ref(true)
onMounted(() => {
  setWindowWH()

  const currentRoute = getCurrentPages()[getCurrentPages().length - 1]?.route

  if (blacklist.includes(currentRoute)) {
    isShow.value = false
    return
  }
  if (useSysStore().extUrl) return
  GetCustomerInfo().then((res) => {
    useSysStore().extUrl = res.data?.kfUrl ?? ''
  })
})
const isTap = ref(false)
const tapHide = (type: string) => {
  isTap.value = true
  if (type === 'left') {
    useSysStore().fabPosition.x = '10rpx'
    useSysStore().fabPosition.isLeftColl = false
  } else if (type === 'right') {
    useSysStore().fabPosition.x = `${windowWidth.value - 40}px`
    useSysStore().fabPosition.isRightColl = false
  }
  isTap.value = false
}

const windowWidth = ref() // 窗口宽度 px

const setWindowWH = () => {
  let windowInfo: any = {}
  // #ifdef H5 || MP-WEIXIN || APP
  windowInfo = uni.getWindowInfo()
  // #endif

  windowWidth.value = windowInfo.windowWidth
}

const onChange = (e) => {
  if (e.detail.x < 0) {
    useSysStore().fabPosition.isLeftColl = true
    useSysStore().fabPosition.x = '-1rpx'
  }
}
defineExpose({
  openCustomer,
})
</script>

<style lang="less" scoped>
//
.consulting-fab {
  display: flex;
  justify-content: center;
  width: 140rpx;
  height: 140rpx;
  font-size: 20rpx;
  pointer-events: auto;
  .consulting-fab-img {
    width: 140rpx;
    height: 140rpx;
  }
}
.moveRange {
  position: fixed;
  left: 0rpx;
  bottom: 24%;
  z-index: 11;
  box-sizing: border-box;
  width: 160rpx;
  height: 220rpx;
  pointer-events: none;
  // background-color: pink;
}
</style>
