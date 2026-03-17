<template>
  <scroll-view scroll-y class="h-full" :scroll-top="scrollTop" @scroll="onScroll">
    <!-- 加载动画 -->
    <view class="text-center pt-[48rpx]" v-if="searchLoading">
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/pay-loading.gif"
        mode="scaleToFill"
        class="w-[100rpx] h-[100rpx]"
      />
    </view>

    <!-- 空结果占位 -->
    <view
      class="pt-[180rpx] text-center"
      v-if="
        searchResult.length === 0 &&
        destinationResult.length === 0 &&
        !searchLoading &&
        isInitPage &&
        query.searchKeyword
      "
    >
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/voucher-empty.png"
        mode="scaleToFill"
        class="w-[414rpx] h-[410rpx]"
      />
      <view class="text-[28rpx] text-[#999999] font-normal text-center -mt-[30rpx]">
        很抱歉，当前搜索条件无符合结果
      </view>
    </view>

    <!-- 数据列表 -->
    <view v-if="(searchResult.length > 0 || destinationResult.length > 0) && !searchLoading">
      <view
        class="bg-[#F3F4F8] h-[60rpx] leading-[60rpx] text-[24rpx] text-[#555555] rounded-[6rpx] px-[24rpx]"
      >
        当前目的地及周边查询结果
      </view>
      <wd-cell-group border>
        <wd-cell v-if="ELongHotelDetailObj && Object.keys(ELongHotelDetailObj).length > 0">
          <template #icon>
            <image
              :src="getTypeImage('99')"
              class="w-[32rpx] h-[32rpx] mt-[6rpx] mr-[12rpx] shrink-0"
              mode="scaleToFill"
            />
          </template>
          <template #title>
            <view class="flex items-center gap-x-[12rpx]" @click="selectHotelObj">
              <view
                class="text-[#222222] text-[30rpx] font-bold truncate"
                v-html="highlightText(ELongHotelDetailObj?.hotelName)"
              ></view>
            </view>
          </template>
          <template #label>
            <view class="flex items-center text-[#999A9F]" @click="selectHotelObj">
              <!-- 酒店才有评分 -->

              <!-- 酒店、品牌、商圈、医院、学校、景点、地铁站、机场/车站、集团、地点才有城市  -->

              <text class="text-[26rpx] flex-auto w-0 truncate">
                <text class="truncate">
                  {{ ELongHotelDetailObj?.cityName }}/{{ ELongHotelDetailObj?.address }}
                </text>
              </text>
            </view>
          </template>
          <view class="text-[#555555] text-[28rpx] leading-[40rpx]">酒店</view>
        </wd-cell>

        <wd-cell
          clickable
          v-for="(searchItem, idx) in searchResult"
          :key="idx"
          @click="selectKeyWord(searchItem)"
        >
          <template #icon>
            <image
              :src="getTypeImage(searchItem.type)"
              class="w-[32rpx] h-[32rpx] mt-[6rpx] mr-[12rpx] shrink-0"
              mode="scaleToFill"
            />
          </template>
          <template #title>
            <view class="flex items-center gap-x-[12rpx]">
              <view
                class="text-[#222222] text-[30rpx] font-bold truncate"
                v-html="highlightText(searchItem?.name)"
              ></view>

              <view
                class="shrink-0 flex items-center"
                v-if="
                  searchItem?.starRate == '3' ||
                  searchItem?.starRate == '4' ||
                  searchItem?.starRate == '5'
                "
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/three-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '3'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/four-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '4'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/five-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '5'"
                />
              </view>
              <view class="shrink-0 flex items-center" v-else-if="searchItem?.category">
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star1-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '3'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star2-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '4'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star3-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '5'"
                />
              </view>
            </view>
          </template>
          <template #label>
            <view class="flex items-center text-[#888888]">
              <!-- 酒店才有评分 -->
              <text
                class="show-divider shrink-0"
                v-if="searchItem.type === '0' && searchItem.score"
              >
                {{ searchItem?.score }}
              </text>
              <!-- 酒店、品牌、商圈、医院、学校、景点、地铁站、机场/车站、集团、地点才有城市  -->
              <text
                class="shrink-0 text-[26rpx]"
                v-if="
                  ['0', '3', '5', '8', '9', '10', '11', '12', '13'].includes(searchItem.type) ||
                  getType(searchItem.type) === '地点'
                "
              >
                {{ useSearchStore().hotelCityInfo.cityName }}{{ getStr(searchItem) }}
              </text>
              <text class="text-[26rpx] flex-auto w-0 truncate">
                <text
                  v-if="
                    ['0', '11'].includes(searchItem.type) || getType(searchItem.type) === '地点'
                  "
                  class="truncate"
                >
                  {{ searchItem?.mallName || searchItem?.address }}
                </text>
                <text v-else class="truncate">
                  {{ searchItem?.address }}
                </text>
              </text>
            </view>
          </template>
          <view class="text-[#555555] text-[28rpx]">
            {{ getType(searchItem.type) }}
          </view>
        </wd-cell>
      </wd-cell-group>
      <view
        class="text-[28rpx] text-[#222222] px-[24rpx] hm-medium-500 flex items-center gap-[8rpx] h-[102rpx]"
        v-if="searchResult.length === 0 && Object.keys(ELongHotelDetailObj).length === 0"
      >
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/search-black.png"
          class="w-[40rpx] h-[40rpx] shrink-0"
          mode="scaleToFill"
        />

        很抱歉，当前城市未找到相关信息
      </view>
      <view
        class="bg-[#F3F4F8] h-[60rpx] leading-[60rpx] text-[24rpx] text-[#555555] rounded-[6rpx] px-[24rpx]"
        v-if="destinationResult.length > 0"
      >
        其他城市查询结果
      </view>
      <wd-cell-group border>
        <wd-cell
          clickable
          title-width="530rpx"
          v-for="(searchItem, idx) in destinationResult"
          :key="idx"
          @click="selectDestination(searchItem)"
        >
          <template #icon>
            <image
              :src="getRegionTypeImage(searchItem.regionType)"
              class="w-[32rpx] h-[32rpx] mt-[6rpx] mr-[12rpx] shrink-0"
              mode="scaleToFill"
            />
          </template>
          <template #title>
            <view class="flex items-center gap-x-[12rpx]">
              <view
                class="text-[#222222] text-[30rpx] font-bold truncate"
                v-html="highlightText(searchItem?.regionNameCn)"
              ></view>

              <view
                class="shrink-0 flex items-center"
                v-if="
                  searchItem?.starRate == '3' ||
                  searchItem?.starRate == '4' ||
                  searchItem?.starRate == '5'
                "
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/three-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '3'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/four-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '4'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/five-star-tag.png"
                  mode="scaleToFill"
                  class="w-[104rpx] h-[32rpx]"
                  v-if="searchItem?.starRate == '5'"
                />
              </view>

              <view class="shrink-0 flex items-center" v-else-if="searchItem?.category">
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star1-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '3'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star2-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '4'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star3-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx]"
                  v-if="searchItem?.category == '5'"
                />
              </view>
            </view>
          </template>
          <template #label>
            <view class="flex items-center text-[#888888]">
              <!-- 酒店才有评分 -->
              <text
                class="show-divider shrink-0"
                v-if="searchItem.regionType === 4 && searchItem.baseAttr?.score"
              >
                {{ searchItem.baseAttr?.score }}
              </text>
              <!-- 景区、商圈、酒店、地点、医院、学校、景点、地铁站、机场/车站、品牌、集团才有城市 -->
              <text
                class="shrink-0 text-[26rpx]"
                v-if="[2, 3, 4, 5, 6, 7, 8, 9, 10, 12, 13].includes(searchItem.regionType)"
              >
                {{ searchItem.parentNameCn }}{{ getRegionStr(searchItem) }}
              </text>

              <text class="text-[26rpx] flex-auto w-0 truncate">
                <text v-if="[4, 5, 9].includes(searchItem.regionType)" class="truncate">
                  {{ searchItem.baseAttr?.mallName || searchItem?.address }}
                </text>
                <text v-else class="truncate">
                  {{ searchItem?.address }}
                </text>
              </text>
            </view>
          </template>
          <view class="text-[#555555] text-[28rpx]">
            {{ RegionTypeMap.get(searchItem.regionType) }}
          </view>
        </wd-cell>
      </wd-cell-group>
    </view>

    <wd-gap safe-area-bottom height="0" bgColor="#fff"></wd-gap>
  </scroll-view>
</template>

<script lang="ts" setup>
import { useMessage } from 'wot-design-uni'
import { SEARCH_HOTEL_KEYWORD_LIST, SEARCH_TICKET_KEYWORD_LIST } from '@/utils/common'
import { SearchKeyWordHotel, SearchScenicList } from '@/service/home/home'
import { useSearchStore, useUserStore, useHotelPoiStore } from '@/store'
import { useDebounce } from '@/utils/index'
import { navigateTo } from '@/utils/navigateTo'
import { IVagueScenic, KeyWordDTO, ELongHotelDestinationDTO } from '@/service/home/home.d'
import { getType, RegionTypeMap, getTypeImage, getRegionTypeImage } from '@/service/home/constant'
const pages = getCurrentPages()
const isLogined = computed(() => useUserStore()?.isLogined ?? false) // 是否登录

const searchLoading = ref(false) // 搜索loading
const searchResult = ref([]) // 搜索结果
const ELongHotelDetailObj = ref<ELongHotelDestinationDTO>() // 酒店 id 搜出来的
const destinationResult = ref([]) // 搜索结果
const isInitPage = ref(false) // 是否初始化页面
const oldScrollTop = ref(0)
const scrollTop = ref(0)

const onScroll = (e) => {
  oldScrollTop.value = e.detail.scrollTop
}

const query = defineProps<{
  pageUrl?: string
  searchKeyword?: string
}>()

const highlightText = (text: string) => {
  if (!query.searchKeyword) return text
  const escapeRegExp = (str: string) => {
    // 转义所有正则表达式的元字符
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  }
  const safeSearchTerm = escapeRegExp(query.searchKeyword)
  const regex = new RegExp(safeSearchTerm, 'gi')
  return `<div style=' overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;'>${text.replace(regex, (match) => `<span style="color: #FF5D15;">${match}</span>`)} </div>`
}
const getStr = (record: KeyWordDTO) => {
  // 返回城市后面的斜杆 /
  if (['0', '11'].includes(record.type) || getType(record.type) === '地点') {
    // 地点、酒店、地铁站优先展示区域，区域字段为空在展示地址
    if (record.mallName || record.address) {
      return '/'
    } else {
      return ''
    }
  } else if (record.address) {
    return '/'
  } else {
    return ''
  }
}
const getRegionStr = (record: ELongHotelDestinationDTO) => {
  // 返回城市后面的斜杆 /
  if ([4, 5, 9].includes(record.regionType)) {
    // 酒店、地点、地铁站优先展示区域，区域字段为空在展示地址
    if (record.baseAttr?.mallName || record.address) {
      return '/'
    } else {
      return ''
    }
  } else if (record.address) {
    return '/'
  } else {
    return ''
  }
}

// 节流搜索
const onSearchDebounce = useDebounce(() => {
  searchFun()
}, 600)
const onSearch = (e) => {
  const trimKeyword = e.value && e.value.trim()
  if (!trimKeyword) {
    searchResult.value = []
    destinationResult.value = []
    return
  }
  onSearchDebounce()
}

const searchFun = () => {
  searchLoading.value = true
  if (!isInitPage.value) {
    isInitPage.value = true
  }

  const queryText = query.searchKeyword
  const trimKeyword = queryText && queryText.trim()
  if (!trimKeyword) {
    return
  }
  SearchKeyWordHotel({
    cityId: useSearchStore().hotelCityInfo?.cityCode,
    queryText: trimKeyword,
  })
    .then((res) => {
      const { keyWordDTOList, destinationDTOList, hotelDTO } = res.data
      searchResult.value = keyWordDTOList || []
      ELongHotelDetailObj.value = hotelDTO || {}
      destinationResult.value = destinationDTOList || []
    })
    .finally(() => (searchLoading.value = false))
}

const selectHotelObj = () => {
  if (isLogined.value) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()

    // 保存poi信息
    useHotelPoiStore().updatePoiInfo({
      keyword: ELongHotelDetailObj.value.hotelName,
      filterName: undefined,
      filterType: undefined,
      filterId: undefined,
    })

    const item = {
      cityCode: ELongHotelDetailObj.value.city,
      cityName: ELongHotelDetailObj.value.cityName,
      address: ELongHotelDetailObj.value.address,
      longAddress: ELongHotelDetailObj.value.cityName,
      cityId: ELongHotelDetailObj.value.city,
      type: 'keyword' as const,
      // 非城市扩展keyword
      filterType: '',
      filterId: '',
      keyword: ELongHotelDetailObj.value.hotelName,
    }

    // 历史记录
    useSearchStore().updateHotelHistory(item)
    // 当前城市信息不同需要切换城市
    if (ELongHotelDetailObj.value.city !== useSearchStore().hotelCityInfo.cityCode) {
      useSearchStore().hotelCityInfo = item
    }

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
  } else {
    goLoginPage()
  }
}
// 当前城市搜索点击
const selectKeyWord = (searchItem) => {
  if (isLogined.value) {
    useHotelPoiStore().clearPoiInfo()
    useHotelPoiStore().restFilterListData()
    // 选中POI为（集团、床型）,不会进行与对应筛选tap。13 / 17
    if (Number(searchItem.type) > 0 && !(searchItem.type === '13' || searchItem.type === '17')) {
      useHotelPoiStore().updatePoiInfo({
        keyword: '',
        filterId: searchItem.filterId + '',
        filterType: searchItem.filterType + '',
        filterName: searchItem.name,
      })

      const item = {
        ...useSearchStore().hotelCityInfo,
        type: 'filter' as const,
        filterId: searchItem.filterId + '',
        filterType: searchItem.filterType + '',
        keyword: searchItem.name,
      }
      // 历史记录
      useSearchStore().updateHotelHistory(item)
    } else {
      // filterType是-1的都当作关键字处理
      useHotelPoiStore().updatePoiInfo({
        keyword: searchItem.name,
        filterType: undefined,
        filterId: undefined,
        filterName: undefined,
      })
      const item = {
        ...useSearchStore().hotelCityInfo,
        type: 'keyword' as const,
        // 非城市扩展keyword
        filterType: '',
        filterId: '',
        keyword: searchItem.name,
      }
      // 历史记录
      useSearchStore().updateHotelHistory(item)
    }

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
  } else {
    goLoginPage()
  }
}

// 其他城市点击
const selectDestination = (searchItem) => {
  if (isLogined.value) {
    // regionType 等于 0 表示城市
    if (searchItem.regionType === 0) {
      if (searchItem.regionId !== useSearchStore().hotelCityInfo.cityCode) {
        useHotelPoiStore().clearPoiInfo()
        useHotelPoiStore().restFilterListData()
      }
      let item = {
        cityCode: searchItem.regionId || '',
        cityName: searchItem.regionNameCn,
        address: searchItem.regionNameCn,
        longAddress: searchItem.regionNameCn,
        cityId: searchItem.regionId || '',
        type: 'city' as const,
      }
      useSearchStore().hotelCityInfo = item
      useSearchStore().updateHotelHistory(item)
      uni.navigateBack()
    } else {
      useHotelPoiStore().clearPoiInfo()
      useHotelPoiStore().restFilterListData()

      if (searchItem.filterType > 0) {
        useHotelPoiStore().updatePoiInfo({
          keyword: '',
          filterType: searchItem.filterType + '',
          filterId: searchItem.filterId + '',
          filterName: searchItem.regionNameCn,
        })
        const item = {
          cityCode: searchItem.parentId || '',
          cityName: searchItem.parentNameCn,
          address: searchItem.parentNameCn,
          longAddress: searchItem.parentNameCn,
          cityId: searchItem.parentId || '',
          type: 'filter' as const,
          filterId: searchItem.filterId + '',
          filterType: searchItem.filterType + '',
          keyword: searchItem.regionNameCn,
        }
        // 历史记录
        useSearchStore().updateHotelHistory(item)
        // 当前城市信息不同需要切换城市
        if (searchItem.parentId !== useSearchStore().hotelCityInfo.cityCode) {
          useSearchStore().hotelCityInfo = item
        }
      } else {
        // filterType是-1的都当作关键字处理
        useHotelPoiStore().updatePoiInfo({
          keyword: searchItem.regionNameCn,
          filterType: undefined,
          filterId: undefined,
          filterName: undefined,
        })
        const item = {
          cityCode: searchItem.parentId || '',
          cityName: searchItem.parentNameCn,
          address: searchItem.parentNameCn,
          longAddress: searchItem.parentNameCn,
          cityId: searchItem.parentId || '',
          type: 'keyword' as const,
          // 非城市扩展keyword
          filterType: '',
          filterId: '',
          keyword: searchItem.regionNameCn,
        }
        // 历史记录
        useSearchStore().updateHotelHistory(item)
        // 当前城市信息不同需要切换城市
        if (searchItem.parentId !== useSearchStore().hotelCityInfo.cityCode) {
          useSearchStore().hotelCityInfo = item
        }
      }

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
  } else {
    goLoginPage()
  }
}

// 登录页
const goLoginPage = () => {
  uni.navigateTo({ url: '/pages/login/index' })
}

defineExpose({
  onSearch,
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
.show-divider {
  position: relative;
  display: inline-block;
  padding-right: 16rpx;
  margin-right: 16rpx;
  font-size: 24rpx;
  color: #999999;
  &::after {
    position: absolute;
    top: 27%;
    right: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #999999;
  }
}

:deep(.wd-cell__wrapper) {
  align-items: center !important;
  .wd-cell__left {
    flex: 1 1 auto !important;
  }
  .wd-cell__right {
    flex: 1 0 auto !important;
  }
  padding: 24rpx 0 16rpx 0 !important;
  margin-right: 24rpx;
}

:deep(.wd-cell__title) {
  width: 400rpx !important;
}
</style>
