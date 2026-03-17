<template>
  <view class="relative z-2 flex p-[30rpx] bg-[#ffff] rounded-[30rpx]" @tap="openFacilities(0)">
    <!-- {{ props.roomItem }} -->
    <view class="relative overflow-hidden mr-[20rpx] shrink-0 max-h-[300rpx]">
      <image
        :src="props.roomItem?.imageUrl || 'https://hx-mp-res.hitrips.cn/bikecat/rp-pic-default.png'"
        mode="aspectFill"
        class="w-[170rpx] min-h-[200rpx] h-full max-h-[300rpx] rounded-[24rpx]`"
      />
      <view
        v-if="props.roomItem?.imageList?.length && props.roomItem?.imageUrl"
        class="absolute bottom-[12rpx] right-[12rpx] box-border min-w-[28rpx] min-h-[28rpx] text-[16rpx] leading-[28rpx] text-center bg-[rgba(0,0,0,0.3)] text-[#fff] rounded-full"
      >
        {{ props.roomItem?.imageList?.length }}
      </view>
      <view
        v-if="!props.roomItem?.imageUrl"
        class="absolute top-0 left-0 flex justify-center items-center w-full h-full text-[#fff] font-bold text-[30rpx] rounded-[24rpx]"
      >
        暂无图片
      </view>
    </view>

    <view
      class="relative pt-[5rpx] pb-[10rpx] flex-auto w-0"
      :class="props.roomItem?.ratePlans[0]?.status ? '' : 'text-[#999A9F]'"
    >
      <view class="flex justify-between z-99">
        <view
          class="max-w-[396rpx] mb-[10rpx] font-bold text-[32rpx] leading-[45rpx] ellipsis-3"
          :class="props.roomItem?.ratePlans[0]?.status ? 'text-[#2F2F2F]' : 'text-[#999A9F]'"
        >
          <text>{{ props.roomItem?.name || '-' }}</text>
          <wd-icon name="arrow-right" size="28rpx" custom-class="ml-[4rpx]"></wd-icon>
        </view>
        <!-- <wd-icon
            name="arrow-right"
            size="28rpx"
            custom-class="text-[#2C2C2C] mt-[8rpx]"
          ></wd-icon> -->
      </view>
      <view
        class="mb-[14rpx] leading-[34rpx] text-[24rpx] ellipsis-3"
        :class="props.roomItem?.ratePlans[0]?.status ? 'text-[#2F2F2F]' : 'text-[#999A9F]'"
      >
        {{ props.roomItem?.description?.split('、').join(' ') }}
      </view>
      <view
        class="mb-[2rpx] leading-[34rpx] text-[24rpx] ellipsis"
        :class="props.roomItem?.ratePlans[0]?.status ? 'text-[#2F2F2F]' : 'text-[#999A9F]'"
      >
        {{ props.roomItem?.ratePlans[0]?.hourRule?.earliestLiveTime }}:00~{{
          props.roomItem?.ratePlans[0]?.hourRule?.latestLiveTime
        }}:00 可住
      </view>
      <view
        class="mb-[2rpx] leading-[34rpx] text-[24rpx] ellipsis"
        :class="
          props.roomItem?.ratePlans[0]?.status === false
            ? 'text-[#999A9F]'
            : getCancelItem(
                  props.roomItem?.ratePlans[0]?.prepayCancelRule?.cancelTag,
                  props.roomItem?.ratePlans[0]?.prepayCancelRule?.shortDesc2,
                ).includes('免费')
              ? 'text-[#006790]'
              : 'text-[#2F2F2F]'
        "
      >
        {{
          getCancelItem(
            props.roomItem?.ratePlans[0]?.prepayCancelRule?.cancelTag,
            props.roomItem?.ratePlans[0]?.prepayCancelRule?.shortDesc2,
          )
        }}
      </view>
      <view class="flex items-center text-[20rpx]" v-if="useUserStore()?.travelCatInfo?.betaTester">
        <view
          class="border-[#EAEAEA] border-solid mx-[4rpx] leading-[28rpx] border-[2rpx] rounded-[8rpx] px-[8rpx] py-[4rpx]"
          v-if="props.roomItem?.ratePlans[0]?.instantConfirmation"
          :class="props.roomItem?.ratePlans[0]?.status ? 'text-[#767675]' : 'text-[#999A9F]'"
        >
          立即确认
        </view>
        <view
          class="border-[#EAEAEA] border-solid mx-[4rpx] border-solids leading-[28rpx] border-[2rpx] rounded-[8rpx] px-[8rpx] py-[4rpx]"
          v-if="props.roomItem?.ratePlans[0]?.rpName"
          :class="props.roomItem?.ratePlans[0]?.status ? 'text-[#767675]' : 'text-[#999A9F]'"
        >
          {{ props.roomItem?.ratePlans[0]?.rpName }}
        </view>
      </view>
      <view class="w-[full]">
        <view class="text-[20rpx] flex items-start gap-[10rpx] mt-[8rpx] flex-shrink-0">
          <img
            class="w-[24rpx] h-[24rpx] rounded-[4rpx] flex-shrink-0"
            :src="useOrderStore().getPlatformField('logo', props.roomItem.ratePlans?.[0]?.platform)"
            alt=""
            srcset=""
          />

          <view>
            <text>
              {{
                useOrderStore().getPlatformField(
                  'platformName',
                  props.roomItem.ratePlans?.[0]?.platform,
                )
              }}
            </text>
            <text class="px-[8rpx]" v-if="useUserStore()?.travelCatInfo?.betaTester">|</text>
            <text v-if="useUserStore()?.travelCatInfo?.betaTester">
              {{ props.roomItem.ratePlans?.[0]?.priceSystem }}
            </text>
          </view>
        </view>
        <view
          v-if="useUserStore()?.travelCatInfo?.betaTester"
          class="text-[20rpx] break-all border-box pl-[34rpx] pt-[8rpx]"
        >
          {{ props.roomItem.ratePlans?.[0]?.inquiryAccount }}
          <span v-if="props.roomItem.ratePlans?.[0]?.inv">
            库存 {{ props.roomItem.ratePlans?.[0]?.inv }}
          </span>
        </view>
      </view>
      <view>
        <view
          class="flex items-end justify-end text-[#FA5151]"
          v-if="props.roomItem?.ratePlans[0]?.status"
        >
          <view class="flex-auto w-0">
            <view class="flex items-baseline justify-end text-[#FF4222]">
              <view
                class="flex items-center text-[#767675] text-[22rpx] mt-[-10rpx] line-through"
                v-if="
                  useUserStore()?.travelCatInfo?.betaTester &&
                  props.roomItem.ratePlans[0]?.averageBasePrice !=
                    props.roomItem.ratePlans[0]?.averageShowPrice
                "
              >
                <view class="">￥</view>
                <view class="hm-medium">
                  {{ isLogined ? props.roomItem.ratePlans[0]?.averageBasePrice : '?' }}
                </view>
              </view>

              <view class="text-[28rpx]">￥</view>
              <view class="hm-medium font-500 text-[38rpx]">
                {{ isLogined ? props.roomItem.ratePlans[0]?.averageShowPrice : '?' }}
              </view>
            </view>

            <view
              v-if="
                useUserStore()?.travelCatInfo?.betaTester &&
                props.roomItem.ratePlans?.[0]?.nightlyRates?.[0]?.promotions?.length > 0
              "
              class="flex justify-end"
            >
              <view
                class="bg-[rgba(255,93,21,0.06)] text-[#FF5D15] text-[20rpx] truncate px-[12rpx] py-[8rpx]"
                @tap.stop.prevent="handlePromotions(0)"
              >
                {{
                  props.roomItem.ratePlans?.[0]?.nightlyRates?.[0]?.promotions
                    ?.map((item) => item.promotionTypeName)
                    ?.join(' | ')
                }}>
              </view>
            </view>
          </view>

          <view
            class="shrink-0 box-border overflow-hidden w-[80rpx] ml-[14rpx] bg-[#fff] rounded-[10rpx] border-[2rpx] border-solid border-[#FF5D15]"
            @tap.stop="goToFillOrder(0)"
          >
            <view
              class="leading-[48rpx] text-[#fff] text-center text-[32rpx] font-bold bg-[#FF4222] rounded-br-[20rpx]"
            >
              订
            </view>
            <view class="w-full h-[28rpx] leading-[28rpx] text-center text-[18rpx] text-[#767675]">
              在线付
            </view>
          </view>
        </view>
        <view v-else class="flex items-end justify-end text-[#999A9F]">
          <view class="flex-auto w-0">
            <view class="flex items-baseline justify-end">
              <view
                class="flex items-center text-[22rpx] mt-[-10rpx] line-through"
                v-if="
                  useUserStore()?.travelCatInfo?.betaTester &&
                  props.roomItem.ratePlans[0]?.averageBasePrice !=
                    props.roomItem.ratePlans[0]?.averageShowPrice
                "
              >
                <view class="">￥</view>
                <view class="hm-medium">
                  {{ isLogined ? props.roomItem.ratePlans[0]?.averageBasePrice : '?' }}
                </view>
              </view>

              <view class="text-[28rpx]">￥</view>
              <view class="hm-medium font-500 text-[38rpx]">
                {{ isLogined ? props.roomItem.ratePlans[0]?.averageShowPrice : '?' }}
              </view>
            </view>
            <view
              v-if="
                useUserStore()?.travelCatInfo?.betaTester &&
                props.roomItem.ratePlans?.[0]?.nightlyRates?.[0]?.promotions?.length > 0
              "
              class="flex justify-end"
            >
              <view
                class="bg-[#EEEEEE] text-[20rpx] truncate px-[12rpx] py-[8rpx]"
                @tap.stop.prevent="handlePromotions(0)"
              >
                {{
                  props.roomItem.ratePlans?.[0]?.nightlyRates?.[0]?.promotions
                    ?.map((item) => item.promotionTypeName)
                    ?.join(' | ')
                }}>
              </view>
            </view>
          </view>
          <view
            class="shrink-0 box-border overflow-hidden w-[80rpx] text-right ml-[14rpx] bg-[#fff] rounded-[10rpx] border-[2rpx] border-solid border-[#EEEEEE]"
          >
            <view
              class="leading-[48rpx] text-[#999A9F] text-center text-[32rpx] bg-[#EEEEEE] rounded-br-[20rpx]"
            >
              订完
            </view>
            <view class="w-full h-[28rpx] leading-[28rpx] text-center text-[18rpx] text-[#999A9F]">
              在线付
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- <view
      v-if="props.roomItem.status == false"
      class="absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
    ></view> -->
  </view>

  <room-rp-pop
    ref="roomRpRop"
    :facilities="facilities"
    :swiperList="swiperList"
    :roomItem="roomItem"
    :checkArr="checkArr"
    :roomDetail="props.roomDetail"
    @check-fail="handleCheckFail"
    hourlyRoom
  />
  <PromotionPopup
    ref="promotionRpRop"
    :roomItem="roomItem"
    :roomDetail="props.roomDetail"
    hourlyRoom
  ></PromotionPopup>
</template>

<script lang="ts" setup>
import { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'
import { useOrderStore, useUserStore, useHotelFillOrder } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
import PromotionPopup from '@/components/promotion-popup/promotion-popup.vue'

const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()
const toast = useToast()
const isLogined = computed(() => useUserStore().isLogined ?? false)
const props = defineProps<{
  roomDetail: ELongHotelDetailDTO
  roomItem: Partial<Room>
  facilities: string
  checkArr: string[]
}>()
const roomRpRop = ref()

// 房间图片直接从 roomItem 中获取
const swiperList = computed(() => {
  if (props.roomItem?.imageList && props.roomItem.imageList.length > 0) {
    return props.roomItem.imageList.map((img) => img.locations?.[0]?.url).filter(Boolean)
  }
  return []
})
const openFacilities = (rpIndex?: number) => {
  roomRpRop.value.openPop(rpIndex ?? 0)
}
const getCancelItem = (
  cancelTag,
  shortDesc: { desc: string; highlight: boolean; time: string }[],
) => {
  const lightDesc = shortDesc.find((item) => item.highlight)
  if (cancelTag.includes('免费')) {
    return lightDesc!.desc
      ? lightDesc!.desc.includes('免费')
        ? `${lightDesc!.time}${lightDesc!.desc}`
        : lightDesc!.desc
      : '不可取消'
  } else {
    return cancelTag
  }
}

const emit = defineEmits(['check-fail', 'check-loading'])
import { useThrottle } from '@/utils/index'

const goToFillOrder = useThrottle((rpIndex: number) => {
  emit('check-loading', true)

  useUserStore().judgeLogin(async () => {
    // 先调用 CheckOrder 接口验证
    try {
      // 验证通过，跳转到填写订单页面

      uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
      setSelHotelRoom(props.roomItem)
      setRpIndex(rpIndex)
      navigateTo('/pages-sub/hotel/hotel-fill-order/index?type=hourly')
    } catch (error) {
      toast.error('下单失败')
    } finally {
      emit('check-loading', false)
    }
  })
}, 500)
const handleCheckFail = () => {
  emit('check-fail')
}
const promotionRpRop = ref()
const handlePromotions = (rpIndex?: number) => {
  promotionRpRop.value.openPop(rpIndex ?? 0)
}
</script>

<style lang="scss" scoped>
.re-item-main {
  box-shadow: 0rpx 8rpx 20rpx 0rpx rgba(155, 155, 155, 0.08);
}
</style>
