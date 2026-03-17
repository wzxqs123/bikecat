<!--
 * @Author: Czy
 * @Date: 2024-10-16 17:46:58
 * @FilePath: /bikecat/src/pages/index/components/hot-hotel-item.vue
 *  
-->
<template>
  <view class="bg-white rounded-[20rpx] mb-[14rpx]" @tap="goMuseumDetail">
    <image
      :src="
        props.hotelItem.thumbNailUrl ||
        'https://hx-mp-res.hitrips.cn/crowdsource-wechat/newLogo.png'
      "
      mode="aspectFill"
      class="w-full h-[250rpx] rounded-t-[20rpx]"
    />
    <view class="px-[16rpx] py-[20rpx]">
      <view
        class="text-[#2F2F2F] mb-[10rpx] text-[30rpx] leading-[42rpx] hm-medium font-500 line-clamp-2"
      >
        {{ props.hotelItem.hotelName }}
      </view>
      <view
        class="mb-[10rpx] text-[24rpx] text-[#767675] leading-[34rpx] truncate"
        v-if="props.hotelItem?.businessZoneName"
      >
        近{{ props.hotelItem?.businessZoneName }}
        <!-- // `距您${props.hotelItem?.distance}m ${props.hotelItem?.poiName ? `·近${props.hotelItem?.poiName}` : ''}` -->
      </view>
      <view class="flex items-baseline text-[#FF4222] mb-[10rpx]" v-if="isLogined">
        <view class="hm-medium font-500 text-[38rpx] leading-[43rpx]">
          {{ props.hotelItem?.lowRate }}
        </view>
        <view class="text-[24rpx] ml-[4rpx]">起</view>
      </view>

      <view v-else class="text-[#00D7E5] text-[26rpx]" @tap.prevent.stop="goLoginPage">
        登录查看低价
      </view>

      <view class="flex flex-wrap items-center gap-[12rpx]">
        <!-- 标签最多显示2个 -->
        <view
          v-for="(tag, index) in getFieldsByCode(props.hotelItem?.facilities)?.slice(0, 2)"
          :key="index"
          class="px-[8rpx] hm-medium text-[20rpx] text-[#767675] leading-[36rpx] border border-solid border-[#EAEAEA] rounded-[6rpx]"
        >
          {{ tag }}
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ELongHotelDTO } from '@/service/hotel/hotel.d'
import { useUserStore, useSysStore } from '@/store'
import { getFieldsByCode } from '@/utils'
import { navigateTo } from '@/utils/navigateTo'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = defineProps<{
  hotelItem: ELongHotelDTO
}>()
// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}
const goMuseumDetail = () => {
  // if (isLogined.value) {
  //   navigateTo('/pages-sub/hotel/hotel-detail/index', {
  //     hotelId: props.hotelItem?.hotelId,
  //     review: JSON.stringify(props.hotelItem?.review),
  //   })
  // } else {
  //   goLoginPage()
  // }
  useSysStore().isRefreshRp = true
  navigateTo('/pages-sub/hotel/hotel-detail/index', {
    hotelId: props.hotelItem?.hotelId,
  })
}
</script>

<style lang="scss" scoped>
//
</style>
