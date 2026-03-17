<!--
 * @Author: Czy
 * @Date: 2025-03-06 15:11:27
 * @FilePath: /bikecat/src/components/ac-backtop/ac-backtop.vue
 *  
-->
<template>
  <view
    v-show="props.activeTab !== 'hotel-reservation'"
    class="z-20 bg-[#FFFFFF] center w-screen h-[130rpx] fixed bottom-[0rpx] right-[0rpx]"
    :style="{ paddingBottom: `${safeAreaInsets?.bottom}px` }"
  >
    <view class="flex ml-[34rpx]">
      <view
        class="flex flex-col text-[#222222] leading-[26rpx] text-[22rpx] mr-[50rpx] items-center"
        @click="openCustomer"
      >
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/kf-icon.png"
          mode="scaleToFill"
          class="flex w-[40rpx] h-[40rpx] mb-[11rpx]"
        />
        <text>问一问</text>
      </view>

      <view
        class="relative flex flex-col text-[#222222] leading-[26rpx] text-[22rpx] items-center"
        @tap.prevent.stop="handleCollect"
      >
        <image
          :src="
            isCollect
              ? 'https://hx-mp-res.hitrips.cn/bikecat/colloct-select-icon.png'
              : 'https://hx-mp-res.hitrips.cn/bikecat/colloct-icon.png'
          "
          mode="scaleToFill"
          class="flex w-[40rpx] h-[40rpx] mb-[11rpx]"
        />
        <text>收藏</text>

        <!-- 气泡内容 -->
        <view v-show="showCollectToast" class="collect-toast-content">
          <view class="flex items-center justify-between w-full h-full px-[24rpx] box-border">
            <view class="text-[#2F2F2F] text-[26rpx]">{{ collectMessage }}</view>
            <view class="flex items-center text-[#00D7E5] text-[26rpx]" @click="gColloct">
              <text>查看收藏列表</text>
              <wd-icon
                name="arrow-right"
                size="24rpx"
                custom-class="text-[#00D7E5] ml-[6rpx]"
              ></wd-icon>
            </view>
          </view>
        </view>
      </view>
    </view>

    <view
      class="mx-[30rpx] w-auto flex-1 text-[#fff] font-bold center rounded-full py-[24rpx]"
      @click="goTop"
      style="background: linear-gradient(90deg, #ff5d15 0%, #ff7e15 100%)"
    >
      查看房型
    </view>
  </view>
  <wd-toast />
</template>

<script lang="ts" setup>
import { ref } from 'vue'

import { navigateTo } from '@/utils/navigateTo'
import { hotelCollect } from '@/service/collect/collect'
import { useUserStore } from '@/store'
import { useToast } from 'wot-design-uni'
import { useSysStore } from '@/store'
import { openCustomerServiceChat, useDebounce } from '@/utils/index'
const toast = useToast()
interface Props {
  isCollect?: boolean
  hotelId?: string
  lowRate?: string
  hotelInfo?: any
  activeTab?: string
}

const props = withDefaults(defineProps<Props>(), {
  isCollect: false,
})

const emit = defineEmits(['onScrollChange', 'onCollectChange'])
const { safeAreaInsets } = uni.getWindowInfo() // 获取手机安全区域

const showCollectToast = ref(false) // 是否显示收藏气泡
const collectMessage = ref('收藏成功') // 收藏提示信息

const goTop = useDebounce(() => {
  emit('onScrollChange')
}, 100)
let timers = null
// 处理收藏
const handleCollect = () => {
  useUserStore().judgeLogin(() => {
    if (!props.hotelId) {
      console.error('缺少 hotelId')
      return
    }

    hotelCollect({
      id: props.hotelId,
      flag: !props.isCollect,
      collectionPrice: Number(props?.lowRate || 0),
      // collectionPrice: props.hotelInfo?.lowRate,
      hotelInfo: {
        score: props.hotelInfo?.serviceRank?.summaryScore,
        facilities: props.hotelInfo?.facilities,
        thumbNailUrl: props.hotelInfo?.thumbNailUrl,
      },
    }).then((res) => {
      const message = props.isCollect ? '收藏取消' : '收藏成功'

      collectMessage.value = message
      // 清除之前的定时器（防止多个提示叠加）
      if (timers) clearTimeout(timers)
      showCollectToast.value = true
      // 3秒后自动关闭
      timers = setTimeout(() => {
        showCollectToast.value = false
      }, 3000)

      // 通知父组件更新收藏状态
      emit('onCollectChange')
    })
  })
}

// 跳转到收藏列表
const gColloct = () => {
  showCollectToast.value = false
  navigateTo('/pages-sub/collection/index')
}

const openCustomer = () => {
  if (!useSysStore().extUrl) return toast.show('暂无客服在线')
  openCustomerServiceChat(useSysStore().extUrl)
}
</script>

<style lang="scss" scoped>
:deep(.wd-popover__container) {
  // top: 200rpx;
}
/* 收藏气泡样式 */
.collect-toast-content {
  position: absolute;
  top: -90rpx;
  left: 0;
  z-index: 500 !important;
  width: 368rpx;
  height: 74rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.15);
  transform: translateX(-13%) translateY(0);
}
</style>
