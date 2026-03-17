<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '酒店列表',
  },
}
</route>

<template>
  <view
    class="min-h-[100vh] bg-white"
    @touchstart="handleTouchStart"
    @touchmove.prevent="handleTouchMove"
  >
    <z-paging
      ref="pagingRef"
      v-model="dataList"
      @query="queryList"
      lower-threshold="200rpx"
      safe-area-inset-bottom
      bg-color="#fff"
      auto-hide-empty-view-when-loading
      :auto-hide-loading-after-first-loaded="false"
      back-to-top-bottom="100rpx"
      :paging-style="{ top: '0rpx', bottom: '10rpx' }"
      @scroll="onScroll"
      :auto="false"
      refresher-default-text=""
      refresher-pulling-text=""
      @refresherStatusChange="refresherStatusChange"
      :refresher-end-bounce-enabled="false"
      loading-more-no-more-text="到底啦，没有更多酒店了"
      :show-loading-more-no-more-view="!hotListLoading"
    >
      <template #refresher>
        <view class="w-[full] flex justify-center h-[120rpx]">
          <view
            v-if="refresherStatus != 'default'"
            class="flex flex-col justify-center items-center"
          >
            <loading-logo />
            <view class="text-[#595959] text-[24rpx] mt-[0rpx]">
              {{
                refresherStatus == 'release-to-refresh'
                  ? '松开即可刷新...'
                  : '正在全网搜索低价，请稍等...'
              }}
            </view>
          </view>
        </view>
      </template>
      <template #top>
        <view class="box-border w-full px-[30rpx] py-[7rpx] bg-[#fff]">
          <view
            class="box-border flex items-center w-full h-[74rpx] px-[20rpx] bg-[#F3F4F8] rounded-full"
          >
            <view
              class="box-border flex justify-center items-center w-[90rpx] h-full"
              @click="changeDestination"
            >
              <view
                class="relative py-[5rpx] hm-medium-500 text-[#2F2F2F] text-center text-[26rpx] leading-[32rpx] w-full line-clamp-2"
              >
                {{
                  useSearchStore().hotelCityInfo.cityName || useSearchStore().hotelCityInfo.address
                }}

                <!-- 图标 -->
                <!-- <view class="absolute right-0 bottom-0 w-[14rpx] h-[14rpx] r-b-icon"></view> -->
              </view>
            </view>
            <!-- 竖线 -->

            <view class="w-[2rpx] h-[36rpx]"></view>

            <!-- 日历 -->
            <hotel-calendar-cell type="col" @handleDateConfirm="handleDateConfirm" />

            <!-- 竖线 -->
            <view class="w-[2rpx] h-[36rpx] bg-[#C7C7C7] ml-[-20rpx] mr-[-20rpx]"></view>
            <view class="flex items-between ml-[35rpx] items-center" @click="searchList">
              <view class="flex items-center">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/search-icon.png"
                  mode="aspectFit"
                  class="w-[34rpx] h-[34rpx] mr-[16rpx]"
                />
                <view class="w-[275rpx] leading-[40rpx] text-[26rpx] text-[#999A9F] truncate">
                  {{ searchHotelName || '酒店/关键词/品牌' }}
                </view>
              </view>
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/hotel-select-close.png"
                mode="scaleToFill"
                class="w-[24rpx] h-[24rpx] ml-[20rpx]"
                @click.stop="clearSearch"
                v-if="searchHotelName"
              />
            </view>
          </view>
        </view>
        <view class="relative h-[86rpx] px-[40rpx] flex items-center justify-between">
          <view
            class="absolute z-[-1] top-0 left-0 box-border w-full h-full px-[40rpx] flex items-center justify-between"
          >
            <view
              v-for="(filterItem, filterIndex) in filterNavList"
              :key="'filterList' + filterIndex"
              class="box-border flex items-center"
              :class="`show-${filterItem.key}`"
            >
              <view
                class="text-[26rpx] hm-medium-500 truncate"
                :class="
                  filterItem.colorIsChange || selDropMenuItem == filterItem.key
                    ? 'text-[#00D7E5]'
                    : 'text-[#2F2F2F]'
                "
              >
                {{ filterItem.title }}
              </view>
              <view
                v-if="!!isShowNum(filterItem)"
                class="box-border min-w-[28rpx] h-[28rpx] ml-[4rpx] text-center leading-[28rpx] text-[#fff] text-[22rpx] bg-[#00D7E5] rounded-full"
              >
                {{ isShowNum(filterItem) }}
              </view>
              <wd-img
                v-if="selDropMenuItem != filterItem.key"
                width="14rpx"
                height="16rpx"
                :src="
                  filterItem.colorIsChange
                    ? 'https://hx-mp-res.hitrips.cn/bikecat/down-arrow-blue.png'
                    : 'https://hx-mp-res.hitrips.cn/bikecat/down-arrow-dark-grey.png'
                "
                mode="aspectFit"
                custom-class="shrink-0 ml-[4rpx]"
              />
              <wd-img
                v-if="selDropMenuItem == filterItem.key"
                width="14rpx"
                height="16rpx"
                src="https://hx-mp-res.hitrips.cn/bikecat/up-arrow-blue.png"
                mode="aspectFit"
                custom-class="shrink-0 ml-[4rpx]"
              />
            </view>
          </view>

          <wd-drop-menu :custom-class="`custom-drop-menu`">
            <wd-drop-menu-item
              ref="dropMenuRef"
              v-for="(filterItem, filterIndex) in filterNavList"
              :key="'filterNavList' + filterIndex"
              :title="filterItem.title"
              :custom-class="`${filterItem.key}`"
              custom-popup-class="rounded-b-[12rpx]"
              @opened="() => handleMenuOpen(filterItem)"
              @closed="() => handleMenuClose(filterItem)"
            >
              <SortItem v-if="filterItem.key == 'sort'" :sort="sort" @onSort="onSort"></SortItem>
              <RegionalItem
                v-if="filterItem.key == 'regional'"
                ref="regionalItemRef"
                :filterInfoList="filterInfoList"
                :hotFilterInfoList="hotFilterInfoList"
                :outerFilterList="filterList"
                @setFilterInfoList="setFilterInfoList"
                @onConfirmRegional="onConfirmRegional"
              ></RegionalItem>

              <!-- <view class="bg-red w-[100px] h-[100px]">2</view> -->

              <HotelStarItem
                v-if="filterItem.key == 'hotelStar'"
                ref="hotelStarItemRef"
                :filterInfoList="filterInfoList"
                :outerFilterList="filterList"
                :priceObj="priceObj"
                @onConfirmStar="onConfirmStar"
              ></HotelStarItem>

              <FiltersItem
                v-if="filterItem.key == 'filters'"
                ref="filtersItemRef"
                :filterInfoList="filterInfoList"
                :outerSearchObj="searchObj"
                :outerBrandSelect="brandSelect"
                :outerFilterList="filterList"
                @save="handleFilterSave"
              ></FiltersItem>
            </wd-drop-menu-item>
          </wd-drop-menu>
        </view>
      </template>

      <template #loading>
        <!-- <view class="flex flex-col justify-center items-center">
          <loading-logo />
          <view class="text-[#595959] text-[24rpx] mt-[20rpx]">正在全网搜索低价，请稍等...</view>
        </view> -->
        <SkeletonItem v-if="!isFirstLoading" />
      </template>
      <!-- 🔥 首次加载骨架屏：独立于 z-paging 的 loading 状态，页面渲染时立即显示 -->
      <SkeletonItem v-if="isFirstLoading" />
      <view class="pt-[10rpx] pb-[30rpx]" v-show="!isFirstLoading">
        <!-- 骨架屏 -->
        <!-- <view v-if="refresherStatus == 'loading'">
          <SkeletonItem />
        </view> -->

        <view :class="dataList?.length > 0 ? 'pb-[24rpx]' : ''">
          <template v-for="(item, index) in dataList" :key="index">
            <HotelListItem
              v-if="!item.noShow"
              :hotelItem="item"
              :isFirst="Number(index) === 0"
              :isLast="Number(index) === dataList?.length - 1"
              :custom-style="{
                marginBottom: '-18rpx',
                borderRadius: '0rpx',
              }"
              :selectIdx="Number(index)"
              currentPageName="hotelList"
            ></HotelListItem>
          </template>
        </view>

        <!-- 搜索提示信息区域 -->
        <view class="p-[24rpx] bg-[#F4F6FC]" v-if="displayConfig.showMessage && showMessage">
          <!-- 提示文字 -->
          <view
            class="flex items-start justify-between text-[26rpx] text-[#222222] leading-[42rpx]"
          >
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/search-icon-grey.png"
                mode="aspectFit"
                class="w-[40rpx] h-[40rpx] mt-[5rpx] mr-[8rpx] shrink-0"
              />
              <text>{{ displayConfig.messageText }}</text>
            </view>

            <!-- 清空按钮（根据搜索类型决定是否显示及行为）-->
            <view
              v-if="displayConfig.showClearButton"
              class="flex items-center flex-shrink-0 text-[#555555]"
            >
              <view
                class="flex items-center justify-center text-[26rpx]"
                @click="displayConfig.clearAction"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/trash-icon.png"
                  mode="aspectFit"
                  class="w-[30rpx] h-[30rpx] mr-[8rpx]"
                />
                清空
              </view>
            </view>
          </view>

          <!-- 关键字标签（仅在有关键字时显示，点击×清除关键字） -->
          <!-- <view
            v-if="searchHotelName && displayConfig.showKeywordTag"
            class="flex items-center mt-[16rpx] mb-[16rpx]"
          >
            <view
              class="flex items-center h-[54rpx] px-[20rpx] bg-[#F3F4F8] rounded-[8rpx] text-[26rpx] text-[#2F2F2F]"
            >
              {{ searchHotelName }}
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/close-icon-grey.png"
                mode="aspectFit"
                class="w-[24rpx] h-[24rpx] ml-[12rpx]"
                @click="clearKeyword"
              />
            </view>
          </view> -->

          <!-- 筛选条件标签（如区域位置等，点击×可单独清除） -->
          <view
            v-if="displayConfig.showFilterTags && activeFilterTags.length > 0"
            class="flex flex-wrap items-center gap-[16rpx] mt-[16rpx] mb-[16rpx]"
          >
            <view
              v-for="(tag, tagIndex) in activeFilterTags"
              @click="clearFilterTag(tag)"
              :key="'filter-tag-' + tagIndex"
              class="flex items-center h-[54rpx] bg-[#FFFFFF] px-[12rpx] rounded-[8rpx] text-[26rpx] text-[#2F2F2F]"
            >
              {{ tag.name }}
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/close-icon-grey.png"
                mode="aspectFit"
                class="w-[24rpx] h-[24rpx] ml-[12rpx]"
              />
            </view>
          </view>
        </view>

        <!-- 推荐酒店区域（根据displayConfig.showRecommend决定是否显示） -->
        <template v-if="displayConfig.showRecommend && (searchHotelName || isFilter)">
          <view class="pb-[6rpx] pt-[26rpx] px-[30rpx] bg-white">
            <view class="flex items-center">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/recommend-icon.png"
                mode="aspectFit"
                class="w-[282rpx] h-[40rpx] mr-[8rpx]"
              />
              <!-- <text class="text-[28rpx] text-[#2F2F2F] hm-medium-500">为您推荐相似的酒店</text> -->
            </view>
          </view>
          <!-- 加载中动效 -->
          <view
            v-if="hotListLoading"
            class="box-border h-full flex flex-col justify-between items-center justify-center pt-[120rpx]"
          >
            <image
              src="https://hx-mp-res.hitrips.cn/museum-wechat/pay-loading.gif"
              mode="scaleToFill"
              class="w-[100rpx] h-[100rpx]"
            />
            <view class="mt-[28rpx] text-[#999A9F] text-[30rpx] leading-[42rpx]">
              正在为您推荐满足部分需求的酒店
            </view>
          </view>

          <template v-if="!hotListLoading && hotDataList.length > 0">
            <HotelListItem
              v-for="(item, index) in hotDataList"
              :key="index"
              :hotelItem="item"
              :isFirst="Number(index) === 0"
              :isLast="Number(index) === hotDataList?.length - 1"
              :custom-style="{
                marginBottom: '-18rpx',
                borderRadius: '0rpx',
              }"
              currentPageName="hotelList"
            ></HotelListItem>
          </template>
        </template>

        <!-- 底部没有更多提示（仅当结果数>10时显示） -->
        <!-- <view
          v-if="displayConfig.showNoMore"
          class="py-[30rpx] text-center text-[26rpx] text-[#999A9F]"
        >
          没有更多酒店啦
        </view> -->
      </view>

      <image
        v-if="showGoTop"
        src="https://hx-mp-res.hitrips.cn/bikecat/go-top.png"
        mode="scaleToFill"
        class="w-[76rpx] h-[76rpx] fixed bottom-[300rpx] right-[30rpx] z-9"
        @click="goTop"
      />
      <template #empty>
        <view class="text-center" v-if="!(searchHotelName || isFilter)">
          <image
            src="https://hx-mp-res.hitrips.cn/museum-wechat/empty-grey.png"
            mode="scaleToFill"
            class="w-[304rpx] h-[315rpx]"
          />
          <view class="text-[28rpx] text-[#999999] font-normal text-center mt-[24rpx]">
            暂无数据
          </view>
          <!-- <image
            src="https://hx-mp-res.hitrips.cn/bikecat/maintenance-icon.png"
            mode="scaleToFill"
            class="w-[420rpx] h-[334rpx]"
          />
          <view class="text-[28rpx] text-[#999A9F] font-normal text-center mt-[24rpx]">
            正在维护中，请稍后查看...
          </view> -->
        </view>
      </template>
    </z-paging>

    <!-- <login-toolbar :isLogined="isLogined" offsetBottom="20px" /> -->
  </view>
  <template v-if="isShow1">
    <page-container
      :z-index="1"
      :show="isShow2"
      :overlay="false"
      @beforeleave="afterleave"
    ></page-container>
  </template>
</template>

<script lang="ts" setup>
import HotelListItem from './components/hotel-list-item.vue'
import { GetHotelList, GetHotelRecommend, hotelFilterList } from '@/service/hotel/hotel'
import { useSearchStore, useHotelPoiStore, useSysStore, useUserStore } from '@/store'
import {
  ELongHotelDTO,
  ELongHotelFilterDTO,
  FilterList,
  ELongHotelSortEnumName,
  ELongHotelSortEnum,
  FilterNavList,
  SearchObj,
} from '@/service/hotel/hotel.d'
import qs from 'qs'
import { navigateTo } from '@/utils/navigateTo'
import dayjs from 'dayjs'
import { useMessage } from 'wot-design-uni'
import SortItem from './components/sort-item.vue'
import RegionalItem from './components/regional-item.vue'
import HotelStarItem from './components/hotelStar-item.vue'
import FiltersItem from './components/filters-item.vue'
const isLogined = computed(() => useUserStore().isLogined ?? false)
import SkeletonItem from './components/skeleton-item.vue'
const message = useMessage()
const pagingRef = ref()
const priceArr = ref<number[]>([0, 500])

const query = defineProps<{
  queryText?: string
}>()
const searchHotelName = ref('')
const dataList = ref<ELongHotelDTO>([])
const hotDataList = ref<ELongHotelDTO>([])
const hotListLoading = ref(false)
const isFirstLoading = ref(true) // 🔥 首次加载状态，控制初始骨架屏显示
const showMore = ref(false)
const showMessage = ref(false)
const totalCount = ref(0) // 记录总结果数量

// 搜索类型判断
const searchType = computed(() => {
  const hasKeyword = !!searchHotelName.value
  const hasFilter = isFilter.value
  if (hasKeyword && hasFilter) return 'keywordAndFilter' // 关键字+筛选
  if (hasKeyword) return 'keywordOnly' // 仅关键字
  if (hasFilter) return 'filterOnly' // 仅筛选
  return 'none' // 无搜索条件
})

// 统一管理显示逻辑
const displayConfig = computed(() => {
  const count = totalCount.value
  const type = searchType.value
  console.log('搜索类型', type)

  // 默认配置
  const config = {
    showMessage: false,
    messageText: '',
    showKeywordTag: false,
    showFilterTags: false, // 是否显示筛选条件标签
    showClearButton: false,
    clearAction: () => {},
    showRecommend: false,
    showNoMore: false,
  }

  if (type === 'none') return config

  // 仅关键字搜索
  if (type === 'keywordOnly') {
    if (count === 0) {
      config.showMessage = true
      config.messageText = '未找到符合条件的结果，请更改条件重新搜索'
      config.showKeywordTag = true
      config.showRecommend = true
    } else if (count <= 10) {
      // 结果≤10：只显示结果酒店+推荐酒店，不显示提示信息
      config.showMessage = false
      config.showRecommend = true
    } else {
      // 结果>10：显示结果酒店+底部提示"没有更多酒店啦"
      config.showMessage = false
      config.showNoMore = showMore.value
    }
  }

  // 仅筛选搜索
  if (type === 'filterOnly') {
    if (count === 0) {
      config.showMessage = true
      config.messageText = '未找到符合条件的结果，请更改条件重新搜索'
      config.showFilterTags = true
      config.showClearButton = true
      config.clearAction = clearFiltersOnly
      config.showRecommend = true
    } else if (count <= 10) {
      // 结果≤10：只显示结果酒店+清空按钮+推荐酒店，不显示提示信息
      config.showMessage = true
      config.messageText = '相关酒店已全部展示，可修改条件再次搜索'

      config.showFilterTags = true
      config.showClearButton = true
      config.clearAction = clearFiltersOnly
      config.showRecommend = true
    } else {
      // 结果>10：显示结果酒店+底部提示"没有更多酒店啦"
      config.showMessage = false
      config.showNoMore = showMore.value
    }
  }

  // 关键字+筛选搜索
  if (type === 'keywordAndFilter') {
    if (count === 0) {
      config.showMessage = true
      config.messageText = '未找到符合条件的结果，请更改条件重新搜索'
      config.showKeywordTag = true
      config.showFilterTags = true
      config.showClearButton = true
      config.clearAction = clearFiltersOnly
      config.showRecommend = true
    } else if (count <= 10) {
      config.showMessage = true
      config.messageText = '相关酒店已全部展示，可修改条件再次搜索'
      config.showKeywordTag = true
      config.showFilterTags = true
      config.showClearButton = true
      config.clearAction = clearFiltersOnly
      config.showRecommend = showMore.value
    } else {
      config.showMessage = false
      config.showNoMore = showMore.value
    }
  }

  return config
})

// 获取当前激活的筛选标签列表（用于在提示区域显示，最多10个）
const activeFilterTags = computed(() => {
  const tags: Array<{ name: string; type: string; filterId?: string; filterType?: string }> = []

  // 辅助函数：从 filterInfoList 中查找名称
  const findNameById = (filterId: string): string => {
    let foundName = ''
    const searchInList = (list: any[]) => {
      list?.forEach((item) => {
        if (String(item.id) === String(filterId)) {
          foundName = item.nameCn
        }
        if (item.hasSubNode && item.subHotelFilterInfos) {
          searchInList(item.subHotelFilterInfos)
        }
      })
    }
    searchInList(filterInfoList.value)
    return foundName
  }

  // 1. 获取区域位置筛选项
  const regionalItems = filterList.value.filter((item) =>
    regionalListTypeIds.includes(item.filterType),
  )
  regionalItems.forEach((item) => {
    const name = item.filterName || findNameById(item.filterId)
    if (name) {
      tags.push({
        name,
        type: 'regional',
        filterId: item.filterId,
        filterType: item.filterType,
      })
    }
  })

  // 2. 获取价格筛选（如果价格有变化）
  if (!(priceObj.value?.lowRate === 0 && priceObj.value?.highRate === 1050)) {
    const lowRate = priceObj.value?.lowRate || 0
    const highRate = priceObj.value?.highRate || 1050
    const priceText = highRate >= 1050 ? `¥${lowRate}以上` : `¥${lowRate}-${highRate}`
    tags.push({
      name: priceText,
      type: 'price',
    })
  }

  // 3. 获取星级筛选项
  const starItems = filterList.value.filter((item) => starListTypeIds.includes(item.filterType))
  starItems.forEach((item) => {
    const name = item.filterName || findNameById(item.filterId)
    if (name) {
      tags.push({
        name,
        type: 'star',
        filterId: item.filterId,
        filterType: item.filterType,
      })
    }
  })

  // 4. 获取其他筛选分类（住宿类型、设施、品牌等）
  const otherFilterItems = filterList.value.filter((item) =>
    filtersTypeIds.includes(item.filterType),
  )
  console.log('otherFilterItems', otherFilterItems)

  otherFilterItems.forEach((item) => {
    const name = item.filterName || findNameById(item.filterId)

    if (name) {
      tags.push({
        name,
        type: 'filters',
        filterId: item.filterId,
        filterType: item.filterType,
      })
    }
  })

  // 根据 filterId 去重（价格类型使用 type 作为 key）
  const uniqueTags = Array.from(
    new Map(tags.map((tag) => [tag.filterId || tag.type, tag])).values(),
  )

  // 最多返回10个标签
  return uniqueTags.slice(0, 10)
})

// 清除单个筛选标签
const clearFilterTag = (tag: {
  name: string
  type: string
  filterId?: string
  filterType?: string
}) => {
  if (tag.type === 'regional') {
    // 移除对应的区域位置筛选项
    const index = filterList.value.findIndex(
      (item) => item.filterId === tag.filterId && regionalListTypeIds.includes(item.filterType),
    )
    if (index > -1) {
      filterList.value.splice(index, 1)
    }
    // 如果区域位置为空，清除关键词搜索
    const hasRegional = filterList.value.some((item) =>
      regionalListTypeIds.includes(item.filterType),
    )
    if (!hasRegional) {
      useHotelPoiStore().clearPoiInfo()
    }
    // 调用区域位置组件的初始化方法取消回显
    nextTick(() => {
      if (regionalItemRef?.value?.length) {
        regionalItemRef.value[0]?.init()
      }
    })
    handleDateConfirm()
  } else if (tag.type === 'price') {
    // 重置价格筛选
    priceObj.value = {
      lowRate: 0,
      highRate: 1050,
    }
    // 调用星级组件的重置方法
    nextTick(() => {
      if (hotelStarItemRef?.value?.length) {
        hotelStarItemRef.value[0]?.onReset()
      }
    })
    handleDateConfirm()
  } else if (tag.type === 'star') {
    // 移除对应的星级筛选项
    const index = filterList.value.findIndex(
      (item) => item.filterId === tag.filterId && starListTypeIds.includes(item.filterType),
    )
    if (index > -1) {
      filterList.value.splice(index, 1)
    }
    // 调用星级组件的初始化方法取消回显
    nextTick(() => {
      if (hotelStarItemRef?.value?.length) {
        hotelStarItemRef.value[0]?.init()
      }
    })
    handleDateConfirm()
  } else if (tag.type === 'filters') {
    // 移除对应的筛选项
    const index = filterList.value.findIndex(
      (item) => item.filterId === tag.filterId && filtersTypeIds.includes(item.filterType),
    )
    if (index > -1) {
      filterList.value.splice(index, 1)
    }
    // 更新 searchObj 中对应类型的选中项
    if (tag.filterType === '1031') {
      // 住宿类型
      searchObj.value.lodgingSelectIds = searchObj.value.lodgingSelectIds.filter(
        (item) => String(item.id) !== String(tag.filterId),
      )
    } else if (tag.filterType === '1011') {
      // 设施
      searchObj.value.facilitySelectIds = searchObj.value.facilitySelectIds.filter(
        (item) => String(item.id) !== String(tag.filterId),
      )
    } else if (tag.filterType === '1012') {
      // 主题
      searchObj.value.topicSelectIds = searchObj.value.topicSelectIds.filter(
        (item) => String(item.id) !== String(tag.filterId),
      )
    } else if (tag.filterType === '1020') {
      // 点评
      searchObj.value.commentsSelectIds = searchObj.value.commentsSelectIds.filter(
        (item) => String(item.id) !== String(tag.filterId),
      )
    } else if (tag.filterType === '3') {
      // 品牌
      brandSelect.value = brandSelect.value.filter(
        (item) => String(item.id) !== String(tag.filterId),
      )
    }
    // 更新筛选项总数
    selFiltersTypeIdTotal.value = Math.max(0, selFiltersTypeIdTotal.value - 1)
    // 调用筛选组件的初始化方法取消回显
    nextTick(() => {
      if (filtersItemRef?.value?.length) {
        filtersItemRef.value[0]?.init()
      }
    })
    handleDateConfirm()
  }
}

const dropMenuRef = ref()
const regionalItemRef = ref()
const hotelStarItemRef = ref()
const filtersItemRef = ref()
const selDropMenuItem = ref('')
const sort = ref('Default') // 艺龙默认排序
const filterList = ref<FilterList[]>([])
const regionalListTypeIds = ['1888', '4', '5', '6']
const starListTypeIds = ['1008']
const filtersTypeIds = ['1031', '1011', '3', '1012', '1020', '1007']
const selFiltersTypeIdTotal = ref(0) // 艺龙筛选项选中的显示总数
const starFilterList = computed(() => {
  return filterList.value.filter((item) => starListTypeIds.includes(item.filterType))
})

const filterNavList = computed(() => {
  let regionalTitle = ''
  const regionalFilterList = filterList.value.filter((item) =>
    regionalListTypeIds.includes(item.filterType),
  )
  if (regionalFilterList.length) {
    regionalTitle = regionalFilterList
      .filter((item) => item.filterName)
      .map((item) => item.filterName)
      .join(',')
  }

  return [
    {
      title: ELongHotelSortEnumName[sort.value],
      key: 'sort',
      isOpen: false,
      colorIsChange: sort.value !== 'Default' ? true : false,
    },
    {
      title: regionalTitle || '区域位置',
      key: 'regional',
      isOpen: false,
      colorIsChange: regionalTitle ? true : false,
    },
    {
      title: '价格星级',
      key: 'hotelStar',
      isOpen: false,
      colorIsChange:
        !!starFilterList.value?.length ||
        !(priceObj.value?.highRate == 1050 && priceObj.value?.lowRate == 0),
    },
    {
      title: '筛选',
      key: 'filters',
      isOpen: false,
      colorIsChange: !!selFiltersTypeIdTotal.value,
    },
  ] as FilterNavList[]
})
const isFilter = computed(() => {
  // 排除 filterType === '-1' 的项（仅关键字搜索时的标识）
  const realFilters = filterList.value.filter((item) => item.filterType !== '-1')
  return realFilters.length > 0
}) // 是否有筛选条件
const filterInfoList = ref<ELongHotelFilterDTO[]>([]) // 非热门筛选信息列表
const hotFilterInfoList = ref<ELongHotelFilterDTO[]>([]) // 热门筛选信息列表
// 住宿、设施数据
const searchObj = ref<SearchObj>({
  hotRecommendSelectIds: [],
  lodgingSelectIds: [],
  facilitySelectIds: [],
  topicSelectIds: [],
  commentsSelectIds: [],
})
// 品牌数据
const brandSelect = ref<ELongHotelFilterDTO[]>([])
const priceObj = ref({
  lowRate: 0,
  highRate: 1050,
})
const queryList = (pageNum, pageSize) => {
  if (pageNum === 1) {
    showMessage.value = false
    totalCount.value = 0 // 重置总数
  }

  GetHotelList({
    pageNum,
    pageSize,
    arrivalDate: useSearchStore().hotelDateRange?.arrivalDate,
    departureDate: useSearchStore().hotelDateRange?.departureDate,
    queryText: searchHotelName.value,
    cityId: useSearchStore().hotelCityInfo?.cityCode || '0101',
    sort: ELongHotelSortEnum[sort.value],
    filterList: filterList.value,
    lowRate: priceObj.value?.lowRate,
    highRate: priceObj.value?.highRate == 1050 ? 100000 : priceObj.value?.highRate,
    // position: {
    //   latitude: useSearchStore().hotelCityInfo?.latitude,
    //   longitude: useSearchStore().hotelCityInfo?.longitude,
    //   radius: 20000,
    // },
  })
    .then((res) => {
      // 更新总数（假设接口返回 total 字段）
      res.rows = res.rows
      // .slice(0, 0)
      if (pageNum === 1) {
        totalCount.value = res.total || res.rows?.length || 0
        isFirstLoading.value = false // 🔥 首次加载完成，隐藏初始骨架屏
      }

      if (
        dataList.value.length &&
        res.rows[0]?.hotelId == dataList.value[dataList.value.length - 1]?.hotelId &&
        dataList.value.length > 1
      ) {
        res.rows[0].noShow = true
      }
      pagingRef.value.complete(res.rows).then(({ noMore }) => {
        showMore.value = noMore
        showMessage.value = true
        // 根据新逻辑决定是否获取推荐酒店
        if (displayConfig.value.showRecommend) {
          getHotelListData()
        }
      })
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
}

const getHotelListData = () => {
  let filterArr = []
  dataList.value.forEach((item) => {
    filterArr.push(item.hotelId)
  })
  hotListLoading.value = true
  GetHotelRecommend({
    pageNum: 1,
    pageSize: 20,
    cityId: useSearchStore().hotelCityInfo?.cityCode || '0101',
    arrivalDate: dayjs().format('YYYY-MM-DD'),
    departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    filterHotelIdList: filterArr,
    sort: 'StarRankDesc',
  })
    .then((res) => {
      hotDataList.value = res.rows || []
    })
    .finally(() => {
      hotListLoading.value = false
    })
}

const searchList = () => {
  isShow2.value = false
  isShow1.value = false
  setTimeout(() => {
    const findListPageIndex = pages.findIndex(
      (item) => item.route === 'pages-sub/location-select/index',
    )

    if (findListPageIndex === -1) {
      navigateTo('/pages-sub/location-select/index', {
        type: 'hotel',
        activeTab: '2',
      })
    } else {
      const delta = pages.length - findListPageIndex - 1
      uni.navigateBack({
        delta,
      })
    }
  }, 100)
}
const handleDateConfirm = () => {
  pagingRef?.value?.reload()
}
const getFilterList = (hotFilter: boolean = false) => {
  hotelFilterList({
    cityId: useSearchStore().hotelCityInfo?.cityCode || '0101',
    hotFilter,
    filterType: hotFilter ? '1888' : undefined,
  }).then((res) => {
    if (hotFilter) {
      hotFilterInfoList.value = res.rows
    } else {
      filterInfoList.value = res.rows
    }
    if (!hotFilter && filterList.value?.length) {
      setFilterListItemName()

      // 根据 filterList 中的类型，智能判断应该调用哪个组件的 init()
      // 使用双重 nextTick 确保 filterInfoList 和相关计算属性都已更新

      nextTick(() => {
        // 判断是否包含区域位置相关的 filterType (1888, 4, 5, 6)
        const hasRegionalFilter = filterList.value?.some((item) =>
          regionalListTypeIds.includes(item.filterType),
        )

        // 判断是否包含星级相关的 filterType (1008)
        const hasStarFilter = filterList.value?.some((item) =>
          starListTypeIds.includes(item.filterType),
        )

        // 判断是否包含筛选相关的 filterType (1031, 1011, 3, 1012, 1020, 1007)
        const hasFiltersFilter = filterList.value?.some((item) =>
          filtersTypeIds.includes(item.filterType),
        )

        // 只调用对应类型的组件 init()
        if (hasRegionalFilter && regionalItemRef?.value?.length) {
          regionalItemRef.value[0]?.init()
        }
        if (hasStarFilter && hotelStarItemRef?.value?.length) {
          hotelStarItemRef.value[0]?.init()
        }
        if (hasFiltersFilter && filtersItemRef?.value?.length) {
          filtersItemRef.value[0]?.init()
        }
      })
    }
  })
}
const setFilterListItemName = () => {
  const setCategoryId = (item: ELongHotelFilterDTO) => {
    filterList.value.forEach((filterListItem) => {
      if (String(filterListItem.filterId) === String(item.id)) {
        filterListItem.filterName = item.nameCn
      }
    })
  }
  filterInfoList.value.forEach((item) => {
    if (item.hasSubNode) {
      item.subHotelFilterInfos.forEach((subItem) => {
        if (subItem?.hasSubNode) {
          subItem.subHotelFilterInfos.forEach((subSubItem) => {
            setCategoryId(subSubItem)
          })
        } else {
          setCategoryId(subItem)
        }
      })
    }
  })
}
const setFilterInfoList = (val: FilterList[], typeIds: string[] = regionalListTypeIds) => {
  filterList.value = filterList.value.filter((item) => !typeIds.includes(item.filterType))
  filterList.value.push(...val)
}
const onConfirmRegional = (val: FilterList[]) => {
  if (val.length === 0) {
    // 如果区域位置为空，清除关键词搜索
    useHotelPoiStore().clearPoiInfo()
    searchHotelName.value = ''
  }
  setFilterInfoList(val)
  dropMenuRef.value[1].close()
  handleDateConfirm()
}
const onSort = (val: string) => {
  sort.value = val
  dropMenuRef.value[0].close()
  handleDateConfirm()
}
const onConfirmStar = (val: FilterList[], priceArr: number[]) => {
  priceObj.value = {
    lowRate: priceArr[0],
    highRate: priceArr[1],
  }
  setFilterInfoList(val, starListTypeIds)
  dropMenuRef.value[2].close()
  handleDateConfirm()
}
const isShowNum = (val: FilterNavList) => {
  let resNum = 0
  if (val.key == 'hotelStar') {
    // 星级的过滤项列表
    if (!(priceObj.value?.lowRate == 0 && priceObj.value?.highRate == 1050)) {
      resNum = 1
    }
    if (starFilterList.value?.length > 0) {
      resNum = resNum + starFilterList.value.length
    }
  } else if (val.key == 'filters') {
    resNum = selFiltersTypeIdTotal.value
  }
  return resNum
}
const isShow1 = ref(false)
const isShow2 = ref(false)
const afterleave = () => {
  isShow2.value = false
  setTimeout(() => {
    isShow2.value = true
  }, 500)
}
const handleMenuOpen = (val: FilterNavList) => {
  isShow2.value = true

  setTimeout(() => {
    isShow1.value = true
  }, 100)
  selDropMenuItem.value = val?.key
}
const handleMenuClose = (val: FilterNavList) => {
  selDropMenuItem.value = ''
  isShow1.value = false
  isShow2.value = false
  if (val?.key == 'regional') {
    regionalItemRef.value[0].init()
  } else if (val?.key == 'hotelStar') {
    hotelStarItemRef.value[0].init()
  } else if (val?.key == 'filters') {
    filtersItemRef.value[0].init()
  }
}

const onQueryInit = () => {
  searchHotelName.value = useHotelPoiStore().poiInfo.keyword || ''

  if (useHotelPoiStore().poiInfo.filterId && useHotelPoiStore().poiInfo.filterType) {
    const filterId = useHotelPoiStore().poiInfo.filterId
    const filterType = useHotelPoiStore().poiInfo.filterType + ''
    const filterName = useHotelPoiStore().poiInfo.filterName || ''

    filterList.value = [
      {
        filterId,
        filterType,
        filterName,
      },
    ]

    // 根据 filterType 设置对应的 searchObj
    const newSearchObj = {
      hotRecommendSelectIds: [],
      lodgingSelectIds: [],
      facilitySelectIds: [],
      topicSelectIds: [],
      commentsSelectIds: [],
    }

    // 根据 filterType 判断应该设置哪个字段
    if (filtersTypeIds.includes(filterType)) {
      const filterItem = {
        id: filterId,
        typeId: filterType,
      }

      if (filterType === '1031') {
        newSearchObj.lodgingSelectIds = [filterItem]
      } else if (filterType === '1011') {
        newSearchObj.facilitySelectIds = [filterItem]
      } else if (filterType === '1012') {
        newSearchObj.topicSelectIds = [filterItem]
      } else if (filterType === '1020') {
        newSearchObj.commentsSelectIds = [filterItem]
      } else if (filterType === '1040') {
        newSearchObj.hotRecommendSelectIds = [filterItem]
      }
    }

    searchObj.value = newSearchObj

    priceObj.value = {
      lowRate: 0,
      highRate: 1050,
    }
    if (hotelStarItemRef?.value?.length) {
      hotelStarItemRef?.value[0]?.onReset()
    }
    brandSelect.value = []

    // 根据 filterList 中属于筛选类型的项计算总数
    const filtersCount = filterList.value.filter((item) =>
      filtersTypeIds.includes(item.filterType),
    ).length

    selFiltersTypeIdTotal.value = filtersCount

    sort.value = 'Default'

    // 🔥 同步重置各筛选子组件的内部状态，防止外层显示与内部选中状态不一致
    nextTick(() => {
      if (regionalItemRef?.value?.length) {
        regionalItemRef.value[0]?.init()
      }
      if (filtersItemRef?.value?.length) {
        filtersItemRef.value[0]?.init()
      }
    })
  } else {
    filterList.value = useHotelPoiStore().filterList
    searchObj.value = useHotelPoiStore().searchObj
    brandSelect.value = useHotelPoiStore().brandSelect
    selFiltersTypeIdTotal.value = useHotelPoiStore().selFiltersTypeIdTotal
    sort.value = useHotelPoiStore().sort

    // 🔥 从 store 恢复数据后，同步各筛选子组件的内部状态
    nextTick(() => {
      if (regionalItemRef?.value?.length) {
        regionalItemRef.value[0]?.init()
      }
      if (hotelStarItemRef?.value?.length) {
        hotelStarItemRef.value[0]?.init()
      }
      if (filtersItemRef?.value?.length) {
        filtersItemRef.value[0]?.init()
      }
    })
  }

  if (useSearchStore().isClearPriceObj) {
    priceObj.value = {
      lowRate: 0,
      highRate: 1050,
    }
    useSearchStore().isClearPriceObj = false
  }
}
const pages = getCurrentPages()
onShow(() => {
  console.log(pages)
  onQueryInit()

  getFilterList(true)
  getFilterList()

  // isShow2.value = false
  // setTimeout(() => {
  //   isShow1.value = false
  // }, 1000)

  if (useSearchStore().isHotelCityNull) {
    message
      .alert({
        msg: `很抱歉，暂未找到符合要求的酒店信息，已为您自动推荐您最近查看过的目的地，方便您继续预订`,
        confirmButtonProps: { customClass: '!w-[200rpx] !h-[86rpx]' },
      })
      .finally(() => {
        useSearchStore().isHotelCityNull = false
      })
  }

  console.log('useSysStore()?.refreshObj?.lowRate', useSysStore()?.refreshObj)

  // 🔥 优化后的回显逻辑：收藏状态独立于请求状态
  const sysStore = useSysStore()
  const refreshData = sysStore?.refreshObj

  // 基本有效性验证
  if (!refreshData || typeof refreshData !== 'object' || !refreshData.hotelId) {
    console.log('⚠️ refreshData 无效，跳过回显')
    sysStore.resetRefreshObj()
    return
  }

  // 🔥 在主列表中查找匹配的酒店
  let targetHotel = null
  let targetIndex = -1
  let listType = '' // 'main' 或 'hot'

  // 先在主列表中查找
  if (
    refreshData.idx !== undefined &&
    refreshData.idx >= 0 &&
    refreshData.idx < dataList.value.length
  ) {
    const hotel = dataList.value[refreshData.idx]
    if (hotel?.hotelId === refreshData.hotelId) {
      targetHotel = hotel
      targetIndex = refreshData.idx
      listType = 'main'
    }
  }

  // 如果主列表未找到，在热门列表中查找
  if (!targetHotel) {
    const hotIndex = hotDataList.value.findIndex((hotel) => hotel?.hotelId === refreshData.hotelId)
    if (hotIndex !== -1) {
      targetHotel = hotDataList.value[hotIndex]
      targetIndex = hotIndex
      listType = 'hot'
    }
  }

  // 如果两个列表都未找到匹配的酒店
  if (!targetHotel) {
    console.log('⚠️ 未在任何列表中找到匹配的酒店，跳过回显', {
      hotelId: refreshData.hotelId,
    })
    sysStore.resetRefreshObj()
    return
  }

  console.log(
    `📍 在${listType === 'main' ? '主列表' : '热门列表'}中找到酒店:`,
    targetHotel.hotelName,
  )

  // 🔥 收藏状态优先回显（独立于请求状态）
  if (refreshData.favorite !== undefined) {
    console.log('✅ 回显收藏状态:', refreshData.favorite, '酒店:', targetHotel.hotelName)
    if (listType === 'main') {
      dataList.value[targetIndex].favorite = refreshData.favorite
    } else {
      hotDataList.value[targetIndex].favorite = refreshData.favorite
    }
  }

  // 🔥 检查请求状态，仅影响价格和房态的回显
  if (refreshData.requestStatus === 'pending') {
    console.log('⏳ 查价请求进行中，跳过价格和房态回显，保持原状态')
    // 不清理 refreshObj，等待请求完成后再次回显价格和房态
    return
  }

  if (refreshData.requestStatus === 'failed') {
    console.log('❌ 查价请求失败，跳过价格和房态回显')
    sysStore.resetRefreshObj()
    return
  }

  // 🔥 只在请求完成且有明确数据时才回显价格和房态
  if (refreshData.requestStatus === 'completed') {
    // 更新价格（如果有新价格）
    if (refreshData.lowRate !== undefined) {
      console.log('✅ 回显价格:', refreshData.lowRate, '酒店:', targetHotel.hotelName)
      if (listType === 'main') {
        dataList.value[targetIndex].lowRate = refreshData.lowRate
      } else {
        hotDataList.value[targetIndex].lowRate = refreshData.lowRate
      }
    }

    // 更新状态（如果有状态信息）
    if (refreshData.status !== undefined) {
      console.log('✅ 回显状态:', refreshData.status, '酒店:', targetHotel.hotelName)
      if (listType === 'main') {
        dataList.value[targetIndex].status = refreshData.status
      } else {
        hotDataList.value[targetIndex].status = refreshData.status
      }
    }
  }

  // 清理 refreshObj
  setTimeout(() => {
    sysStore.resetRefreshObj()
  }, 500)
})
const isFirstInit = ref(true)
// watch(
//   () => searchHotelName.value,
//   (newval, oldval) => {
//     if (!isFirstInit.value) {
//       priceObj.value = {
//         lowRate: 0,
//         highRate: 1050,
//       }
//       console.log(111111)
//       handleDateConfirm()
//     }
//   },
// )
// watch(
//   () => useSearchStore().hotelCityInfo.cityCode,
//   () => {
//     if (!isFirstInit.value) {
//       if (!useHotelPoiStore().poiInfo.keyword) {
//         onQueryInit()
//         priceObj.value = {
//           lowRate: 0,
//           highRate: 1050,
//         }
//         console.log(222222222)
//         if (hotelStarItemRef?.value?.length) {
//           hotelStarItemRef?.value[0]?.onReset()
//         }
//         handleDateConfirm()
//       }
//     }
//   },
// )
// 使用标志位控制批量更新
let updatePending = false
watch(
  [
    () => useSearchStore().hotelCityInfo.cityCode,
    () => useHotelPoiStore().poiInfo.keyword,
    () => useHotelPoiStore().poiInfo,
  ],
  ([cityCode], [preCityCode]) => {
    if (!isFirstInit.value) {
      if (!updatePending) {
        updatePending = true
        nextTick(() => {
          onQueryInit()
          // 城市不同需要初始化
          if (cityCode !== preCityCode) {
            if (hotelStarItemRef?.value?.length) {
              hotelStarItemRef?.value[0]?.onReset()
            }
          }
          priceObj.value = {
            lowRate: 0,
            highRate: 1050,
          }
          // 批量更新逻辑
          handleDateConfirm()
          updatePending = false
        })
      }
    }
  },
)

onMounted(() => {
  useSysStore().isRefreshRp = true
  isFirstInit.value = false

  handleDateConfirm()
})
onHide(() => {
  useHotelPoiStore().setFilterList(filterList.value)
  useHotelPoiStore().setSearchObj(searchObj.value)
  useHotelPoiStore().setBrandSelect(brandSelect.value)
  useHotelPoiStore().setSelFiltersTypeIdTotal(selFiltersTypeIdTotal.value)
  useHotelPoiStore().setSort(sort.value)
  dropMenuRef.value.forEach((item: { close: () => void }) => {
    item.close()
  })
})
onUnload(() => {
  useHotelPoiStore().restFilterListData()
})
onLoad((res) => {
  if (res && res.shareType === 'wx-share') {
    useSearchStore().hotelCityInfo = JSON.parse(decodeURIComponent(res.data))
  }
})
onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: `我分享了${useSearchStore().hotelCityInfo.cityName}的酒店给你`,
    // imageUrl: 'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png',
    path: `pages-sub/hotel/hotel-list/index?data=${encodeURIComponent(JSON.stringify(useSearchStore().hotelCityInfo))}&shareType=wx-share`,
  }
})

onShareTimeline(() => {
  // 分享到朋友圈
  return {
    title: `我发现在嗨行旅游预订${useSearchStore().hotelCityInfo.cityName}的酒店超省钱`,
    // imageUrl: 'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png',
    // path: 'pages/index/index',
    query: `data=${encodeURIComponent(JSON.stringify(useSearchStore().hotelCityInfo))}&shareType=wx-share`,
  }
})

const changeDestination = () => {
  isShow2.value = false
  isShow1.value = false
  setTimeout(() => {
    const findListPageIndex = pages.findIndex(
      (item) => item.route === 'pages-sub/location-select/index',
    )

    if (findListPageIndex === -1) {
      navigateTo('/pages-sub/location-select/index', { type: 'hotel' })
    } else {
      const delta = pages.length - findListPageIndex - 1
      uni.navigateBack({
        delta,
      })
    }
  }, 100)
}

const reset = () => {
  filterList.value.splice(0, filterList.value.length)
  sort.value = 'Default'
  searchObj.value = {
    hotRecommendSelectIds: [],
    lodgingSelectIds: [],
    facilitySelectIds: [],
    topicSelectIds: [],
    commentsSelectIds: [],
  }
  priceObj.value = {
    lowRate: 0,
    highRate: 1050,
  }
  if (hotelStarItemRef?.value?.length) {
    hotelStarItemRef?.value[0]?.onReset()
  }
  brandSelect.value.splice(0, brandSelect.value.length)
  selFiltersTypeIdTotal.value = 0
  searchHotelName.value = ''
  useHotelPoiStore().clearPoiInfo()
  handleDateConfirm()
}

// 仅清空筛选条件，保留关键字搜索
const clearFiltersOnly = () => {
  filterList.value.splice(0, filterList.value.length)
  sort.value = 'Default'
  searchObj.value = {
    hotRecommendSelectIds: [],
    lodgingSelectIds: [],
    facilitySelectIds: [],
    topicSelectIds: [],
    commentsSelectIds: [],
  }
  priceObj.value = {
    lowRate: 0,
    highRate: 1050,
  }
  if (hotelStarItemRef?.value?.length) {
    hotelStarItemRef?.value[0]?.onReset()
  }
  brandSelect.value.splice(0, brandSelect.value.length)
  selFiltersTypeIdTotal.value = 0
  // 注意：这里不清除 searchHotelName，保留关键字

  // 调用各筛选组件的初始化方法取消回显
  nextTick(() => {
    if (regionalItemRef?.value?.length) {
      regionalItemRef.value[0]?.init()
    }
    if (filtersItemRef?.value?.length) {
      filtersItemRef.value[0]?.init()
    }
  })

  handleDateConfirm()
}

// 清除关键字
const clearKeyword = () => {
  searchHotelName.value = ''
  useHotelPoiStore().clearPoiInfo()
  handleDateConfirm()
}

const handleFilterSave = (
  value: FilterList[],
  total: number,
  searchObjVal: SearchObj,
  brandSelectVal: ELongHotelFilterDTO[],
) => {
  searchObj.value = searchObjVal
  brandSelect.value = brandSelectVal
  selFiltersTypeIdTotal.value = total
  setFilterInfoList(value, filtersTypeIds)
  dropMenuRef.value[3].close()
  handleDateConfirm()
}

const showGoTop = ref(false)
const onScroll = (event: any) => {
  if (event?.detail?.scrollTop > 200) {
    showGoTop.value = true
  } else {
    showGoTop.value = false
  }
}
const clearSearch = (params) => {
  // 如果有关键词，则清除并刷新列表
  if (searchHotelName.value) {
    console.log('清除搜索关键词:', searchHotelName.value)
    searchHotelName.value = ''
    // 清除 POI 信息中的关键词
    useHotelPoiStore().clearPoiInfo()
    // 清空关键字有重置 clearPoiInfo 会触发 watch，不需要这里调用handleDateConfirm
    // handleDateConfirm()
  }
}
const goTop = () => {
  showGoTop.value = false
  pagingRef.value?.scrollToTop()
}
const startX = ref(0)

const handleTouchStart = (event) => {
  startX.value = event.touches[0].clientX
  // console.log('handleTouchStart', event)
}
const handleTouchMove = (event) => {
  event.preventDefault()
  console.log('handleTouchMove', event)
  const moveX = event.touches[0].clientX // 记录当前触摸的 X 坐标
  const diffX = moveX - startX.value // 计算移动的距离

  // 如果向右移动的距离大于 30px，则禁用默认的右滑行为
  console.log('diffX', diffX)
  if (diffX > 30) {
    event.preventDefault() // 阻止默认事件
  }
}
const refresherStatus = ref('default')
const refresherStatusChange = (params) => {
  // console.log('refresherStatusChange', params)
  refresherStatus.value = params
}
</script>

<style lang="scss" scoped>
:deep(.wd-skeleton) {
  --wot-skeleton-row-margin-bottom: 24rpx;
}
.hotel-search-bar {
  padding: 16rpx 32rpx 8rpx;
  background-color: #ffffff;
  &-inner {
    display: grid;
    grid-template-columns: 110rpx 126rpx calc(100% - 236rpx);
    height: 72rpx;
    background-color: #f5f5f5;
    border-radius: 36rpx;
    .search-bar-location {
      box-sizing: border-box;
      display: -webkit-box;
      padding: 8rpx 20rpx 6rpx 36rpx;
      overflow: hidden;
      font-size: 20rpx;
      line-height: 30rpx;
      color: #5bb4e8;
      text-overflow: ellipsis;
      border-right: 2rpx solid #ffffff;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
    }
    .search-bar-time {
      position: relative;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 8rpx 20rpx 6rpx;
      border-right: 2rpx solid #ffffff;
      &-cell {
        display: flex;
        flex-wrap: nowrap;
        align-items: center;
        justify-content: space-between;
        font-size: 20rpx;
        line-height: 30rpx;
        &-prefix {
          color: #666666;
        }
        &-date {
          color: #5bb4e8;
        }
      }
      &-icon {
        position: absolute;
        right: 8rpx;
        bottom: 4rpx;
        width: 10rpx;
        height: 10rpx;
      }
    }
    .search-bar-input {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-left: 20rpx;
    }
  }
}
.r-b-icon {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/arrow-right-bottom.png') 0 0 no-repeat;
  background-size: contain;
}
:deep(.custom-drop-menu) {
  z-index: 30;
  --wot-drop-menu-height: 86rpx;
  width: 100%;
  .wd-drop-menu__list {
    background-color: transparent !important;
    opacity: 0;
    .wd-drop-menu__item {
      flex: auto;
    }
    .wd-drop-menu__item:nth-child(1) {
      width: 30%;
      text-align: left;
    }
    .wd-drop-menu__item:nth-child(2) {
      width: 27%;
    }
    .wd-drop-menu__item:nth-child(3) {
      width: 25%;
    }
    .wd-drop-menu__item:nth-child(4) {
      width: 18%;
      text-align: right;
    }
    .wd-drop-menu__item-title {
      padding-left: 0;
    }
  }
  .wd-popup {
    max-height: 100% !important;
  }
}
.show-sort {
  max-width: 30%;
  padding-right: 10rpx;
}
.show-regional {
  max-width: 27%;
  padding-right: 10rpx;
}
.show-hotelStar {
  max-width: 25%;
  padding-right: 10rpx;
}
.show-filters {
  max-width: 18%;
}
</style>
