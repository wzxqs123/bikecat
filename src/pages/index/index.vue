<!--
 * @Author: Czy
 * @Date: 2024-09-27 17:30:28
 * @FilePath: /bikecat/src/pages/index/index.vue
 *  
-->
<!-- 使用 type="home" 属性设置首页，其他页面不需要设置，默认为page；推荐使用json5，更强大，且允许注释 -->
<route lang="json5" type="home">
{
  layout: 'tabbar',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '首页',
  },
}
</route>
<template>
  <z-paging safe-area-inset-bottom :hide-empty-view="true" bg-color="#F4F6FC">
    <!-- 酒店相关 -->
    <view class="relative z-[1] w-full h-[780rpx]">
      <wd-swiper
        :list="customSwiperList"
        autoplay
        :interval="10000"
        v-model:current="currentIndex"
        height="780rpx"
      >
        <template #indicator="{ current }">
          <view
            class="absolute left-0 right-0 bottom-[488rpx] flex justify-center items-center gap-[8rpx]"
          >
            <view
              v-for="(item, index) in customSwiperList"
              :key="'banner' + index"
              :class="current === index ? '!bg-[#fff]' : ''"
              class="w-[24rpx] h-[4rpx] rounded-full bg-[rgba(255,255,255,0.5)]"
            ></view>
          </view>
        </template>
      </wd-swiper>
    </view>
    <view
      class="px-[40rpx] pb-[30rpx] mx-[24rpx] mt-[-472rpx] bg-[linear-gradient(180deg,rgba(255,255,255,0.8)_0%,_#FFFFFF_10.58%)] rounded-[24rpx] relative z-[2]"
    >
      <view
        class="flex justify-between items-center box-border h-[120rpx] border-b border-b-solid border-[#F3F4F8]"
      >
        <text class="w-[80%] truncate leading-[45rpx] text-[36rpx] hm-bold-2" @click="goAddress">
          {{ useSearchStore().hotelCityInfo.longAddress || '请点击右侧获取位置' }}
        </text>
        <view
          class="shrink-0 flex flex-col items-center"
          @click="useSysStore().fetchUserLocation()"
        >
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/dingwei2.png"
            class="w-[32rpx] h-[32rpx]"
            mode="scaleToFill"
          />
          <text class="text-[20rpx] leading-[30rpx] mt-1">当前位置</text>
        </view>
      </view>

      <view class="pt-[13rpx] pb-[17rpx]">
        <HotelCalendarCell type="cell"></HotelCalendarCell>
      </view>

      <view
        class="flex items-center gap-[8rpx] h-[90rpx] px-[12rpx] bg-[#F4F6FC] rounded-[6rpx]"
        @click="goSearch"
      >
        <wd-img
          width="40rpx"
          height="40rpx"
          src="https://hx-mp-res.hitrips.cn/bikecat/search-icon.png"
          mode="aspectFit"
          custom-class="shrink-0"
        />
        <view class="text-[#888] text-[30rpx] hm-medium">
          {{ `酒店/关键词/品牌` }}
        </view>
      </view>

      <view class="relative mt-[20rpx]">
        <scroll-view
          v-if="hotFilterInfoList?.[0]?.subHotelFilterInfos?.length > 0"
          scroll-x
          class="w-full scroll-inner"
        >
          <view class="flex items-center gap-[12rpx]" style="width: max-content">
            <view
              v-for="filterItem in hotFilterInfoList?.[0]?.subHotelFilterInfos?.slice(0, 10)"
              :key="filterItem.id"
              class="h-[54rpx] px-[12rpx] leading-[54rpx] text-[24rpx] text-[#555] bg-[#F4F6FC] rounded-[6rpx]"
              @click="searchHotel(filterItem)"
            >
              {{ filterItem.nameCn }}
            </view>
          </view>
        </scroll-view>
        <view class="absolute right-0 top-0 bottom-0 w-[10rpx] filter-right-shadow"></view>
      </view>

      <view
        class="relative h-[98rpx] leading-[98rpx] rounded-full flex items-center justify-center mt-[40rpx] text-[#fff] text-[36rpx] hm-medium font-500 custom-btn"
        @click="searchHotel()"
      >
        <view class="relative z-[1]">查询酒店</view>
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/query-hotel-button.png"
          mode="aspectFit"
          class="absolute z-[0] right-0 top-0 bottom-0 w-full h-full"
        />
      </view>
    </view>
    <view class="text-[#2F2F2F] mt-[40rpx] mb-[33rpx] text-center">
      <wd-img
        width="273rpx"
        height="59rpx"
        src="https://hx-mp-res.hitrips.cn/museum-wechat/hot-hotel.png"
        mode="aspectFit"
      />
    </view>

    <view class="flex justify-between items-stretch flex-wrap mx-[24rpx] pb-[100rpx]">
      <view class="w-full box-border skeleton-box" v-if="hotHotelSkeletonFlag">
        <wd-skeleton theme="image" :row-col="grid" animation="gradient"></wd-skeleton>
      </view>

      <template v-else-if="hotelDataList.length > 0">
        <view class="flex-1 grid grid-cols-2 gap-x-[14rpx]">
          <view>
            <HotHotelItem
              v-for="(hotelItem, hotelIdx) in hotelDataLeft"
              :key="hotelIdx"
              :hotelItem="hotelItem"
            ></HotHotelItem>
          </view>
          <view>
            <HotHotelItem
              v-for="(hotelItem, hotelIdx) in hotelDataRight"
              :key="hotelIdx"
              :hotelItem="hotelItem"
            ></HotHotelItem>
          </view>
        </view>
        <view class="text-[#a4a4a4] w-screen flex justify-center items-center mb-[10rpx]">
          <view class="h-[2rpx] w-[100rpx] mx-[10rpx] bg-[#eee]"></view>
          <view class="text-[30rpx] mx-[6rpx]">没有更多了</view>
          <view class="h-[2rpx] w-[100rpx] mx-[10rpx] bg-[#eee]"></view>
        </view>
      </template>

      <view class="text-center mx-auto" v-else>
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/default-empty.png"
          mode="scaleToFill"
          class="w-[304rpx] h-[293rpx]"
        />
        <view class="text-[32rpx] text-[#999A9F] text-center mt-[30rpx]">暂无更多数据</view>
      </view>
    </view>
  </z-paging>
  <position-modal />
  <authorization-popup @refreshLocation="refreshLocation" />
</template>

<script lang="ts" setup>
import { tabbarStore } from '@/components/fg-tabbar/tabbar'
import { useSearchStore, useSysStore, useHotelPoiStore } from '@/store'
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import isToday from 'dayjs/plugin/isToday'
import { GetHotelRecommend, hotelFilterList } from '@/service/hotel/hotel'
import { ELongHotelDTO, ELongHotelFilterDTO } from '@/service/hotel/hotel.d'
import HotHotelItem from './components/hot-hotel-item.vue'
import HotelCalendarCell from '@/components/hotel-calendar-cell/hotel-calendar-cell.vue'
import { getSubMessage } from '@/utils'
import { useMessage, useToast } from 'wot-design-uni'
dayjs.extend(isToday)

const hotelDataList = ref<ELongHotelDTO>([])
const hotelDataLeft = ref<ELongHotelDTO>([])
const hotelDataRight = ref<ELongHotelDTO>([])
const message = useMessage()
const currentIndex = ref<number>(0) // 当前索引
const customSwiperList = ref([
  'https://hx-mp-res.hitrips.cn/bikecat/index-banner-0.png',
  'https://hx-mp-res.hitrips.cn/bikecat/index-banner-1.png',
  'https://hx-mp-res.hitrips.cn/bikecat/index-banner-2.png',
])
const hotFilterInfoList = ref<ELongHotelFilterDTO[]>([]) // 热门筛选信息列表
const toast = useToast()

const goSearch = (type?: string) => {
  navigateTo('/pages-sub/location-select/index', {
    type: 'hotel',
    activeTab: '2',
    pageUrl: '/pages-sub/hotel/hotel-list/index',
  })
}
const grid = [
  [
    { width: '330rpx', height: '400rpx' },
    { width: '330rpx', height: '400rpx' },
  ],
  [
    { width: '330rpx', height: '400rpx' },
    { width: '330rpx', height: '400rpx' },
  ],
]

const hotHotelSkeletonFlag = ref(true)

onShow((e) => {
  tabbarStore.curIdx !== 0 && tabbarStore.setCurIdx(0)
  uni.removeStorageSync('keyword')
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
  useSearchStore().trimKeyword = ''
  getSubMessage()
})

const getFilterList = () => {
  hotelFilterList({
    cityId: useSearchStore().hotelCityInfo?.cityCode || '0101',
    hotFilter: true,
    filterType: '1888',
  }).then((res) => {
    hotFilterInfoList.value = res.rows
  })
}
const getHotelListData = () => {
  const searchStore = useSearchStore()

  GetHotelRecommend({
    pageNum: 1,
    pageSize: 20,
    cityId: useSearchStore().hotelCityInfo?.cityCode || '0101',
    arrivalDate: searchStore.hotelDateRange.arrivalDate || dayjs().format('YYYY-MM-DD'),
    departureDate:
      searchStore.hotelDateRange.departureDate || dayjs().add(1, 'day').format('YYYY-MM-DD'),
    sort: 'StarRankDesc',
  })
    .then((res) => {
      if (res.rows.length === 0) {
        return message
          .alert({
            title: '提示',
            msg: '很抱歉，您当前定位城市暂无酒店，已为您切换为上一次选择的目的地',
            confirmButtonProps: { customClass: '!w-[200rpx] !h-[86rpx]' },
          })
          .then(() => {
            // console.log('点击了确定按钮')
          })
          .finally(() => {
            // 切换到上一次选择的目的地，如果没有上一次选择的目的地就改为默认的北京市
            const previousCity = useSearchStore().hotelHistoryCity[0]
            if (previousCity && previousCity.cityCode) {
              useSearchStore().hotelCityInfo = previousCity
            } else {
              useSearchStore().resetHotelCityInfo()
            }
          })
      }

      hotelDataList.value = res.rows || []

      const leftData = []
      const rightData = []
      hotelDataList.value?.forEach((item, index) => {
        if (index % 2 === 0) {
          leftData.push(item)
        } else {
          rightData.push(item)
        }
      })
      hotelDataLeft.value = leftData
      hotelDataRight.value = rightData
    })
    .finally(() => (hotHotelSkeletonFlag.value = false))
}

onMounted(() => {
  useSysStore().fetchUserLocation()
  useSysStore().isShowTabbar = true
})

onShareAppMessage((res) => {
  // 此处的distSource为分享者的部分信息，需要传递给其他人
  return {
    title: '快来嗨行旅游，旅途全程无忧',
    // imageUrl: 'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
  }
})

onShareTimeline(() => {
  // 分享到朋友圈
  return {
    title: '快来嗨行旅游，旅途全程无忧',
    // imageUrl: 'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png',
    path: 'pages/index/index',
    query: 'type=wx-moments',
  }
})

onLoad((res) => {
  // 朋友圈分享进入
  // if (res.type === 'wx-moments') {
  //   hotHotelSkeletonFlag.value = true
  //   getFilterList()
  //   getHotelListData()
  // }
  // 首次加载都需要调用
  hotHotelSkeletonFlag.value = true
  getFilterList()
  getHotelListData()
})
onHide(() => {
  // 隐藏请求授权当前位置
  useSysStore().authorizationPopup = false
})
onUnload(() => {
  // 隐藏请求授权当前位置
  useSysStore().authorizationPopup = false
})

watch(
  () => useSearchStore().hotelCityInfo.cityCode,
  () => {
    hotHotelSkeletonFlag.value = true
    getFilterList()
    getHotelListData()
  },
)

const goAddress = () => {
  navigateTo('/pages-sub/location-select/index', { type: 'hotel' })
}

const searchHotel = (filterItem?: ELongHotelFilterDTO) => {
  // 检查离店日期是否在今天之前
  const today = dayjs().startOf('day')
  const departureDate = dayjs(useSearchStore().hotelDateRange.departureDate).startOf('day')

  if (departureDate.isBefore(today)) {
    toast.error('离店日期不能在今天之前，已自动更新')

    // 如果离店日期在今天之前，更新日期
    useSearchStore().hotelDateRange.arrivalDate = dayjs().format('YYYY-MM-DD')
    useSearchStore().hotelDateRange.departureDate = dayjs().add(1, 'day').format('YYYY-MM-DD')

    setTimeout(() => {
      useHotelPoiStore().clearPoiInfo()

      if (filterItem) {
        const poiInfoItem = {
          filterId: filterItem.id,
          filterName: filterItem.nameCn,
          filterType: filterItem.typeId,
        }
        useHotelPoiStore().restFilterListData()
        useHotelPoiStore().updatePoiInfo({})

        // 保存poi信息
        useHotelPoiStore().updatePoiInfo(poiInfoItem)
      }

      navigateTo('/pages-sub/hotel/hotel-list/index')
    }, 1000)

    return
  }

  useHotelPoiStore().clearPoiInfo()
  if (filterItem) {
    const poiInfoItem = {
      filterId: filterItem.id,
      filterName: filterItem.nameCn,
      filterType: filterItem.typeId,
    }
    useHotelPoiStore().restFilterListData()
    useHotelPoiStore().updatePoiInfo({})

    // 保存poi信息
    useHotelPoiStore().updatePoiInfo(poiInfoItem)
  }
  navigateTo('/pages-sub/hotel/hotel-list/index')
}

const refreshLocation = () => {
  useSysStore()
    .fetchUserLocation(true)
    .then(() => {})
    .catch(() => {})
}
</script>

<style lang="scss" scoped>
.custom-btn {
  background: linear-gradient(90deg, #36d3ff 0%, #00d7e5 100%);
  box-shadow: 0rpx 4rpx 20rpx 0rpx rgba(25, 212, 224, 0.59);
}
.skeleton-box {
  --wot-skeleton-border-radius-text: 20rpx;
}
/* 隐藏滚动条 - 兼容安卓 */
.scroll-inner ::-webkit-scrollbar {
  display: none;
  width: 0 !important;
  height: 0 !important;
  background: transparent;
}
.filter-right-shadow {
  background: url('https://hx-mp-res.hitrips.cn/bikecat/index-filter-right-shadow.png') 0 0
    no-repeat;
  background-size: 100% 100%;
}
</style>
