<template>
  <scroll-view scroll-y class="h-[calc(100%-90rpx)] bg-[#fff] relative">
    <!-- <view class="wraper sticky top-[0rpx] overflow-y-auto"> -->
    <wd-index-bar v-if="query.tab === '1' && data.length" ref="barRef" :scrollTop="scrollTop">
      <view v-for="item in data" :key="item.key" class="pb-[24rpx]">
        <wd-index-anchor :index="item.key" :custom-class="`!pl-[30rpx]  custom-anchor`">
          <view class="text-[#2F2F2F] text-[28rpx]" :class="{ anchor: item.key !== '#' }">
            {{ item.key === '#' ? '' : item.key }}
          </view>
        </wd-index-anchor>

        <slot name="top" v-if="item.key === '#'"></slot>
        <template v-else>
          <view
            v-for="city in item.list"
            :key="city.adCode"
            @click="handleClick(city)"
            class="pl-[70rpx] pr-[58rpx]"
          >
            <view
              class="h-[90rpx] leading-[90rpx] box-border text-[#2F2F2F] text-[28rpx] border-t-solid border-t-[1px] border-t-[#F3F4F8]"
            >
              {{ city.cityName || city.fullName }}
            </view>
          </view>
        </template>
      </view>
    </wd-index-bar>
    <view v-else>
      <HotFilter></HotFilter>
    </view>
    <wd-message-box />
  </scroll-view>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { getCountryList, eLongCountryList } from '@/service/platform-city'
import { useSearchStore, useHotelPoiStore } from '@/store'
import HotFilter from './hot-filter.vue'

const scrollTop = ref(0)
const barRef = ref(null)
const query = defineProps<{ tab: string }>()
const data = ref([])
const handleClick = (cityItem) => {
  // 酒店
  if (cityItem.cityId !== useSearchStore().hotelCityInfo.cityCode) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()
  }

  const item = {
    cityCode: cityItem.cityId || '',
    cityName: cityItem.cityName,
    longitude: cityItem?.lng,
    latitude: cityItem?.lat,
    address: cityItem.cityName,
    longAddress: cityItem.cityName,
    cityId: cityItem.cityId || '',
    type: 'city' as const,
  }
  useSearchStore().hotelCityInfo = item
  useSearchStore().updateHotelHistory(item)
  uni.navigateBack()
}

onMounted(() => {
  // 城市列表
  // 酒店
  eLongCountryList({
    platformCode: 'ELONG',
    countryId: '3800',
  }).then((res) => {
    let curData = res.rows || []
    curData.unshift({
      key: '#',
      list: [],
    })
    data.value = curData
  })
})

const init = (top: number) => {
  scrollTop.value = Math.floor(top)
  barRef.value?.init()
}
defineExpose({
  init,
})
</script>

<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
:deep(.wd-message-box__content) {
  text-align: left !important;
}

.wraper {
  height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
  background-color: #ffffff;
  // position: relative;
}
:deep(.wd-index-bar__sidebar) {
  top: 30rpx !important;
  z-index: 10 !important;
  transform: translateY(0) !important;
}
:deep(.wd-index-bar) {
  position: static !important;
}
:deep(.custom-anchor) {
  padding-top: 0;
  padding-bottom: 0;
  background-color: #fff;
  .anchor {
    padding-bottom: 6rpx;
  }
}
:deep(.custom-cell) {
  .wd-cell__wrapper {
    padding-top: 24rpx;
    padding-bottom: 24rpx;
  }
}
</style>
