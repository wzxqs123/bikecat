<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-26 15:03:47
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2026-01-06 10:42:59
 * @FilePath: /bikecat/src/pages/order-progress-details/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '订单进度详情',
    disableScroll: true,
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#fff] overflow-hidden">
    <view class="box-border px-[30rpx] pt-[30rpx]">
      <!-- 订单号 -->
      <view class="flex items-center text-[32rpx]">
        <text class="text-[#767675]">订单号</text>
        <text class="text-[#2F2F2F] ml-[20rpx]">{{ orderId }}</text>
        <text class="text-[#00D7E5] ml-[20rpx]" @click="toCopy(orderId)">复制</text>
      </view>
      <view class="w-[100vw] h-[2rpx] bg-[#EDEDED] mt-[33rpx] mb-[30rpx] ml-[-30rpx]"></view>
      <!-- 进度列表 -->
      <scroll-view
        scroll-y
        :show-scrollbar="false"
        enhanced
        class="relative hide-scrollbar"
        :style="{ height: scrollHeight + 'px' }"
      >
        <view v-for="(item, index) in historyList" :key="index" class="flex text-[28rpx]">
          <!-- 左侧时间线容器 -->
          <view class="flex flex-col items-center mr-[30rpx]">
            <!-- 步骤点外圈 -->
            <view
              class="w-[32rpx] h-[32rpx] rounded-full shrink-0 flex items-center justify-center"
              :class="index === 0 ? 'bg-[#E6F4F8]' : 'bg-[#F5F5F5]'"
            >
              <!-- 步骤点内圈 -->
              <view
                class="w-[16rpx] h-[16rpx] rounded-full"
                :class="index === 0 ? 'bg-[#006790]' : 'bg-[#D8D8D8]'"
              ></view>
            </view>
            <!-- 连接线 -->
            <view
              v-if="index < historyList.length - 1"
              class="w-[4rpx] bg-[#D8D8D8] flex-1 min-h-[60rpx]"
            ></view>
          </view>

          <!-- 右侧内容 -->
          <view class="flex-1 pb-[40rpx]">
            <view
              class="text-[28rpx] mb-[10rpx] leading-[42rpx]"
              :class="index === 0 ? 'text-[#006790] hm-medium font-500' : 'text-[#767675]'"
            >
              {{ item.content }}
            </view>
            <view class="text-[#999A9F] text-[24rpx] leading-[34rpx]">
              {{ item.recordTime }}
            </view>
          </view>
        </view>
      </scroll-view>
    </view>

    <view
      class="mx-auto w-auto fixed bottom-[70rpx] left-[36%] bg-[#fff] w-[196rpx] h-[58rpx] rounded-full"
      @click="openCustomer"
      v-if="isShowBtn"
    >
      <image
        src="https://hx-mp-res.hitrips.cn/bikecat/lxkf-icon.png"
        mode="scaleToFill"
        class="w-[196rpx] h-[58rpx]"
      />
    </view>
  </view>
  <wd-toast />
</template>

<script lang="ts" setup>
import { GetOrderHistory } from '@/service/order/order'
import type { HistoryItem } from '@/service/order/order.d'
import { useSysStore } from '@/store'
import { openCustomerServiceChat } from '@/utils/index'
import { useToast } from 'wot-design-uni'

const { safeAreaInsets } = uni.getWindowInfo()
const historyList = ref<HistoryItem[]>([])
const orderId = ref('')
const toast = useToast()
const scrollHeight = ref(0)

// 计算滚动区域高度
const calcScrollHeight = () => {
  const windowInfo = uni.getWindowInfo()
  // 总高度 - 顶部内容高度(订单号+分割线约120rpx) - 底部按钮区域(约130rpx) - 安全区域
  const topHeight = uni.upx2px(120)
  const bottomHeight = uni.upx2px(130)
  const safeBottom = safeAreaInsets?.bottom || 0
  scrollHeight.value = windowInfo.windowHeight - topHeight - bottomHeight - safeBottom
}

const getOrderHistory = () => {
  console.log('获取订单历史')

  if (!orderId.value) {
    console.error('订单ID为空')
    return
  }

  try {
    GetOrderHistory({ orderId: orderId.value }).then((res) => {
      if (res.code === 200 && res.data?.itemList) {
        historyList.value = res.data.itemList
      }
    })
    // console.log('开始获取订单历史，订单ID:', orderId.value)
    // const res = await GetOrderHistory({ orderId: orderId.value })
    // console.log('订单历史接口返回:', res)
    // if (res.code === 200 && res.data?.itemList) {
    //   historyList.value = res.data.itemList
    // }
  } catch (error) {
    console.error('获取订单进度失败:', error)
    uni.showToast({
      title: '获取订单进度失败',
      icon: 'none',
    })
  }
}

const toCopy = (copyVal: string) => {
  uni.setClipboardData({
    data: copyVal,
    success: () => {
      uni.showToast({
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}
const query = defineProps<{
  orderId: string
  isShowBtn?: boolean
}>()

onMounted(() => {
  console.log('页面已加载')
  calcScrollHeight()
  if (query.orderId) {
    orderId.value = query.orderId
    console.log('进来', orderId.value)

    getOrderHistory()
  }
})

const openCustomer = () => {
  if (!useSysStore().extUrl) return toast.show('暂无客服在线')
  openCustomerServiceChat(useSysStore().extUrl)
}
</script>

<style lang="scss" scoped>
:deep(::-webkit-scrollbar) {
  display: none;
  width: 0;
  height: 0;
  background: transparent;
}
</style>
