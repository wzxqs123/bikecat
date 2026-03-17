<!--
 * @Author: Czy
 * @Date: 2024-10-29 10:45:04
 * @FilePath: /bikecat/src/pages-sub/location-select/components/hot-city.vue
 *  
-->
<template>
  <view
    class="pl-[24rpx] pr-[54rpx] py-[30rpx] bg-[#fff] text-[#222222] box-border"
    v-if="hotCityList.length > 0"
  >
    <view class="pb-[20rpx] text-[32rpx] leading-[45rpx] hm-medium-500">热门城市</view>
    <view class="grid grid-cols-4 gap-[16rpx]">
      <view
        v-for="item in hotCityList"
        :key="item.cityCode"
        :class="['hot-city-item truncate text-[28rpx]', { selected: getStyle(item.cityCode) }]"
        @click="handleClick(item)"
      >
        {{ item.cityName }}
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { GetCityPosList } from '@/service/home/home'
import { PosCityList } from '@/service/home/home.d'
import { useSearchStore, useHotelPoiStore } from '@/store'

const hotCityList = ref<PosCityList[]>([])

const getStyle = (code: string) => {
  return code === useSearchStore().hotelCityInfo.cityCode
}

const handleClick = (itemValue: PosCityList) => {
  if (itemValue.cityCode !== useSearchStore().hotelCityInfo.cityCode) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()
  }
  const item = {
    cityCode: itemValue.cityCode || '',
    cityName: itemValue.cityName,
    address: itemValue.cityName,
    longAddress: itemValue.cityName,
    cityId: itemValue.cityCode || '',
    type: 'city' as const,
  }
  useSearchStore().hotelCityInfo = item
  useSearchStore().updateHotelHistory(item)
  uni.navigateBack()
}

onMounted(() => {
  let data: any

  GetCityPosList(data).then((res) => {
    hotCityList.value = res.rows.slice(0, 12)
  })
})
</script>

<style lang="scss" scoped>
.hot-city-item {
  box-sizing: border-box;
  height: 64rpx;
  padding: 0 12rpx;
  line-height: 64rpx;
  color: #222222;
  text-align: center;
  background-color: #f3f4f8;
  border-radius: 6rpx;
  &.selected {
    color: #00d7e5;
    background-color: rgba(0, 215, 229, 0.1);
  }
}
</style>
