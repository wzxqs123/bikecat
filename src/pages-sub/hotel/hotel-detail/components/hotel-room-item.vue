<template>
  <view
    class="relative z-2 flex p-[30rpx] bg-[#ffff] rounded-[30rpx]"
    :class="showMoreRP ? 're-item-main' : ''"
    @tap="tapMore"
  >
    <!-- {{ props.roomItem }} -->
    <view
      class="relative overflow-hidden mr-[20rpx] rounded-[24rpx]"
      @tap.prevent.stop="openRoomTypePop"
    >
      <image
        :src="props.roomItem?.imageUrl || 'https://hx-mp-res.hitrips.cn/bikecat/rp-pic-default.png'"
        mode="aspectFill"
        class="w-[170rpx] min-h-[170rpx] h-full"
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
      class="relative w-[440rpx] pt-[5rpx] pb-[10rpx]"
      :class="props.roomItem.status === false ? 'text-[#999A9F]' : 'text-[#2F2F2F]'"
    >
      <view class="flex justify-between">
        <view
          @tap.prevent.stop="openRoomTypePop"
          class="max-w-[396rpx] mb-[10rpx] font-bold text-[32rpx] leading-[45rpx] ellipsis-3"
        >
          <text>{{ props.roomItem?.name || '-' }}</text>
          <wd-icon name="arrow-right" size="28rpx" custom-class="ml-[4rpx]"></wd-icon>
        </view>
        <view v-if="props.roomItem?.ratePlans?.length" class="flex items-center z-9 h-[42rpx]">
          <wd-img
            width="30rpx"
            height="30rpx"
            mode="aspectFit"
            :src="
              showMoreRP
                ? 'https://hx-mp-res.hitrips.cn/bikecat/rp-retract.png'
                : 'https://hx-mp-res.hitrips.cn/bikecat/rp-expand.png'
            "
            :enable-preview="false"
            custom-class="z-10"
          />
        </view>
      </view>
      <view class="mb-[22rpx] leading-[34rpx] text-[24rpx] ellipsis-3">
        {{ props.roomItem?.description?.split('、').join(' ') }}
      </view>

      <view
        v-if="props.roomItem.status === true && props.roomItem.ratePlans.length > 0 && !showMoreRP"
        class="flex justify-end items-center h-[46rpx]"
      >
        <view class="flex items-baseline text-[#FA5151]" v-if="props.roomItem.status">
          <view
            class="flex items-center text-[#767675] text-[22rpx] mt-[-10rpx] line-through"
            v-if="
              useUserStore()?.travelCatInfo?.betaTester &&
              props.roomItem?.minHixRatePlan?.averageBasePrice !=
                props.roomItem?.minHixRatePlan?.averageShowPrice
            "
          >
            <view class="">￥</view>
            <view class="hm-medium">
              {{ isLogined ? props.roomItem?.minHixRatePlan?.averageBasePrice : '?' }}
            </view>
          </view>

          <view class="text-[28rpx]">￥</view>
          <view class="hm-medium font-500 text-[38rpx]">
            {{ isLogined ? props.roomItem?.minHixRatePlan?.averageShowPrice : '?' }}
          </view>
          <view class="text-[22rpx]">起/晚</view>
        </view>
      </view>
      <view
        v-if="props.roomItem.status === false && !showMoreRP"
        class="text-[#999A9F] text-[28rpx] h-[46rpx] flex items-center justify-end"
      >
        已售罄
      </view>
      <view v-if="showMoreRP" class="h-[46rpx]"></view>

      <view
        class="flex justify-end items-center h-[36rpx] flex-wrap"
        v-if="
          useUserStore()?.travelCatInfo?.betaTester &&
          props.roomItem?.minHixRatePlan?.nightlyRates[0]?.promotions?.length > 0 &&
          !showMoreRP
        "
      >
        <view
          class="text-[20rpx] truncate px-[12rpx] leading-[36rpx]"
          :class="
            props.roomItem.status === false
              ? 'bg-[#EEEEEE] text-[#999A9F]'
              : 'bg-[rgba(255,93,21,0.06)] text-[#FF5D15]'
          "
        >
          {{
            props.roomItem?.minHixRatePlan?.nightlyRates[0]?.promotions
              .map((item) => item.promotionTypeName)
              ?.join(' | ')
          }}>
        </view>
      </view>

      <view
        v-else-if="
          useUserStore()?.travelCatInfo?.betaTester &&
          props.roomItem?.minHixRatePlan?.nightlyRates[0]?.promotions?.length > 0 &&
          showMoreRP
        "
        class="h-[36rpx]"
      ></view>
    </view>
  </view>
  <view
    v-if="showMoreRP"
    class="relative z-0 pt-[32rpx] px-[30rpx] mt-[-32rpx] bg-[#FDFDFD] rounded-b-[30rpx]"
  >
    <view
      v-for="(item, index) in props.roomItem.ratePlans"
      :key="'hotelRoomDetails' + index"
      class="py-[30rpx] relative border-b border-b-solid border-[#EAEAEA] last:border-none"
    >
      <view class="flex items-center mb-[10rpx]" @tap="openFacilities(index)">
        <view
          class="text-[30rpx] hm-medium font-500 leading-[42rpx]"
          :class="item.status == false ? 'text-[#999A9F]' : 'text-[#2F2F2F]'"
        >
          <text>{{ item?.breakfastCount ? item?.breakfastCount + '份早餐' : '无早餐' }}</text>
          <text class="px-[8rpx] text-[#D8D8D8]">|</text>
          <text
            class="text-[#006790] text-[30rpx]"
            :class="
              item.status == false
                ? 'text-[#999A9F]'
                : getCancelItem(
                      item?.prepayCancelRule?.cancelTag,
                      item?.prepayCancelRule?.shortDesc2,
                    ).includes('免费')
                  ? 'text-[#006790]'
                  : 'text-[#2F2F2F]'
            "
          >
            {{
              getCancelItem(item?.prepayCancelRule?.cancelTag, item?.prepayCancelRule?.shortDesc2)
            }}
          </text>
        </view>
        <wd-icon
          name="arrow-right"
          size="28rpx"
          :custom-class="item.status == false ? 'text-[#999A9F]' : 'text-[#2C2C2C]'"
        ></wd-icon>
      </view>
      <view class="flex items-center text-[20rpx]" v-if="useUserStore()?.travelCatInfo?.betaTester">
        <view
          class="border-[#EAEAEA] border-solid mx-[4rpx] leading-[28rpx] border-[2rpx] rounded-[8rpx] px-[8rpx] py-[4rpx]"
          :class="item.status == false ? 'text-[#999A9F]' : 'text-[#767675]'"
          v-if="props.roomItem?.ratePlans[index]?.instantConfirmation"
        >
          立即确认
        </view>
        <view
          class="border-[#EAEAEA] break-all border-solid mx-[4rpx] border-solids leading-[28rpx] border-[2rpx] rounded-[8rpx] px-[8rpx] py-[4rpx]"
          :class="item.status == false ? 'text-[#999A9F]' : 'text-[#767675]'"
          v-if="props.roomItem?.ratePlans[index]?.rpName"
        >
          {{ props.roomItem?.ratePlans[index]?.rpName }}
        </view>
      </view>

      <view
        v-if="item.status == false"
        class="shrink-0 pt-[17rpx] text-right text-[#999A9F]"
        :class="
          useUserStore()?.travelCatInfo?.betaTester
            ? 'flex items-end justify-end'
            : 'flex items-end justify-between'
        "
      >
        <view
          class="flex justify-between box-border"
          v-if="!useUserStore()?.travelCatInfo?.betaTester"
        >
          <view @tap="openFacilities(index)" class="w-[full]">
            <view class="text-[20rpx] flex items-start mt-[8rpx] flex-shrink-0">
              <img
                class="w-[24rpx] h-[24rpx] mr-[8rpx] rounded-[4rpx] flex-shrink-0"
                :src="useOrderStore().getPlatformField('logo', item?.platform)"
                alt=""
                srcset=""
              />
              {{ useOrderStore().getPlatformField('platformName', item?.platform) }}
            </view>
          </view>
        </view>
        <view class="flex items-end">
          <view>
            <view
              class="flex items-baseline text-[#999A9F] justify-end"
              v-if="useUserStore()?.travelCatInfo?.betaTester"
            >
              <view
                class="flex items-center text-[#999A9F] text-[22rpx] mt-[-10rpx] line-through"
                v-if="
                  useUserStore()?.travelCatInfo?.betaTester &&
                  item?.averageBasePrice != item?.averageShowPrice
                "
              >
                <view class="">￥</view>
                <view class="hm-medium">{{ isLogined ? item?.averageBasePrice : '?' }}</view>
              </view>
              <view class="text-[28rpx]">￥</view>
              <view class="hm-medium font-500 text-[38rpx]">
                {{ isLogined ? item?.averageShowPrice : '?' }}
              </view>
            </view>
            <view
              class="flex justify-end flex-wrap w-[500rpx]"
              v-if="
                useUserStore()?.travelCatInfo?.betaTester &&
                props.roomItem.ratePlans?.[index]?.nightlyRates?.[0]?.promotions?.length > 0
              "
              @tap.stop.prevent="handlePromotions(index)"
            >
              <view class="bg-[#EEEEEE] text-[20rpx] truncate px-[12rpx] py-[8rpx]">
                {{
                  props.roomItem.ratePlans?.[index]?.nightlyRates?.[0]?.promotions
                    .map((item) => item.promotionTypeName)
                    ?.join(' | ')
                }}>
              </view>
            </view>
          </view>

          <view
            class="box-border overflow-hidden w-[80rpx] text-right ml-[14rpx] bg-[#fff] rounded-[10rpx] border-[2rpx] border-solid border-[#EEEEEE]"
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

      <view
        v-else
        class="shrink-0 pt-[17rpx] text-right"
        @tap="goToFillOrder(index)"
        :class="
          useUserStore()?.travelCatInfo?.betaTester
            ? 'flex items-end justify-end'
            : 'flex items-end justify-between'
        "
      >
        <view
          class="flex justify-between box-border"
          v-if="!useUserStore()?.travelCatInfo?.betaTester"
        >
          <view @tap.stop.prevent="openFacilities(index)" class="w-[full]">
            <view
              class="text-[20rpx] flex items-start mt-[8rpx] flex-shrink-0"
              :class="Boolean(item.status) == false ? 'text-[#999A9F]' : ''"
            >
              <img
                class="w-[24rpx] h-[24rpx] mr-[8rpx] rounded-[4rpx] flex-shrink-0"
                :src="useOrderStore().getPlatformField('logo', item?.platform)"
                alt=""
                srcset=""
              />
              {{ useOrderStore().getPlatformField('platformName', item?.platform) }}
            </view>
          </view>
        </view>
        <view class="flex items-end">
          <view>
            <view class="flex items-baseline text-[#FF4222] justify-end">
              <view
                class="flex items-center text-[#767675] text-[22rpx] mt-[-10rpx] line-through"
                v-if="
                  useUserStore()?.travelCatInfo?.betaTester &&
                  item?.averageBasePrice != item?.averageShowPrice
                "
              >
                <view class="">￥</view>
                <view class="hm-medium">{{ isLogined ? item?.averageBasePrice : '?' }}</view>
              </view>
              <view class="text-[28rpx]">￥</view>
              <view class="hm-medium font-500 text-[38rpx]">
                {{ isLogined ? item?.averageShowPrice : '?' }}
              </view>
            </view>
            <view
              class="flex justify-end flex-wrap w-[500rpx]"
              v-if="
                useUserStore()?.travelCatInfo?.betaTester &&
                props.roomItem.ratePlans?.[index]?.nightlyRates?.[0]?.promotions?.length > 0
              "
              @tap.stop.prevent="handlePromotions(index)"
            >
              <view
                class="bg-[rgba(255,93,21,0.06)] text-[#FF5D15] text-[20rpx] truncate px-[12rpx] py-[8rpx]"
              >
                {{
                  props.roomItem.ratePlans?.[index]?.nightlyRates?.[0]?.promotions
                    .map((item) => item.promotionTypeName)
                    ?.join(' | ')
                }}>
              </view>
            </view>
          </view>

          <view
            class="box-border overflow-hidden w-[80rpx] ml-[14rpx] bg-[#fff] rounded-[10rpx] border-[2rpx] border-solid border-[#FF5D15]"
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
      </view>
      <view
        :class="item.status == false ? 'text-[#999A9F]' : ''"
        v-if="useUserStore()?.travelCatInfo?.betaTester"
        @tap="openFacilities(index)"
      >
        <view class="text-[20rpx] flex items-start gap-[10rpx] mt-[8rpx] flex-shrink-0">
          <img
            class="w-[24rpx] h-[24rpx] rounded-[4rpx] shrink-0"
            :src="useOrderStore().getPlatformField('logo', item?.platform)"
            alt=""
            srcset=""
          />
          <view>
            <text>{{ useOrderStore().getPlatformField('platformName', item?.platform) }}</text>
            <text class="px-[8rpx]">|</text>
            <text class="text-[20rpx]">
              {{ item.priceSystem }}
            </text>
          </view>
        </view>
        <view class="text-[20rpx] break-all border-box pl-[34rpx] pt-[8rpx]">
          {{ item.inquiryAccount }}
          <span v-if="item?.inv">库存 {{ item?.inv }}</span>
        </view>
      </view>
    </view>
  </view>
  <room-rp-pop
    ref="roomRpRop"
    :facilities="facilities"
    :swiperList="swiperList"
    :roomItem="roomItem"
    :checkArr="checkArr"
    :roomDetail="props.roomDetail"
    @check-fail="handleCheckFail"
  />
  <RoomTypePop
    ref="roomTypePopRef"
    :swiperList="swiperList"
    :roomItem="roomItem"
    @onClose="handleRoomTypePopClose"
  ></RoomTypePop>
  <PromotionPopup
    ref="promotionRpRop"
    :roomItem="roomItem"
    :roomDetail="props.roomDetail"
  ></PromotionPopup>
</template>

<script lang="ts" setup>
import { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'
import { useOrderStore, useUserStore, useHotelFillOrder } from '@/store'
import { navigateTo } from '@/utils/navigateTo'
import PromotionPopup from '@/components/promotion-popup/promotion-popup.vue'
import { useToast } from 'wot-design-uni'
import RoomTypePop from '@/components/room-type-pop/room-type-pop.vue'
import { useThrottle } from '@/utils/index'

const props = defineProps<{
  roomDetail: ELongHotelDetailDTO
  roomItem: Partial<Room>
  facilities: string
  checkArr: string[]
}>()
const emit = defineEmits(['check-fail', 'check-loading', 'handleRoomTypePopClose'])
const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()
const toast = useToast()
const isLogined = computed(() => useUserStore().isLogined ?? false)
const showMoreRP = ref(false) // 是否显示更多RP
const roomRpRop = ref()
const promotionRpRop = ref()
const roomTypePopRef = ref()

// 点击更多RP
const handleChangeRatePlanPopup = () => {
  showMoreRP.value = !showMoreRP.value
}
const swiperList = computed(() => {
  if (props.roomItem?.imageList && props.roomItem.imageList.length > 0) {
    return props.roomItem.imageList.map((img) => img.locations?.[0]?.url).filter(Boolean)
  }
  return []
})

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

const handlePromotions = (rpIndex?: number) => {
  promotionRpRop.value.openPop(rpIndex ?? 0)
}
const openFacilities = (rpIndex?: number) => {
  roomRpRop.value.openPop(rpIndex ?? 0)
}
const openRoomTypePop = () => {
  roomTypePopRef.value.openPop()
}
const tapMore = () => {
  // if (props?.roomItem?.status == false) return
  if (props.roomItem?.ratePlans?.length > 0) {
    handleChangeRatePlanPopup()
  } else {
    openRoomTypePop()
  }
}

const handleRoomTypePopClose = () => {
  if (props.roomItem?.ratePlans?.length > 0) {
    showMoreRP.value = true
    emit('handleRoomTypePopClose')
  }
}

const goToFillOrder = useThrottle((rpIndex: number) => {
  emit('check-loading', true)
  useUserStore().judgeLogin(async () => {
    // 先调用 CheckOrder 接口验证
    try {
      console.log('props.roomItem', props.roomItem[rpIndex])

      // ratePlans[rpIndex].hixRatePlan.totalShowPrice = 1
      // props.roomItem.ratePlans[rpIndex].totalShowPrice = 1
      uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
      setSelHotelRoom(props.roomItem)
      setRpIndex(rpIndex)
      navigateTo('/pages-sub/hotel/hotel-fill-order/index')
    } catch (error) {
      console.log('error', error)

      toast.error('下单失败')
    } finally {
      emit('check-loading', false)
    }
  })
}, 500)

const handleCheckFail = () => {
  emit('check-fail')
}
</script>

<style lang="scss" scoped>
.re-item-main {
  box-shadow: 0rpx 8rpx 20rpx 0rpx rgba(155, 155, 155, 0.08);
}
</style>
