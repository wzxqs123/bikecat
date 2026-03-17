<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/hotel/hotel-fill-order/components/order-cost-details-popup.vue
 *  
-->
<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    closable
    :z-index="8"
    :close-on-click-modal="props.maskClosable"
    :safe-area-inset-bottom="true"
    :custom-style="`max-height: 60vh;`"
    custom-class="w-[full] rounded-t-[24rpx] !bg-[#F3F4F8] px-[30rpx]"
  >
    <view class="pb-[160rpx]">
      <view class="text-[32rpx] hm-bold-2 leading-[96rpx] text-[#2F2F2F] text-center">
        费用明细
      </view>
      <view class="bg-[#FFFFFF] rounded-[24rpx] px-[30rpx] py-[36rpx]">
        <view class="flex justify-between mb-[24rpx]">
          <text class="text-[32rpx] hm-medium font-[500]">在线付</text>
          <view class="text-[#FF4222] flex items-baseline">
            <view v-if="!selHotelRoom.hourlyRoom" class="text-[#767675] text-[24rpx]">
              {{ selHotelRoom.ratePlans?.[rpIndex].nightlyRates.length }}晚{{
                props.roomNumber
              }}间共
            </view>
            <text class="text-[28rpx]">￥</text>
            <text class="text-[30rpx] hm-bold-2">
              {{ (selHotelRoom.ratePlans?.[rpIndex].totalShowPrice * props.roomNumber).toFixed(2) }}
            </text>
          </view>
        </view>
        <!-- <view class="text-[28rpx] leading-[42rpx] mb-[6rpx] text-[#2F2F2F]">房费</view> -->
        <view class="flex justify-between items-center mb-[22rpx] last:mb-[0rpx]">
          <text class="text-[#999A9F] text-[28rpx] leading-[42rpx]">
            {{
              `${dayjs(selHotelRoom.ratePlans?.[rpIndex].nightlyRates[0].date).format('YYYY-MM-DD')} 无早餐`
            }}
          </text>
          <view class="text-[32rpx] text-[#767675] leading-[38rpx]">
            <text>{{ props.roomNumber }}x</text>
            <text class="ml-[5rpx] text-[24rpx]">￥</text>
            <text>{{ selHotelRoom.ratePlans?.[rpIndex].nightlyRates[0].showPrice }}</text>
          </view>
        </view>

        <template v-if="!selHotelRoom.hourlyRoom">
          <view
            v-for="(item, index) in selHotelRoom.ratePlans?.[rpIndex].nightlyRates"
            :key="'nightlyRates' + index"
            class="flex justify-between items-center mb-[22rpx] last:mb-[0rpx]"
          >
            <text class="text-[#999A9F] text-[28rpx] leading-[42rpx]">
              {{
                `${dayjs(item.date).add(1, 'day').format('YYYY-MM-DD')} ${showBreakFast(selHotelRoom.ratePlans?.[rpIndex].breakfastCount)}`
              }}
            </text>

            <view
              class="text-[32rpx] text-[#767675] leading-[38rpx]"
              v-if="index < selHotelRoom.ratePlans?.[rpIndex].nightlyRates.length - 1"
            >
              <text>{{ props.roomNumber }}x</text>
              <text class="ml-[5rpx] text-[24rpx]">￥</text>
              <text>{{ item.showPrice }}</text>
            </view>
          </view>
        </template>
      </view>

      <!-- 新增优惠 - 适用灰度用户 -->
      <view
        class="bg-[#FFFFFF] rounded-[24rpx] px-[30rpx] py-[36rpx] mt-[20rpx]"
        v-if="
          useUserStore()?.travelCatInfo?.betaTester &&
          selHotelRoom?.ratePlans[rpIndex]?.nightlyRates?.[0]?.promotions?.length > 0
        "
      >
        <view class="text-[#2F2F2F] text-[32rpx] pb-[24rpx] leading-[45rpx]">优惠</view>
        <view class="flex flex-col gap-[12rpx] text-[28rpx] text-[#FF4222]">
          <view
            class=""
            v-for="promotion in selHotelRoom?.ratePlans[rpIndex]?.nightlyRates?.[0]?.promotions ||
            []"
            :key="promotion.promotionTypeName"
          >
            {{ promotion.promotionTypeName }}
          </view>
        </view>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { useHotelFillOrder, useUserStore } from '@/store'
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
    roomNumber: number
  }>(),
  {
    maskClosable: true,
    roomNumber: 1,
  },
)
const { selHotelRoom, rpIndex } = useHotelFillOrder()
const emit = defineEmits(['onSuccess'])
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}
const showBreakFast = (val: number) => {
  let resName
  if (val === 0) {
    resName = '无早餐'
  } else if (val === 1) {
    resName = '含单早'
  } else if (val === 2) {
    resName = '含双早'
  } else if (val === 3) {
    resName = '含三早'
  } else {
    resName = `含${val}早`
  }
  return resName
}
defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped></style>
