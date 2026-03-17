<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    safe-area-inset-bottom
    @close="handleClose"
    custom-class="rounded-t-[20rpx] !z-30"
    custom-style="height: 80vh"
    :z-index="30"
  >
    <view
      class="hm-bold-2 text-[#222222] text-[30rpx] py-[30rpx] flex items-start justify-between absolute top-0 right-0 left-0 !z-22 bg-white px-[24rpx] border-b border-b-solid border-b-[#EAEAEA]"
      v-if="scrollTop >= 245"
    >
      <text>{{ props.roomItem?.name || '-' }}</text>
      <wd-icon name="close" size="20px" color="#222222" @click="handleClose"></wd-icon>
    </view>
    <view
      class="flex justify-end sticky top-[24rpx] right-[0rpx] z-[1] h-[0] pr-[24rpx]"
      @click="handleClose"
      v-else
    >
      <image
        src="https://hx-mp-res.hitrips.cn/bikecat/hotel-rp-close.png"
        mode="scaleToFill"
        class="!w-[44rpx] !h-[44rpx]"
      />
    </view>
    <scroll-view
      scroll-y
      class="box-border h-[calc(80vh-128rpx)] pb-[20rpx]"
      @touchmove.stop
      @scroll="handleScroll"
    >
      <view>
        <wd-swiper
          v-if="props.swiperList.length > 0"
          :list="props.swiperList"
          autoplay
          v-model:current="current"
          indicatorPosition="right"
          height="400rpx"
          customClass="swiper-outer"
          @click="lookImgList"
        >
          <template #indicator="{ current, total }">
            <view class="custom-indicator" style="position: absolute; right: 24rpx; bottom: 20rpx">
              {{ current + 1 }}/{{ total }}
            </view>
          </template>
        </wd-swiper>
      </view>

      <view class="bg-[#F3F4F8]">
        <view class="bg-white mb-[16rpx] px-[24rpx]">
          <view class="hm-bold-2 text-[#222222] text-[36rpx] leading-[42rpx] py-[30rpx]">
            {{ props.roomItem?.name || '-' }}
          </view>

          <view
            class="flex flex-wrap items-center pb-[30rpx] mb-[30rpx] border-b border-b-solid border-b-[#EAEAEA]"
          >
            <!-- 窗户 -->
            <view
              v-if="props.roomItem?.windowTypeId"
              class="flex flex-col items-center gap-[14rpx] w-[20%]"
            >
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/window-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] ellipsis">
                {{ windowTypeIdName(props.roomItem?.windowTypeId) }}
              </text>
            </view>
            <!-- 平米 -->
            <view v-if="props.roomItem?.area" class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-area-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                {{ props.roomItem?.area || '-' }}㎡
              </text>
            </view>
            <!-- 楼层 -->
            <view v-if="props.roomItem?.floor" class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-floor-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                {{ props.roomItem?.floor || '-' }}
              </text>
            </view>
            <!-- 无线 -->
            <view v-if="props.roomItem?.broadnet" class="flex flex-col items-center w-[20%]">
              <image
                :src="
                  props.roomItem?.broadnet != '0'
                    ? 'https://hx-mp-res.hitrips.cn/bikecat/rp-wifi-icon.png'
                    : 'https://hx-mp-res.hitrips.cn/museum-wechat/facilitie-nowifi.png'
                "
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <view
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                <text>{{ broadnetName(props.roomItem?.broadnet) }}</text>
                <text
                  v-if="props.roomItem?.broadnet === '1' || props.roomItem?.broadnet === '3'"
                  class="text-[#FF5D15]"
                >
                  免费
                </text>
              </view>
            </view>
            <!-- 吸烟 -->
            <view class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-smoke-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] mt-[14rpx] ellipsis"
                :class="isSmoke ? 'text-[#222222]' : 'text-[#ACACAC] line-through'"
              >
                {{ isSmoke ? '可吸烟' : '不可吸烟' }}
              </text>
            </view>
          </view>

          <view
            class="pb-[30rpx] border-b border-b-solid border-b-[#EAEAEA] flex flex-col gap-[22rpx]"
          >
            <!-- 床型、是否可加床 -->
            <view class="flex items-center gap-[16rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-bed-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <view class="flex items-center">
                <text class="text-[26rpx] leading-[36rpx] color-[#222222] hm-medium-500">
                  {{ props.roomItem?.bedType || '-' }}
                </text>
                <view class="bg-[#AAAAAA] h-[26rpx] w-[1px] mx-[10rpx]"></view>
                <text class="color-[#767675] text-[26rpx] leading-[36rpx]">
                  {{ props.roomItem?.addBed || '该房型不可加床' }}
                </text>
              </view>
            </view>
            <!-- 可几人入住 -->
            <view v-if="!!props.roomItem?.capacity" class="flex items-center gap-[16rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-guests.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text class="text-[26rpx] leading-[36rpx] color-[#222222] hm-medium-500">
                最多可入住{{ props.roomItem?.capacity || '-' }}人
              </text>
            </view>
          </view>
          <!-- 展开收起的设施 -->
          <view v-if="moreFacilities" class="mt-[30rpx] flex flex-col gap-[30rpx] text-[#222222]">
            <view v-for="facileItem in props.roomItem?.facilityV2" :key="facileItem.facilityTypeId">
              <view class="flex items-center gap-[16rpx] pb-[24rpx]">
                <image
                  :src="`https://hx-mp-res.hitrips.cn/bikecat/facilitieId-${facileItem?.facilityTypeId}.png`"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] leading-[36rpx] hm-medium-500">
                  {{ facileItem.facilityTypeName }}
                </view>
              </view>
              <view class="pl-[56rpx] grid grid-cols-2 text-[26rpx] gap-[20rpx]">
                <view
                  v-for="facileInfoItem in facileItem.facilityInfoList"
                  :key="facileInfoItem.facilityId"
                  class="flex items-center gap-[4rpx]"
                >
                  <text class="text-[26rpx]">{{ facileInfoItem.facilityName }}</text>
                  <view
                    v-if="facileInfoItem.feeInfo?.feeChargeType"
                    class="leading-[30rpx] text-[20rpx] px-[8rpx] rounded-[8rpx] shrink-0"
                    :class="
                      facileInfoItem.feeInfo.feeChargeType === 'None'
                        ? 'bg-[rgba(255,93,21,0.12)] text-[#FF5D15]'
                        : facileInfoItem.feeInfo.feeChargeType === 'Free'
                          ? 'bg-[rgba(0,103,144,0.12)] text-[#006790]'
                          : 'bg-[#F2F4F8] text-[#555555]'
                    "
                  >
                    {{ getFeeInfoName(facileInfoItem.feeInfo.feeChargeType) }}
                  </view>
                </view>
              </view>
            </view>
          </view>

          <!-- 展开收起 -->
          <view
            v-if="props.roomItem?.facilityV2?.length > 0"
            class="text-[26rpx] h-[70rpx] flex items-center justify-center gap-[12rpx] text-[#222222]"
            @click="handleFacilities"
          >
            {{ moreFacilities ? '收起' : '查看' }}全部设施
            <wd-icon
              name="arrow-down"
              size="16px"
              color="#222222"
              :custom-class="moreFacilities ? 'rotate-180' : ''"
            ></wd-icon>
          </view>
        </view>
      </view>
    </scroll-view>

    <view
      class="fixed bottom-0 left-0 bg-white w-full"
      style="box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1)"
    >
      <view class="px-[30rpx] py-[20rpx]">
        <wd-button
          size="small"
          block
          custom-class="!h-[88rpx] !text-[32rpx] !hm-medium !font-500"
          :custom-style="'background: linear-gradient( 90deg, #FF5D15 0%, #FF7E15 100%); border-radius: 101rpx 101rpx 101rpx 101rpx;'"
          @tap="closePopup"
        >
          查看房型
        </wd-button>
      </view>
      <!-- 底部安全区 -->
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { Room } from '@/service/hotel/hotel.d'
import { useSysStore, useHotelFillOrder } from '@/store'

const emit = defineEmits(['onClose'])

const props = defineProps<{
  swiperList: string[]
  roomItem: Partial<Room>
}>()

const isSmoke = ref(true)
const popupShow = ref(false)

const { hotelDetail } = useHotelFillOrder()

const current = ref<number>(0)
// 展开/收起 更多设施
const moreFacilities = ref(true)

const openPop = () => {
  hotelDetail?.generalFacilities?.forEach((item) => {
    if (item.facilityId === 221) {
      isSmoke.value = false
    }
  })
  moreFacilities.value = true
  popupShow.value = true
}

const handleClose = () => {
  popupShow.value = false
}

const windowTypeIdName = (val: number) => {
  switch (val) {
    case 84:
      return '无窗'
    case 85:
      return '部分窗'
    default:
      return '有窗'
  }
}
const getFeeInfoName = (val: string) => {
  switch (val) {
    case 'Paid':
      return '收费'
    case 'Free':
      return '免费'
    default:
      return '向前台确认'
  }
}
const broadnetName = (val: string) => {
  switch (val) {
    case '0':
      return '无WIFI'
    case '1':
      return '宽带'
    case '2':
      return '收费宽带'
    case '3':
      return 'WIFI'
    case '4':
      return '收费WIFI'
    default:
      return '无'
  }
}
const handleFacilities = () => {
  moreFacilities.value = !moreFacilities.value
}

// 滚动监听
const scrollTop = ref(0)
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
}

const closePopup = () => {
  handleClose()
  emit('onClose')
}
const lookImgList = (imgItem: { index: number; item: string }) => {
  useSysStore().isRefreshRp = false
  uni.previewImage({
    urls: props.swiperList,
    current: imgItem.index,
  })
}
defineExpose({
  openPop,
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
//
.custom-indicator {
  height: 38rpx;
  padding: 0 16rpx;
  font-size: 22rpx;
  line-height: 38rpx;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 19rpx;
}
// :deep(.wd-overlay) {
//   pointer-events: none !important;
//   background-color: red !important;
// }
:deep(.swiper-outer) {
  .wd-swiper__track {
    border-radius: 0;
  }
}
</style>
