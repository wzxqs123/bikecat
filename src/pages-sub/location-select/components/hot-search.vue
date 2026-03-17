<template>
  <view class="px-[32rpx] bg-[#fff] pb-[100rpx] box-border">
    <!-- 热门区域 -->
    <view v-if="hotAreaList.length > 0" class="mb-[48rpx]">
      <view class="mb-[24rpx] text-[30rpx] font-500 leading-[42rpx] text-[#2f2f2f]">热门区域</view>
      <view class="grid grid-cols-3 gap-x-[16rpx] gap-y-[24rpx]">
        <view
          v-for="item in hotAreaList"
          :key="item.id"
          class="px-[12rpx] py-[20rpx] text-[28rpx] leading-[40rpx] text-[#2f2f2f] text-center bg-[#f3f4f8] rounded-[8rpx] truncate"
          @click="handleSelect(item)"
        >
          {{ item.nameCn }}
        </view>
      </view>
    </view>

    <!-- 品牌 -->
    <view v-if="brandList.length > 0" class="mb-[48rpx]">
      <view class="mb-[24rpx] text-[30rpx] font-500 leading-[42rpx] text-[#2f2f2f]">品牌</view>
      <view class="grid grid-cols-3 gap-x-[16rpx] gap-y-[24rpx]">
        <view
          v-for="item in brandList"
          :key="item.id"
          class="px-[12rpx] py-[20rpx] text-[28rpx] leading-[40rpx] text-[#2f2f2f] text-center bg-[#f3f4f8] rounded-[8rpx] truncate"
          @click="handleSelect(item)"
        >
          {{ item.nameCn }}
        </view>
      </view>
    </view>

    <!-- 住宿类型 -->
    <view v-if="lodgingList.length > 0" class="mb-[48rpx]">
      <view class="mb-[24rpx] text-[30rpx] font-500 leading-[42rpx] text-[#2f2f2f]">住宿类型</view>
      <view class="grid grid-cols-3 gap-x-[16rpx] gap-y-[24rpx]">
        <view
          v-for="item in lodgingList"
          :key="item.id"
          class="px-[12rpx] py-[20rpx] text-[28rpx] leading-[40rpx] text-[#2f2f2f] text-center bg-[#f3f4f8] rounded-[8rpx] truncate"
          @click="handleSelect(item)"
        >
          {{ item.nameCn }}
        </view>
      </view>
    </view>

    <!-- 主题特色 -->
    <view v-if="topicList.length > 0" class="mb-[48rpx]">
      <view class="mb-[24rpx] text-[30rpx] font-500 leading-[42rpx] text-[#2f2f2f]">主题特色</view>
      <view class="grid grid-cols-3 gap-x-[16rpx] gap-y-[24rpx]">
        <view
          v-for="item in topicList"
          :key="item.id"
          class="px-[12rpx] py-[20rpx] text-[28rpx] leading-[40rpx] text-[#2f2f2f] text-center bg-[#f3f4f8] rounded-[8rpx] truncate"
          @click="handleSelect(item)"
        >
          {{ item.nameCn }}
        </view>
      </view>
    </view>
  </view>
</template>

<script lang="ts" setup>
import { ref, onMounted, watch } from 'vue'
import { hotelFilterList } from '@/service/hotel/hotel'
import { useSearchStore, useHotelPoiStore } from '@/store'
import { ELongHotelFilterDTO } from '@/service/hotel/hotel.d'
import { navigateTo } from '@/utils/navigateTo'

const hotAreaList = ref<ELongHotelFilterDTO[]>([])
const brandList = ref<ELongHotelFilterDTO[]>([])
const lodgingList = ref<ELongHotelFilterDTO[]>([])
const topicList = ref<ELongHotelFilterDTO[]>([])

// 获取热门筛选数据
const getHotFilterData = async () => {
  try {
    const cityId = useSearchStore().hotelCityInfo?.cityCode || '0101'

    // 第一次请求：获取热门区域（商圈）
    const res1 = await hotelFilterList({
      cityId,
      hotFilter: true,
      filterType: '1888', // 热门筛选
    })

    if (res1.rows && res1.rows.length > 0) {
      // 提取热门区域（商圈）
      const hotAreaData = res1.rows[0]?.subHotelFilterInfos || []
      hotAreaList.value = hotAreaData.slice(0, 6) // 取前6个
    }

    // 第二次请求：获取品牌、住宿类型、主题特色
    const res2 = await hotelFilterList({
      cityId,
      hotFilter: false,
    })

    if (res2.rows && res2.rows.length > 0) {
      res2.rows.forEach((item) => {
        // 品牌 id: 20
        if (item.id === '20') {
          // 获取所有品牌的子项
          const allBrands: ELongHotelFilterDTO[] = []
          item.subHotelFilterInfos?.forEach((subItem) => {
            if (subItem.subHotelFilterInfos && subItem.subHotelFilterInfos.length > 0) {
              allBrands.push(...subItem.subHotelFilterInfos)
            }
          })
          brandList.value = allBrands.slice(0, 6)
        }
        // 住宿类型 id: 46
        if (item.id === '46') {
          lodgingList.value = item.subHotelFilterInfos?.slice(0, 6) || []
        }
        // 主题特色 id: 34
        if (item.id === '181') {
          // 获取所有主题特色的子项
          const allTopics: ELongHotelFilterDTO[] = []
          item.subHotelFilterInfos?.forEach((subItem) => {
            if (subItem.subHotelFilterInfos && subItem.subHotelFilterInfos.length > 0) {
              // 过滤掉 id 为 974 的项
              const filteredTopics = subItem.subHotelFilterInfos.filter(
                (topic) => topic.id !== '974',
              )
              allTopics.push(...filteredTopics)
            }
          })
          topicList.value = allTopics.slice(0, 6)
        }
      })
    }
  } catch (error) {
    console.error('获取热搜数据失败:', error)
  }
}

// 处理选择
const handleSelect = (item: ELongHotelFilterDTO) => {
  // 清空之前的筛选信息
  useHotelPoiStore().clearPoiInfo()
  useHotelPoiStore().restFilterListData()

  // 设置新的筛选信息
  const poiInfoItem = {
    filterId: item.id,
    filterName: item.nameCn,
    filterType: item.typeId,
  }
  useHotelPoiStore().updatePoiInfo(poiInfoItem)

  // 跳转到酒店列表页
  navigateTo('/pages-sub/hotel/hotel-list/index')
}

// 监听城市变化，重新加载数据
watch(
  () => useSearchStore().hotelCityInfo?.cityCode,
  () => {
    getHotFilterData()
  },
)

onMounted(() => {
  getHotFilterData()
})
</script>

<style lang="scss" scoped>
// 样式已使用原子化 CSS
</style>
