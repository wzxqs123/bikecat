<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-12-26 17:56:12
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2026-01-07 14:51:03
 * @FilePath: /bikecat/src/pages-sub/cancel-order/index.vue
 * @Description: 申请取消订单页面
 * 

-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '申请取消订单',
  },
}
</route>

<template>
  <view class="min-h-screen bg-[#F3F4F8] pb-[200rpx]">
    <!-- 订单取消条件与费用 -->
    <view class="bg-white px-[24rpx] pt-[32rpx] pb-[30rpx] mb-[16rpx]">
      <view class="text-[32rpx] text-[#2F2F2F] leading-[42rpx] hm-bold-2 mb-[30rpx]">
        {{
          status == Status.Paying || status == Status.Confirming
            ? '订单确认前可免费取消'
            : '订单取消条件与费用'
        }}
      </view>

      <!-- 取消规则表格 -->
      <view
        class="overflow-hidden box-border w-full border border-solid border-[#EAEAEA]"
        v-if="cancelPolicy?.shortDesc2?.length"
      >
        <!-- 表头 -->
        <view class="flex items-center border-b border-b-solid border-b-[#EAEAEA]">
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#F8F8FA] leading-[80rpx] text-center text-[28rpx] text-[#2F2F2F] hm-medium"
          >
            北京时间
          </view>
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#F8F8FA] leading-[80rpx] text-center text-[28rpx] text-[#2F2F2F] hm-medium border-l border-l-solid border-l-[#EAEAEA]"
          >
            取消规则
          </view>
        </view>
        <!-- 表格数据 -->
        <view
          v-for="(cancelItem, cancelIndex) in cancelPolicy?.shortDesc2"
          :key="'cancel' + cancelIndex"
          class="flex items-center border-b border-b-solid border-b-[#EAEAEA] last:border-none"
        >
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#fff] leading-[80rpx] text-center text-[26rpx]"
            :class="
              cancelItem.highlight && status != Status.Paying && status != Status.Confirming
                ? 'text-[#006790] font-500 custom-icon'
                : 'text-[#2F2F2F]'
            "
          >
            {{ cancelItem.time }}
          </view>
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#fff] leading-[80rpx] text-center text-[26rpx] border-l border-l-solid border-l-[#EAEAEA]"
            :class="
              cancelItem.highlight && status != Status.Paying && status != Status.Confirming
                ? 'text-[#006790] font-500'
                : 'text-[#2F2F2F]'
            "
          >
            {{ cancelItem.desc }}
          </view>
        </view>
      </view>
    </view>

    <!-- 取消原因 -->
    <view class="bg-white px-[24rpx] pt-[32rpx] pb-[30rpx] mb-[16rpx]">
      <view
        class="text-[32rpx] text-[#2F2F2F] leading-[42rpx] hm-bold-2 mb-[30rpx] flex items-center"
      >
        <text class="!text-[#F05656] mr-[6rpx]">*</text>
        <text>您的取消原因是什么呢?</text>
      </view>

      <view class="flex flex-wrap gap-[20rpx]">
        <view
          v-for="item in reasonOptions"
          :key="item.value"
          class="px-[24rpx] py-[16rpx] rounded-[8rpx] text-[26rpx] leading-[36rpx]"
          :class="
            selectedReason === item.value
              ? 'bg-[rgba(0,215,229,0.1)] text-[#00D7E5] border border-solid border-[#00D7E5]'
              : 'bg-[#F7F7F7] text-[#2F2F2F]'
          "
          @click="handleSelectReason(item.value)"
        >
          {{ item.label }}
        </view>
      </view>
    </view>

    <!-- 补充描述 - 只有选择了原因后才显示 -->
    <view class="bg-white px-[24rpx] pt-[32rpx] pb-[30rpx] mb-[16rpx]" v-if="selectedReason">
      <view class="text-[32rpx] text-[#2F2F2F] leading-[42rpx] hm-bold-2 mb-[30rpx]">补充描述</view>
      <wd-textarea
        v-model="description"
        :maxlength="200"
        clearable
        show-word-limit
        placeholder="请输入问题描述~"
        custom-textarea-container-class="custom-textarea !bg-[#F7F7F7]"
        custom-class="!bg-[#F7F7F7] rounded-[20rpx]"
      />
    </view>

    <!-- 底部安心保障 -->
    <view class="pt-[130rpx] pb-[60rpx]">
      <view class="text-center">
        <image
          class="w-[289rpx] h-[22rpx] mb-[30rpx]"
          src="https://hx-mp-res.hitrips.cn/bikecat/an-xin-logo.png"
          mode="aspectFit"
        ></image>
      </view>
      <view class="flex items-center justify-between text-[24rpx] text-[#666666] mx-[120rpx]">
        <view class="flex items-center gap-[4rpx]">
          <image
            class="w-[30rpx] h-[30rpx]"
            src="https://hx-mp-res.hitrips.cn/bikecat/an-xin.png"
          ></image>
          <text>价格安心</text>
        </view>
        <view class="flex items-center gap-[4rpx]">
          <image
            class="w-[30rpx] h-[30rpx]"
            src="https://hx-mp-res.hitrips.cn/bikecat/an-xin.png"
          ></image>
          <text>入住安心</text>
        </view>
        <view class="flex items-center gap-[4rpx]">
          <image
            class="w-[30rpx] h-[30rpx]"
            src="https://hx-mp-res.hitrips.cn/bikecat/an-xin.png"
          ></image>
          <text>售后安心</text>
        </view>
      </view>
    </view>

    <!-- 底部按钮 -->
    <view
      class="fixed bottom-0 left-0 right-0 bg-white px-[30rpx] py-[20rpx]"
      style="box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1)"
    >
      <wd-button
        @click="handleCancelOrder"
        size="large"
        block
        :loading="loading"
        :disabled="!selectedReason"
        custom-class="!h-[88rpx] !text-[32rpx] !hm-medium !font-500"
        custom-style="background: #00D7E5; border-radius: 101rpx; color: #fff; "
      >
        取消订单
      </wd-button>
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </view>
  <wd-toast />

  <!-- 取消结果弹窗 -->
  <CancelResultPopup
    v-model="showResultPopup"
    :type="resultType"
    :description="resultDescription"
    @back="handleResultBack"
    @action="handleResultAction"
  />
</template>

<script lang="ts" setup>
import { useToast } from 'wot-design-uni'
import type { CancelPolicy } from '@/service/hotel/hotel.d'
import { OrderCancel } from '@/service/order/order'
import { Status } from '@/service/order/order.d'
import CancelResultPopup from '@/components/cancel-result-popup/index.vue'
import { openCustomerServiceChat, useDebounce } from '@/utils/index'
import { useSysStore } from '@/store'

const toast = useToast()

// 结果弹窗相关
const showResultPopup = ref(false)
const resultType = ref<'success' | 'error'>('success')
const resultDescription = ref('晚订可能涨价或无房，快去重新预订吧')

// 订单ID
const orderId = ref('')
// 酒店ID
const hotelId = ref('')
// 订单状态 待支付PAYING 已取消CANCEL 待出行DOING  已完成FINISHED 确认中CONFIRMING
const status = ref('')
const loading = ref(false)
// 取消规则数据
const cancelPolicy = ref<CancelPolicy | null>(null)

// 取消原因选项
const reasonOptions = [
  { label: '出行计划有变', value: '出行计划有变' },
  { label: '酒店确认太慢', value: '酒店确认太慢' },
  { label: '订错/多订', value: '订错/多订' },
  { label: '其他渠道更优惠', value: '其他渠道更优惠' },
  { label: '无法入住', value: '无法入住' },
]

// 选中的取消原因
const selectedReason = ref('')
// 补充描述
const description = ref('')

// 选择取消原因
const handleSelectReason = (value: string) => {
  selectedReason.value = value
}

// 取消订单
const handleCancelOrder = useDebounce(() => {
  if (!selectedReason.value) {
    toast.error('请选择取消原因')
    return
  }

  // 统一调用 OrderCancel 接口
  if (loading.value) return
  loading.value = true
  OrderCancel({
    orderId: orderId.value,
    cancelReasonType: selectedReason.value,
    cancelReasonContent: description.value,
  })
    .then((response) => {
      if (response.code === 666) {
        // 取消失败
        resultType.value = 'error'
        resultDescription.value = '晚订可能涨价或无房，快去重新预订吧'
        showResultPopup.value = true
      } else {
        // 取消成功
        resultType.value = 'success'
        resultDescription.value = '晚订可能涨价或无房，快去重新预订吧'
        showResultPopup.value = true
      }
    })
    .catch(() => {
      // 请求失败
      resultType.value = 'error'
      resultDescription.value = '晚订可能涨价或无房，快去重新预订吧'
      showResultPopup.value = true
    })
    .finally(() => {
      loading.value = false
    })
}, 500)

// 返回按钮处理
const handleResultBack = () => {
  showResultPopup.value = false
  uni.navigateBack()
}

// 操作按钮处理（再次预定/联系客服）
const handleResultAction = () => {
  showResultPopup.value = false
  if (resultType.value === 'success') {
    // 再次预定 - 跳转到酒店详情页
    if (hotelId.value) {
      useSysStore().isRefreshRp = true
      uni.redirectTo({
        url: `/pages-sub/hotel/hotel-detail/index?hotelId=${hotelId.value}`,
      })
    } else {
      uni.navigateBack()
    }
  } else {
    // 联系客服
    if (!useSysStore().extUrl) {
      toast.show('暂无客服在线')
      return
    }
    openCustomerServiceChat(useSysStore().extUrl)
  }
}

// 页面加载时获取取消规则数据
onLoad((options) => {
  // 从路由参数获取订单ID
  if (options.orderId) {
    orderId.value = options.orderId
  }

  // 从路由参数获取酒店ID
  if (options.hotelId) {
    hotelId.value = options.hotelId
  }
  // 从路由参数获取订单状态
  if (options.status) {
    status.value = options.status
  }

  // 从路由参数获取取消规则数据
  if (options.cancelPolicy) {
    try {
      cancelPolicy.value = JSON.parse(decodeURIComponent(options.cancelPolicy))
    } catch (error) {
      console.error('解析取消规则数据失败', error)
    }
  }
})
</script>

<style lang="scss" scoped>
:deep(.custom-textarea) {
  .wd-icon,
  .wd-textarea__count {
    background: #f7f7f7 !important;
  }
}
.custom-icon {
  position: relative;
  &::before {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    display: block;
    width: 4rpx;
    content: '';
    background-color: #006790;
  }
  &::after {
    position: absolute;
    top: 50%;
    left: 0;
    display: block;
    content: '';
    border-style: solid;
    border-width: 15rpx;
    border-top-color: transparent;
    border-right-color: transparent;
    border-bottom-color: transparent;
    border-left-color: #006790;
    transform: translateY(-50%);
  }
}
:deep(.wd-button.is-disabled) {
  background: rgba(0, 215, 229, 0.2) !important;
}
</style>
