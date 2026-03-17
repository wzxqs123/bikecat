<!--
 * @Author: Czy 1162306744@qq.com
 * @Date: 2025-03-21 16:24:46
 * @LastEditors: Czy 1162306744@qq.com
 * @LastEditTime: 2026-01-04 12:00:08
 * @FilePath: /bikecat/src/pages-sub/hotel/hotel-fill-order/components/book-room-read-popup.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    :z-index="99"
    :close-on-click-modal="props.maskClosable"
    :safe-area-inset-bottom="true"
    custom-style="max-height: 60vh"
    custom-class="w-[full] rounded-t-[24rpx] bg-[#fff] px-[30rpx]"
  >
    <view class="pb-[40rpx]">
      <view
        class="flex items-center justify-center relative pt-[40rpx] mb-[50rpx] text-[36rpx] text-[#2F2F2F] hm-medium font-[500]"
      >
        <text>订房必读</text>
        <view class="absolute right-[6rpx] top-[36rpx]" @tap="closePopup">
          <image
            class="w-[36rpx] h-[36rpx] block"
            src="https://hx-mp-res.hitrips.cn/museum-wechat/close-icon.png"
            mode="scaleToFill"
          />
        </view>
      </view>
      <view class="mb-[36rpx]">
        <view class="mb-[24rpx] hm-medium font-[500] text-[30rpx] text-[#2F2F2F] leading-[30rpx]">
          入住限制
        </view>

        <template v-if="hotelDetail.bookingNoticeFacilities?.length > 0">
          <view
            class="text-26rpx text-[#767675] leading-[40rpx]"
            v-for="(item, idx) in hotelDetail.bookingNoticeFacilities"
            :key="idx"
          >
            {{ item.facilityName }}
          </view>
        </template>
        <div v-else class="text-26rpx text-[#767675] leading-[40rpx]">仅接待大陆客人</div>
      </view>

      <!-- <view>
        <view class="mb-[24rpx] hm-medium font-[500] text-[30rpx] text-[#2F2F2F] leading-[30rpx]">
          重要通知
        </view>
        <view class="text-26rpx text-[#767675] leading-[40rpx]">
          {{ hotelDetail.bookingNoticeFacilities?.[1]?.facilityName || '入住需带身份证' }}
        </view>
      </view> -->
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useHotelFillOrder } from '@/store'
const emit = defineEmits(['onSuccess'])
const props = withDefaults(
  defineProps<{
    maskClosable?: boolean
  }>(),
  {
    maskClosable: true,
  },
)
const { hotelDetail } = useHotelFillOrder()
const popupShow = ref(false)

const showPopup = () => {
  popupShow.value = true
}
const closePopup = () => {
  popupShow.value = false
}

defineExpose({
  showPopup,
})
</script>

<style lang="scss" scoped>
// .show-dot {
//   position: relative;
//   display: inline-block;
//   padding-left: 16rpx;
//   margin-bottom: 12rpx;
//   font-size: 24rpx;
//   &::after {
//     position: absolute;
//     top: 15rpx;
//     left: 0;
//     width: 6rpx;
//     height: 6rpx;
//     content: '';
//     background: #333333;
//     border-radius: 6rpx;
//   }
// }
</style>
