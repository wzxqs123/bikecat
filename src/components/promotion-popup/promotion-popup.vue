<template>
  <wd-popup
    v-model="popupShow"
    position="bottom"
    safe-area-inset-bottom
    @close="handleClose"
    custom-class="rounded-t-[0rpx] !z-30"
    custom-style="height: 70vh"
    :z-index="30"
  >
    <view
      class="flex justify-end sticky top-[24rpx] right-[0rpx] z-[1] h-[0] pr-[24rpx]"
      @click="handleClose"
    >
      <image
        src="https://hx-mp-res.hitrips.cn/bikecat/hotel-rp-close.png"
        mode="scaleToFill"
        class="!w-[44rpx] !h-[44rpx]"
      />
    </view>
    <view class="text-[36rpx] leading-[42rpx] text-[#262626] text-center py-[24rpx]">优惠明细</view>
    <view class="text-[24rpx] text-center mb-[26rpx]">
      {{ dayjs(useSearchStore().hotelDateRange.arrivalDate).format('MM月DD日') }}-{{
        dayjs(
          props.hourlyRoom
            ? useSearchStore().hotelDateRange.arrivalDate
            : useSearchStore().hotelDateRange.departureDate,
        ).format('MM月DD日')
      }}
      1间·{{
        props.hourlyRoom
          ? `${props.roomItem.ratePlans?.[rpIndex]?.hourRule?.stayTime}小时`
          : `${cacheDayNum}晚`
      }}
    </view>

    <view class="pb-[130px] px-[30rpx]">
      <view
        class="pb-[24rpx]"
        v-if="
          useUserStore()?.travelCatInfo?.betaTester ||
          props.roomItem.ratePlans?.[rpIndex]?.status === true
        "
      >
        <view class="mb-[24rpx] text-[32rpx] text-[#2F2F2F] leading-[42rpx] hm-bold-2">
          房费明细
        </view>
        <view class="bg-[#F8F8FA] p-[30rpx] rounded-[16rpx]">
          <view class="flex justify-between items-center">
            <view class="text-[32rpx] text-[#2F2F2F] leading-[42rpx] hm-medium font-500">房费</view>
            <view
              class="text-[#FA5151]"
              v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length === 1"
            >
              <text class="text-[28rpx]">￥</text>
              <text class="font-bold hm-medium text-[38rpx] leading-[45rpx]">
                {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.totalBasePrice : '?' }}
              </text>
            </view>
            <view
              class="text-[#FA5151]"
              v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length > 1"
            >
              <text class="text-[28rpx] text-[#767675] text-[24rpx]">每间每晚</text>
              <text class="text-[28rpx]">￥</text>
              <text class="font-bold hm-medium text-[38rpx] leading-[45rpx]">
                {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.averageBasePrice : '?' }}
              </text>
            </view>
          </view>
          <view
            class="flex items-center justify-end text-[#767675] text-[26rpx]"
            v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length > 1"
          >
            {{ props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length }}晚￥{{
              isLogined ? props.roomItem.ratePlans[rpIndex]?.totalBasePrice : '?'
            }}
          </view>
        </view>
      </view>

      <!-- 新增优惠 - 适用灰度用户 -->
      <view
        class="bg-[rgba(255,93,21,0.06)] rounded-[16rpx] text-[28rpx] p-[30rpx] mb-[24rpx]"
        v-if="
          useUserStore()?.travelCatInfo?.betaTester &&
          props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.[0]?.promotions?.length > 0
        "
      >
        <view
          class="text-[#2F2F2F] text-[32rpx] border-b-[#EAEAEA] border-b-[1px] border-b-solid pb-[26rpx] leading-[42rpx] mb-[20rpx]"
        >
          优惠
        </view>
        <view class="flex flex-col gap-[12rpx] text-[#FF7714] text-[28rpx]">
          <view
            class=""
            v-for="promotion in props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.[0]?.promotions ||
            []"
            :key="promotion.promotionTypeName"
          >
            {{ promotion.promotionTypeName }}
          </view>
        </view>
      </view>

      <!-- 优惠后价格 - 适用灰度用户 -->
      <view
        class="mb-[24rpx]"
        v-if="
          useUserStore()?.travelCatInfo?.betaTester &&
          props.roomItem.ratePlans[rpIndex]?.totalBasePrice !=
            props.roomItem.ratePlans[rpIndex]?.totalShowPrice
        "
      >
        <view class="flex justify-between items-center">
          <view class="text-[32rpx]">优惠后价格</view>
          <view
            class="text-[#FA5151]"
            v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length === 1"
          >
            <text class="text-[28rpx]">￥</text>
            <text class="font-bold hm-medium text-[38rpx] leading-[45rpx]">
              {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.totalShowPrice : '?' }}
            </text>
          </view>
          <view
            class="text-[#FA5151]"
            v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length > 1"
          >
            <text class="text-[28rpx] text-[#767675] text-[24rpx]">每间每晚</text>
            <text class="text-[28rpx]">￥</text>
            <text class="font-bold hm-medium text-[38rpx] leading-[45rpx]">
              {{ isLogined ? props.roomItem.ratePlans[rpIndex]?.nightlyRates?.[0].showPrice : '?' }}
            </text>
          </view>
        </view>
        <view
          class="flex items-center justify-end text-[#767675] text-[26rpx]"
          v-if="props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length > 1"
        >
          {{ props.roomItem?.ratePlans[rpIndex]?.nightlyRates?.length }}晚￥{{
            isLogined ? props.roomItem.ratePlans[rpIndex]?.totalShowPrice : '?'
          }}
        </view>
      </view>
    </view>

    <view
      class="fixed bottom-0 left-0 bg-white w-full"
      style="box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1)"
    >
      <view class="px-[30rpx] py-[20rpx]">
        <view class="!box-border !h-[88rpx]">
          <wd-button
            @click="
              () => {
                props.roomItem.ratePlans?.[rpIndex]?.status === true && goToFillOrder()
              }
            "
            size="small"
            block
            custom-class="!h-[88rpx]  !text-[32rpx] !hm-medium !font-500"
            :custom-style="
              props.roomItem.ratePlans?.[rpIndex]?.status === false
                ? 'background:#EEEEEE;color:#999A9F'
                : 'background: linear-gradient( 90deg, #FF5D15 0%, #FF7E15 100%); border-radius: 101rpx 101rpx 101rpx 101rpx;'
            "
          >
            {{ props.roomItem.ratePlans?.[rpIndex]?.status === false ? '已订完' : '立即预订' }}
          </wd-button>
        </view>
      </view>
      <!-- 底部安全区 -->
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script setup lang="ts">
import { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'
import { useHotelFillOrder, useUserStore, useSearchStore } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import dayjs from 'dayjs'

const { setSelHotelRoom, setRpIndex, hotelDetail } = useHotelFillOrder()
const isLogined = computed(() => useUserStore().isLogined ?? false)

const props = defineProps<{
  roomItem: Partial<Room>
  roomDetail: ELongHotelDetailDTO
  hourlyRoom?: boolean
}>()
const emit = defineEmits(['check-fail'])

const popupShow = ref(false)
const rpIndex = ref(0)

const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

const handleClose = () => {
  popupShow.value = false
}

const openPop = (index: number) => {
  popupShow.value = true
  rpIndex.value = index
}

const goToFillOrder = () => {
  useUserStore().judgeLogin(async () => {
    // 跳转到填写订单页面
    uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
    setSelHotelRoom(props.roomItem)
    setRpIndex(rpIndex.value)
    handleClose()
    if (props.hourlyRoom) {
      navigateTo('/pages-sub/hotel/hotel-fill-order/index?type=hourly')
    } else {
      navigateTo('/pages-sub/hotel/hotel-fill-order/index')
    }
  })
}

defineExpose({
  openPop,
})
</script>
