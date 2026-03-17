<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages-sub/location-select/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '目的地选择' },
}
</route>

<template>
  <scroll-view class="h-[100vh]" scroll-y @scroll="onOuterScroll">
    <view class="w-[100vw] sticky top-0 z-9 bg-white">
      <wd-search
        placeholder-left
        v-model="searchKeyword"
        :placeholder="tab === '1' ? '城市/区域/酒店' : '酒店/关键字'"
        custom-class="!px-[24rpx] !h-[72rpx] !pt-[32rpx] !pb-[30rpx] search-input"
        hide-cancel
        @change="onSearch"
        @search="onHandleSearch"
        :maxlength="50"
      ></wd-search>
    </view>
    <!-- 搜索关键字为空展示 -->
    <view v-show="!searchKeyword" class="h-full">
      <view class="mb-[16rpx]">
        <LocationCurrentCell></LocationCurrentCell>
        <HistoryCity></HistoryCity>
      </view>

      <scroll-view class="h-[calc(100%-132rpx)]" scroll-y>
        <view
          class="h-[88rpx] grid grid-cols-[auto_auto] text-[#555555] border-b-[1px] border-b-[#EDEDED] border-b-solid bg-white"
        >
          <view class="tab-item" @click="tab = '1'" :class="tab === '1' && 'active hm-bold-2'">
            国内酒店
          </view>
          <view class="tab-item" @click="tab = '2'" :class="tab === '2' && 'active hm-bold-2'">
            {{ hotSearchName }}热搜
          </view>
        </view>
        <CitySelectIndexbar :tab="tab" ref="indexBarRef">
          <template #top>
            <HotCity></HotCity>
          </template>
        </CitySelectIndexbar>
      </scroll-view>
    </view>

    <view v-show="searchKeyword" class="h-[calc(100%-134rpx)] bg-[#ffffff]">
      <SearchCity
        :searchKeyword="searchKeyword"
        ref="searchCityRef"
        v-if="tab === '1'"
      ></SearchCity>
      <SearchKeyword
        :searchKeyword="searchKeyword"
        ref="searchKeywordRef"
        v-if="tab === '2'"
      ></SearchKeyword>
    </view>
  </scroll-view>
  <position-modal />
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import CitySelectIndexbar from './components/city-select-indexbar.vue'
import LocationCurrentCell from './components/location-current-cell.vue'
import HistoryCity from './components/history-city.vue'
import HotCity from './components/hot-city.vue'
import SearchCity from './components/search-city.vue'
import SearchKeyword from './components/search-keywords.vue'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore, useHotelPoiStore } from '@/store'

const searchKeywordRef = ref()
const searchCityRef = ref()
const indexBarRef = ref()
const tab = ref('1')
const searchKeyword = ref('') // 搜索框v-model
const query = defineProps<{ type: 'ticket' | 'hotel'; activeTab?: string }>()
const pages = getCurrentPages()
onShow(() => {
  if (query.activeTab) {
    tab.value = query.activeTab
  }
})

const hotSearchName = computed(() => {
  return useSearchStore().hotelCityInfo.cityName?.replace('市', '') || ''
})

const timer = ref(null)
const onOuterScroll = (e) => {
  if (tab.value === '1') {
    if (timer.value) {
      clearTimeout(timer.value)
      timer.value = null
    }

    timer.value = setTimeout(() => {
      nextTick(() => {
        indexBarRef.value?.init(e.detail.scrollTop)
      })
    }, 200)
  }
}

// 节流搜索
const onSearch = (e) => {
  nextTick(() => {
    tab.value === '1' ? searchCityRef.value.onSearch(e) : searchKeywordRef.value.onSearch(e)
  })
}

// 监听输入框搜索事件
const onHandleSearch = (e) => {
  const trimKeyword = e.value && e.value.trim()
  if (trimKeyword) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()

    useHotelPoiStore().updatePoiInfo({
      keyword: trimKeyword,
      filterType: undefined,
      filterId: undefined,
      filterName: undefined,
    })

    // 保存poi历史记录
    useSearchStore().updateHotelHistory({
      cityCode: '',
      cityName: '',
      type: 'onlyKeyword' as const,
      // 非城市扩展keyword
      filterType: '',
      filterId: '',
      keyword: trimKeyword,
    })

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
:deep(.wd-search__input) {
  height: 72rpx !important;
}
:deep(.wd-search__block) {
  border-radius: 36rpx !important;
}
:deep(.wd-tabs__body) {
  position: static !important;
}
:deep(.search-input) {
  --wot-color-bg: #f3f4f8;
  --wot-search-cancel-color: #bfbfbf;
}

.tab-item {
  position: relative;
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  line-height: 42rpx;
  &.active {
    color: #222222;
    &::after {
      position: absolute;
      bottom: 10rpx;
      left: 50%;
      display: block;
      width: 100%;
      width: 86rpx;
      height: 8rpx;
      content: '';
      background: linear-gradient(270deg, #00d7e5 0%, rgba(0, 215, 229, 0.6) 99.29%);
      border-radius: 4rpx;
      transform: translateX(-50%);
    }
  }
}
</style>
