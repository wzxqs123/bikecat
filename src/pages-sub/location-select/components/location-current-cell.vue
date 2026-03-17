<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/location-select/components/location-current-cell.vue
 *  
-->
<template>
  <view class="px-[24rpx] pb-[30rpx] bg-[#fff] text-[#222222]">
    <view class="pb-[20rpx] text-[32rpx] leading-[46rpx] hm-medium-500">当前位置</view>
    <view class="flex items-center justify-between gap-[40rpx]">
      <view
        class="text-[28rpx] py-[20rpx] px-[16rpx] rounded-[6rpx]"
        :class="selfLocation.status === '2' ? 'bg-[rgba(0,215,229,0.12)]' : 'bg-[#F3F4F8]'"
      >
        <view
          v-if="selfLocation.status === '0'"
          class="text-[#00D7E5] flex items-center gap-[12rpx] leading-[45rpx]"
        >
          <wd-loading :size="14" color="#00D7E5" />
          正在定位中...
        </view>
        <view
          v-else-if="selfLocation.status === '2'"
          class="text-[#00D7E5] flex items-center gap-[12rpx]"
        >
          <image
            class="w-[30rpx] h-[30rpx] shrink-0"
            src="https://hx-mp-res.hitrips.cn/bikecat/position-fail.png"
            mode="scaleToFill"
          />
          获取定位失败
        </view>
        <view
          class="leading-[28rpx] text-[24rpx] flex items-center gap-[12rpx]"
          @click="handleClick"
          v-else
        >
          <image
            class="w-[30rpx] h-[30rpx] shrink-0"
            src="https://hx-mp-res.hitrips.cn/bikecat/position-black.png"
            mode="scaleToFill"
          />
          {{ selfLocation.longAddress }}
        </view>
      </view>
      <view
        class="flex items-center shrink-0 gap-[4rpx] h-[56rpx] border-solid border-[1px] border-[#EAEAEA] rounded-full px-[12rpx] custom-bg"
        @click="refreshLocation"
      >
        <image
          class="w-[30rpx] h-[30rpx] shrink-0"
          src="https://hx-mp-res.hitrips.cn/bikecat/dingwei2.png"
          mode="scaleToFill"
        />
        <text class="text-[#00D7E5] text-[26rpx] leading-[30rpx]">重新定位</text>
      </view>
    </view>
  </view>
  <authorization-popup @refreshLocation="refreshLocation" />
</template>

<script lang="ts" setup>
import { useSearchStore, useSysStore, useHotelPoiStore } from '@/store'

let selfLocation = ref<{
  longitude: number
  latitude: number
  address: string
  longAddress: string
  cityName: string
  cityCode: string
  status?: string
}>({
  longitude: 0,
  latitude: 0,
  address: '',
  longAddress: '',
  cityName: '',
  cityCode: '',
  status: '0', // 0:定位中 1:定位成功 2:定位失败
})

const refreshLocation = () => {
  selfLocation.value.status = '0'
  useSysStore()
    .fetchUserLocation(true)
    .then((res) => {
      selfLocation.value.cityCode = res.cityId

      selfLocation.value.cityName = res.cityName
      selfLocation.value.longitude = res.longitude
      selfLocation.value.latitude = res.latitude
      selfLocation.value.address = res.address
      selfLocation.value.longAddress = res.longAddress
      selfLocation.value.status = '1'
    })
    .catch((err) => {
      selfLocation.value.status = '2'
    })
}
const handleClick = () => {
  const item = {
    ...selfLocation.value,
    type: 'city' as const,
  }

  if (item.cityCode !== useSearchStore().hotelCityInfo.cityCode) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()
  }
  useSearchStore().hotelCityInfo = item
  useSearchStore().updateHotelHistory(item)

  uni.navigateBack()
}
onMounted(() => {
  refreshLocation()
})
onHide(() => {
  // 隐藏请求授权当前位置
  useSysStore().authorizationPopup = false
})
onUnload(() => {
  // 隐藏请求授权当前位置
  useSysStore().authorizationPopup = false
})
</script>

<style lang="scss" scoped>
.custom-bg {
  background: url('https://hx-mp-res.hitrips.cn/bikecat/position-bg.png') 0 0 no-repeat;
  background-size: 100% 100%;
}
</style>
