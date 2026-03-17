<template>
  <wd-popup
    v-model="popupShow"
    safe-area-inset-bottom
    :close-on-click-modal="false"
    custom-style="border-radius:32rpx;"
    custom-class="z-9"
  >
    <view class="w-[80vw] h-auto bg-color">
      <view class="flex flex-col items-center justify-end gap-[12rpx] pb-[20rpx] pt-[60rpx]">
        <view class="text-[36rpx] leading-[48rpx] font-700">{{ title }}</view>
        <view
          class="text-[#767675] text-[26rpx] px-[70rpx] text-center font-500"
          v-if="props.type === 'fail'"
        >
          很抱歉，您选择的房间当前无法预订， 该酒店房型价格、库存可能已更新， 请重新查看后重试
        </view>
        <view class="text-[#767675] text-[26rpx]" v-else>
          有
          <text class="text-[#00D7E5]">{{ peopleNum }}位</text>
          <text v-if="props.type === 'stockChange'">用户已提前锁定库存</text>
          <text v-if="props.type === 'priceChange'">用户正在同时查看</text>
        </view>
      </view>
      <view
        class="px-[112rpx] relative text-center mt-[90rpx] mb-[70rpx]"
        v-if="(isPriceDown && props.type === 'priceChange') || props.type === 'stockChange'"
      >
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/down-change.png"
          mode="aspectFit"
          class="w-full h-[236rpx]"
        />
        <view
          class="absolute top-0 left-[112rpx] -translate-x-1/5 -translate-y-2/3 text-[24rpx] text-[#595959]"
        >
          <view class="text-[24rpx] text-[#767675]">
            {{ props.type === 'stockChange' ? '刚刚库存' : '原支付金额' }}
          </view>
          <view class="text-[30rpx] text-[#595959]">
            {{
              props.type === 'stockChange'
                ? `${peopleNum}`
                : `${(oldRoomItem?.ratePlans[rpIndex]?.totalShowPrice * roomNumber).toFixed(2)}`
            }}
          </view>
        </view>
        <view
          class="absolute bottom-0 right-[112rpx] translate-x-1/5 -translate-y-full text-[24rpx] text-[#595959]"
        >
          <view class="text-[24rpx] text-[#767675]">
            {{ props.type === 'stockChange' ? '现在库存' : '现支付金额' }}
          </view>
          <view class="text-[#FA5151] text-[30rpx]">
            {{
              props.type === 'stockChange'
                ? '0'
                : `${(newRoomItem?.ratePlans[rpIndex]?.totalShowPrice * roomNumber).toFixed(2)}`
            }}
          </view>
        </view>
      </view>
      <view
        class="px-[112rpx] relative text-center mt-[90rpx] mb-[70rpx]"
        v-if="!isPriceDown && props.type === 'priceChange'"
      >
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/up-change.png"
          mode="aspectFit"
          class="w-full h-[236rpx]"
        />
        <view
          class="absolute bottom-0 left-[112rpx] -translate-x-1/5 -translate-y-full text-[24rpx] text-[#595959]"
        >
          <view class="text-[24rpx] text-[#767675]">原支付金额</view>
          <view class="text-[30rpx] text-[#595959]">
            ￥{{ (oldRoomItem?.ratePlans[rpIndex]?.totalShowPrice * roomNumber).toFixed(2) }}
          </view>
        </view>
        <view
          class="absolute top-0 right-[112rpx] translate-x-1/5 -translate-y-2/3 text-[24rpx] text-[#595959]"
        >
          <view class="text-[24rpx] text-[#767675]">现支付金额</view>
          <view class="text-[#FA5151] text-[30rpx]">
            ￥{{ (newRoomItem?.ratePlans[rpIndex]?.totalShowPrice * roomNumber).toFixed(2) }}
          </view>
        </view>
      </view>
      <view class="px-[112rpx] text-center mt-[90rpx] mb-[70rpx]" v-if="props.type === 'fail'">
        <image
          src="https://hx-mp-res.hitrips.cn/bikecat/reserve-fail.png"
          mode="aspectFit"
          class="w-full h-[236rpx]"
        />
      </view>
      <view
        class="h-[96rpx] w-[310rpx] flex items-center justify-center text-[32rpx] text-white rounded-[100rpx] bg-[#00D7E5] mx-auto mb-[40rpx]"
        v-if="props.type === 'stockChange'"
        @tap="handleStockChange"
      >
        查看其他相似房型
      </view>
      <view
        class="h-[96rpx] w-[310rpx] flex items-center justify-center text-[32rpx] text-white rounded-[100rpx] bg-[#00D7E5] mx-auto mb-[40rpx]"
        v-if="props.type === 'fail'"
        @tap="handleFail"
      >
        我知道了
      </view>
      <view
        class="flex-1 flex items-center gap-[36rpx] px-[40rpx] pb-[40rpx]"
        v-if="props.type === 'priceChange'"
      >
        <view
          class="flex-1 box-border border-solid border-[2rpx] border-[#C7C7C7] flex items-center justify-center h-[96rpx] text-[#767675] rounded-[100rpx]"
          @tap="handleCancel"
        >
          取消
        </view>
        <view
          class="flex-1 bg-[#00D7E5] flex items-center justify-center h-[96rpx] text-white rounded-[100rpx]"
          @tap="handlePriceChange"
        >
          继续预定
        </view>
      </view>
    </view>
  </wd-popup>
</template>

<script setup lang="ts">
import { Room } from '@/service/hotel/hotel.d'
import { SingleResponseTravelOrderCheckDTO, HixRatePlan } from '@/service/order/order.d'
import { useHotelFillOrder } from '@/store'
import Big from 'big.js'
import { navigateTo } from '@/utils/navigateTo'

const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()

export type PopupType = 'priceChange' | 'stockChange' | 'fail'

const props = defineProps<{
  type: PopupType
  path?: string
  roomItem: Partial<Room>
  roomNumber: number
}>()
const peopleNum = computed(() => {
  return Math.ceil(Math.random() * 2)
})
const emit = defineEmits<{
  (e: 'check-fail'): void
  (e: 'check-success'): void
  (e: 'check-loading'): void
  (e: 'check-cancel'): void
}>()

const popupShow = ref(false)
const isPriceDown = ref(false)
const rpIndex = ref(0)

const newRoomItem = ref<Partial<Room>>(JSON.parse(JSON.stringify(props.roomItem)))
// const oldRoomItem = ref<Partial<Room>>(JSON.parse(JSON.stringify(props.roomItem)))
const oldRoomItem = computed(() => {
  return JSON.parse(JSON.stringify(props.roomItem))
})
const handleClose = () => {
  popupShow.value = false
}

const openPop = (index: number, hixRatePlan?: HixRatePlan) => {
  rpIndex.value = index

  if (hixRatePlan) {
    const originPrice = new Big(props.roomItem.ratePlans[index]?.totalShowPrice)
    const newPrice = new Big(hixRatePlan.totalShowPrice)
    isPriceDown.value = newPrice.lt(originPrice)
    // props.roomItem.ratePlans[index].totalShowPrice = hixRatePlan.totalShowPrice
    newRoomItem.value.ratePlans[index].totalShowPrice = hixRatePlan.totalShowPrice
  }
  popupShow.value = true
}

const title = computed(() => {
  switch (props.type) {
    case 'priceChange':
      return '酒店或供应商调整了价格'
    case 'stockChange':
      return '酒店库存已更新'
    case 'fail':
      return '酒店房型信息变更'
    default:
      return ''
  }
})

const handleStockChange = () => {
  // 查看其他相似房型
  handleClose()
  emit('check-fail')
}

const handleCancel = (params) => {
  handleClose()
  emit('check-cancel')
}

const handleFail = () => {
  // 酒店信息变更，无法预定
  handleClose()
  emit('check-fail')
}

const handlePriceChange = () => {
  // 继续预定
  setSelHotelRoom(newRoomItem.value)
  if (props.path) {
    uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
    setRpIndex(rpIndex.value)
    navigateTo(props.path)
  } else {
    emit('check-success')
  }
  handleClose()
}

defineExpose({
  openPop,
})
</script>
<style scoped lang="scss">
.bg-color {
  background: linear-gradient(180deg, #d5fcff 0%, rgba(255, 255, 255, 0) 100%) no-repeat;
  background-size: 100% 170rpx;
}
</style>
