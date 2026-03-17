<template>
  <view class="px-[24rpx] pb-[46rpx] bg-[#fff] text-[#222222]" v-if="history.length > 0">
    <view
      class="pb-[20rpx] text-[28rpx] h-[64rpx] leading-[64rpx] flex justify-between items-center box-border hm-medium-500"
    >
      <text>历史搜索</text>
      <image
        class="w-[32rpx] h-[32rpx]"
        src="https://hx-mp-res.hitrips.cn/museum-wechat/delete-bin-line.png"
        mode="scaleToFill"
        @click="handleDelete"
      />
    </view>
    <view class="max-h-[224rpx] overflow-hidden bg-[#ffffff]">
      <view class="flex gap-[16rpx] flex-wrap">
        <view
          v-for="item in history"
          :key="item.type === 'city' ? item.cityCode : item.filterId"
          class="history-city-item truncate text-[28rpx] max-w-[calc(50%-10rpx)]"
          @click="handleClick(item)"
        >
          {{ item.type === 'city' ? item.cityName : item.keyword }}
        </view>
      </view>
    </view>
  </view>
  <wd-message-box selector="wd-message-box-slot" />
</template>

<script lang="ts" setup>
import { useSearchStore, useHotelPoiStore } from '@/store'
import { PosCityList } from '@/service/home/home.d'
import { useMessage } from 'wot-design-uni'
import { navigateTo } from '@/utils/navigateTo'

const history = ref<PosCityList[]>([])
const message = useMessage('wd-message-box-slot')

onShow(() => {
  getNewHistory()
})

onMounted(() => {
  getNewHistory()
})

const getNewHistory = () => {
  history.value = useSearchStore().hotelHistoryCity
}

const handleDelete = () => {
  message
    .confirm({
      msg: '确定清除历史记录？',
      title: '提示',
    })
    .then(() => {
      useSearchStore().hotelHistoryCity = []
      history.value = []
    })
}
const pages = getCurrentPages()
const handleClick = (item: PosCityList) => {
  if (item.type === 'city') {
    if (item.cityCode !== useSearchStore().hotelCityInfo.cityCode) {
      useHotelPoiStore().clearPoiInfo()
      useHotelPoiStore().restFilterListData()
    }
    useSearchStore().hotelCityInfo = item
    useSearchStore().updateHotelHistory(item)
    uni.navigateBack()
  } else {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()

    if (item.type === 'keyword' || item.type === 'onlyKeyword') {
      // 搜索关键字直接返回
      useHotelPoiStore().updatePoiInfo({
        keyword: item.keyword,
        filterType: undefined,
        filterId: undefined,
        filterName: undefined,
      })
    } else {
      // filter类型的跳转酒店列表
      useHotelPoiStore().updatePoiInfo({
        keyword: '',
        filterType: item.filterType,
        filterId: item.filterId,
        filterName: item.filterName,
      })
    }
    // 历史记录
    useSearchStore().updateHotelHistory(item)
    // 当前城市信息不同需要切换城市
    if (item.cityCode !== useSearchStore().hotelCityInfo.cityCode && item.type !== 'onlyKeyword') {
      useSearchStore().hotelCityInfo = item
    }

    // 其他信息跳转酒店列表，获取页面栈，已存在就回退，不存在就跳转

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
}
</script>

<style lang="scss" scoped>
.history-city-item {
  box-sizing: border-box;
  height: 64rpx;
  padding: 0 12rpx;
  line-height: 64rpx;
  color: #222222;
  text-align: center;
  background-color: #f3f4f8;
  border-radius: 6rpx;
}
</style>
