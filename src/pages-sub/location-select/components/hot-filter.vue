<template>
  <view class="flex flex-col gap-[30rpx] py-[30rpx] px-[24rpx]">
    <view v-for="item in data" :key="item.nameCn" class="text-[#222222] flex flex-col gap-[20rpx]">
      <view class="leading-[45rpx] text-[32rpx] hm-medium-500">{{ item.nameCn }}</view>
      <view class="flex gap-[16rpx] flex-wrap">
        <view
          v-for="innerItem in item.subHotelFilterInfos"
          :key="innerItem.id"
          class="bg-[#F3F4F8] rounded-[6rpx] leading-[45rpx] h-[64rpx] px-[24rpx] truncate leading-[64rpx] text-center text-[28rpx] max-w-[calc(50%-10rpx)]"
          @tap="handleClick(innerItem)"
        >
          {{ innerItem.nameCn }}
        </view>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { hotelFilterList } from '@/service/hotel/hotel'
import { ELongHotelFilterDTO } from '@/service/hotel/hotel.d'
import { useSearchStore, useHotelPoiStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'

const data = ref<ELongHotelFilterDTO[]>([])

watch(
  () => useSearchStore().hotelCityInfo.cityCode,
  () => {
    getHotFilter()
  },
)

const getHotFilter = () => {
  Promise.all([
    hotelFilterList({
      cityId: useSearchStore().hotelCityInfo.cityCode || '0101',
      hotFilter: true,
    }),
    hotelFilterList({
      cityId: useSearchStore().hotelCityInfo.cityCode || '0101',
      hotFilter: true,
      filterType: '1888',
    }),
  ]).then(([filterRes, hotRes]) => {
    let hotData = hotRes.rows || []
    if (hotData?.[0]?.subHotelFilterInfos?.length > 0) {
      hotData[0].nameCn = '热门区域'
      hotData[0].subHotelFilterInfos = hotData[0].subHotelFilterInfos.slice(0, 6)
    } else {
      hotData = []
    }

    // 品牌
    const brandData = filterRes.rows?.find((item) => item.nameCn === '品牌')
    if (brandData && brandData.subHotelFilterInfos?.length > 0) {
      const brandSubId = []
      const brandSub =
        brandData.subHotelFilterInfos?.filter((brandItem) => {
          if (
            (brandItem.id === '29323' ||
              brandItem.id === '56' ||
              brandItem.id === '32' ||
              brandItem.id === '39438' ||
              brandItem.id === '39744' ||
              brandItem.id === '97') &&
            !brandSubId.includes(brandItem.id)
          ) {
            brandSubId.push(brandItem.id)
            return true
          } else {
            return false
          }
        }) || []
      brandData.subHotelFilterInfos = brandSub
      hotData.push(brandData)
    }
    // 住宿类型
    const typeThemeData = filterRes.rows?.find((item) => item.nameCn === '类型/主题') || {}
    const themeSubData = []
    const typeSubData = []
    typeThemeData.subHotelFilterInfos?.forEach((typeItem) => {
      if (typeItem.typeId === '1031') {
        // 住宿类型
        typeSubData.push(typeItem)
      } else if (typeItem.typeId === '1012') {
        // 主题
        themeSubData.push(typeItem)
      }
    })
    const typeSub =
      typeSubData.filter((brandItem) => {
        if (
          brandItem.id === '679' ||
          brandItem.id === '680' ||
          brandItem.id === '681' ||
          brandItem.id === '519' ||
          brandItem.id === '11031' ||
          brandItem.id === '506'
        ) {
          return true
        } else {
          return false
        }
      }) || []

    // 住宿类型
    if (typeSub.length > 0) {
      const typeSubResult = {
        ...typeThemeData,
        nameCn: '住宿类型',
        subHotelFilterInfos: typeSub,
      }
      hotData.push(typeSubResult)
    }
    // 主题类型
    if (themeSubData.length > 0) {
      const themeSubResult = {
        ...typeThemeData,
        nameCn: '主题特色',
        subHotelFilterInfos: themeSubData.slice(0, 6),
      }
      hotData.push(themeSubResult)
    }
    data.value = hotData
  })
}
const pages = getCurrentPages()
onMounted(() => {
  getHotFilter()
})

const handleClick = (itemValue: ELongHotelFilterDTO) => {
  const item = {
    ...useSearchStore().hotelCityInfo,
    type: 'filter' as const,
    // 非城市扩展keyword
    filterId: itemValue.id,
    filterType: itemValue.typeId,
    keyword: itemValue.nameCn,
  }
  useSearchStore().updateHotelHistory(item)

  const poiInfoItem = {
    keyword: '',
    filterId: itemValue.id,
    filterName: itemValue.nameCn,
    filterType: itemValue.typeId,
  }
  useHotelPoiStore().restFilterListData()
  useHotelPoiStore().updatePoiInfo({})

  // 保存poi信息
  useHotelPoiStore().updatePoiInfo(poiInfoItem)

  const findListPageIndex = pages.findIndex(
    (item) => item.route === 'pages-sub/hotel/hotel-list/index',
  )

  if (findListPageIndex === -1) {
    navigateTo('/pages-sub/hotel/hotel-list/index')
  } else {
    const delta = pages.length - findListPageIndex - 1
    uni.navigateBack({
      delta,
    })
  }
}
</script>
