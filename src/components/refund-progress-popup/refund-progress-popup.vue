<template>
  <wd-popup
    v-model="refundProgressPopupShow"
    closable
    position="bottom"
    custom-class="w-[full] h-[800rpx] rounded-tl-[40rpx] rounded-tr-[40rpx] line-height-[44rpx] relative flex flex-col justify-between"
  >
    <view class="px-[32rpx]">
      <view class="text-[#333333] text-[30rpx] font-bold text-center mt-[48rpx] mb-[30rpx]">
        退款进度
      </view>

      <view v-if="refundStatus in refundStatusTitle" class="flex items-center mb-[32rpx]">
        <wd-icon
          :color="refundStatusTitle[refundStatus].color"
          :name="refundStatusTitle[refundStatus].icon"
          size="30rpx"
        ></wd-icon>
        <text
          class="text-[28rpx] pl-[8rpx]"
          :style="{ color: refundStatusTitle[refundStatus].color }"
        >
          {{ refundStatusTitle[refundStatus].title }}
        </text>
      </view>

      <view class="flex items-center mb-[24rpx] justify-between">
        <text class="text-[#333333] w-[40%] text-[26rpx]">退款原因</text>
        <view class="text-[#666666] w-[60%] ellipsis-3 text-right text-[26rpx]">
          {{ refundCause || '-' }}
        </view>
      </view>

      <view
        class="flex items-center pb-[24rpx] mb-[24rpx] justify-between"
        :style="{ borderBottom: '1px solid #e2e2e3' }"
      >
        <text class="text-[#333333] w-[40%] text-[26rpx]">退款金额</text>
        <view class="w-[60%] ellipsis-3 text-right">
          <text class="text-[#FF5D15] text-[22rpx]">￥</text>
          <text class="text-[#FF5D15] text-[36rpx] font-bold">
            {{ refundPrice }}
          </text>
        </view>
      </view>

      <view>
        <view class="text-[#333333] text-[26rpx] mb-[24rpx]">退款流程</view>
        <wd-steps :active="refundEndTime ? 1 : 0" vertical dot>
          <wd-step title="发起退款申请" :description="refundStartTime" />
          <wd-step
            title="退款成功"
            :description="refundEndTime"
            v-if="refundStatus !== 'REFUNDFAILED' && refundStatus !== 'APPLY_FAIL'"
          />
          <wd-step title="退款失败" :description="refundEndTime" v-else status="error" />
        </wd-steps>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
const refundStatusTitle = {
  APPLY_FAIL: {
    title: '退款失败',
    icon: 'close-circle',
    color: '#F05656',
  },
  REFUNDFAILED: {
    title: '退款失败',
    icon: 'close-circle',
    color: '#F05656',
  },
  REFUNDING: {
    title: '退款中',
    icon: 'time',
    color: '#f0883a',
  },
  APPLYING: {
    title: '退款中',
    icon: 'time',
    color: '#f0883a',
  },
  REFUNDED: {
    title: '退款成功',
    icon: 'check-circle',
    color: '#34d19d',
  },
}

defineProps<{
  refundStatus: string
  refundCause: string
  refundPrice: number
  refundStartTime: string
  refundEndTime?: string
}>()

const refundProgressPopupShow = ref(false)

const showPopup = () => {
  refundProgressPopupShow.value = true
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
.qa-cell-wrap {
  display: flex;
  flex-direction: column;
  row-gap: 24rpx;
  .problem-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: rgba(255, 127, 54, 0.8);
      border-radius: 4rpx 12rpx 4rpx 12rpx;
    }
  }
  .answer-cell {
    display: flex;
    column-gap: 16rpx;
    align-items: center;
    &-mark {
      padding: 1rpx 6rpx;
      font-weight: 500;
      color: #ffffff;
      background-color: #5bb4e8;
      border-radius: 12rpx 4rpx 12rpx 4rpx;
    }
  }
}
</style>
