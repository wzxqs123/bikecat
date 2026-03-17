<template>
  <view class="flex items-center justify-between">
    <scroll-view scroll-x class="scroll-inner">
      <view
        class="flex items-center gap-[40rpx]"
        style="width: max-content"
        @click.prevent.stop="goToDetailFacilities('facility-services')"
      >
        <view class="flex flex-col items-center">
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/hotel-rating.png"
            mode="scaleToFill"
            class="w-[72rpx] h-[72rpx] mb-[10rpx]"
          />
          <view
            v-if="props.roomDetail?.serviceRank?.summaryScore"
            class="leading-[24rpx] text-[22rpx] flex items-center whitespace-nowrap"
          >
            评分
            <text class="text-[#00D7E5] hm-medium-500">
              {{ props.roomDetail?.serviceRank?.summaryScore }}分
            </text>
          </view>
          <view v-else class="leading-[24rpx] text-[22rpx] flex items-center whitespace-nowrap">
            暂无评分
          </view>
        </view>

        <view v-if="props.roomDetail?.establishmentDate" class="flex flex-col items-center">
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/hotel-opening.png"
            mode="scaleToFill"
            class="w-[72rpx] h-[72rpx] mb-[10rpx]"
          />
          <view class="leading-[24rpx] text-[22rpx] flex items-center whitespace-nowrap">
            {{ props.roomDetail?.establishmentDate?.slice(0, 4) }}开业
          </view>
        </view>

        <view
          class="flex flex-col items-center"
          v-for="item in matchedFacilities?.slice(0, 6)"
          :key="item.facilityId"
        >
          <image
            :src="`https://hx-mp-res.hitrips.cn/bikecat/facility-id-${item.facilityId}.png`"
            mode="scaleToFill"
            class="w-[72rpx] h-[72rpx] mb-[10rpx]"
          />
          <view class="leading-[24rpx] text-[22rpx] flex items-center whitespace-nowrap">
            {{ item.facilityName }}
          </view>
        </view>
      </view>
    </scroll-view>

    <image
      src="https://hx-mp-res.hitrips.cn/bikecat/shadow-bg.png"
      mode="scaleToFill"
      class="w-[10rpx] h-[106rpx]"
    />
    <view
      class="text-[24rpx] ml-[10rpx] items-center flex"
      @click.prevent.stop="goToDetailFacilities('hotel-lights')"
    >
      <view class="w-[60rpx]">
        设施
        <br />
        政策
      </view>

      <wd-icon name="arrow-right" size="28rpx" custom-class="text-[#2C2C2C] "></wd-icon>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ELongHotelDetailDTO, Facility } from '@/service/hotel/hotel.d'
import { useSysStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'

const props = defineProps<{
  roomDetail: ELongHotelDetailDTO
  hotelId: string
}>()
const facilityShowAllList = ref<Facility[]>([
  {
    facilityId: 768,
    facilityName: '接机服务',
  },
  {
    facilityId: 1447,
    facilityName: '送机服务',
  },
  {
    facilityId: 2637,
    facilityName: '公共停车场',
  },
  {
    facilityId: 1449,
    facilityName: '机器人服务',
  },
  {
    facilityId: 201,
    facilityName: '电梯',
  },
  {
    facilityId: 1311,
    facilityName: '餐厅',
  },
  {
    facilityId: 1448,
    facilityName: '洗衣房',
  },
  {
    facilityId: 1048,
    facilityName: '吸烟区',
  },
  {
    facilityId: 2624,
    facilityName: '游泳池',
  },
  {
    facilityId: 24,
    facilityName: '24小时前台',
  },
  {
    facilityId: 240,
    facilityName: '叫车服务',
  },
  {
    facilityId: 17,
    facilityName: '行李寄存',
  },
  {
    facilityId: 2521,
    facilityName: '自助入住',
  },
  {
    facilityId: 1436,
    facilityName: '门禁系统',
  },
  {
    facilityId: 522,
    facilityName: '免费WIFI',
  },
])
const facilityAllList = computed(() => {
  let list = []
  list = props.roomDetail.facilityV2?.flatMap((item) => {
    return item?.facilityInfoList?.map((subItem) => {
      return subItem
    })
  })
  return list
})
const showIds = new Set(facilityShowAllList.value.map((item) => item.facilityId))
const matchedFacilities = computed(() => {
  let has_pickAirport = false
  let has_seeOffAirport = false
  let list = facilityAllList.value?.filter((item) => {
    if (item.facilityId === 768) {
      has_pickAirport = true
    }
    if (item.facilityId === 1447) {
      has_seeOffAirport = true
    }
    return showIds.has(item.facilityId)
  })
  if (has_pickAirport && has_seeOffAirport) {
    list = list.filter((item) => item.facilityId !== 768)
  }
  // 按 facilityId 去重
  const seen = new Set<number>()
  list = list?.filter((item) => {
    if (seen.has(item.facilityId)) return false
    seen.add(item.facilityId)
    return true
  })
  return list
})
const goToDetailFacilities = (tabId: string) => {
  useSysStore().isRefreshRp = false
  navigateTo('/pages-sub/hotel/hotel-detail-facilities/index', {
    hotelId: props.hotelId,
    tabId,
  })
}
</script>

<style scoped>
.scroll-inner {
  width: 100%;
}
/* 隐藏滚动条 - 兼容安卓 */
.scroll-inner ::-webkit-scrollbar {
  display: none;
  width: 0 !important;
  height: 0 !important;
  background: transparent;
}
</style>
