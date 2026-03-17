<template>
  <view
    class="overflow-hidden relative box-border w-[690rpx] min-h-[381rpx] mx-auto !mb-[24rpx] px-[30rpx] bg-[#fff] rounded-[24rpx]"
  >
    <view
      v-if="props.orderItem?.status === Status.Paying"
      class="absolute top-0 right-0 w-[398rpx] h-[86rpx] pending-pay-bg"
    ></view>
    <view
      class="relative flex justify-between items-center h-[86rpx] border-b border-solid border-b-[#F3F4F8] border-t-none border-x-none"
    >
      <view class="flex items-center">
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/hotel-type-icon.png"
          mode="scaleToFill"
          class="w-[42rpx] h-[42rpx] mr-[12rpx]"
        />
        <view class="text-[28rpx] h-[86rpx] leading-[86rpx] hm-medium font-500">酒店</view>
      </view>
      <view class="relative">
        <!-- <view
          class="tag-box"
          v-if="
            props.orderItem?.refundStatus == 'REFUNDING' ||
            props.orderItem?.refundStatus == 'APPLYING'
          "
        >
          <view class="tag-btn-img hm-medium font-500">退款中</view>
        </view>

        <view class="tag-box" v-if="props.orderItem?.refundStatus == 'APPLY_FAIL'">
          <view class="tag-btn-fail hm-medium font-500">退款失败</view>
        </view>

        <view class="tag-box" v-if="props.orderItem?.refundStatus == 'REFUNDED'">
          <view class="tag-btn-success hm-medium font-500">退款成功</view>
        </view> -->
        <view
          class="flex items-center text-[28rpx] hm-medium font-500"
          :class="
            props.orderItem?.status === Status.Paying && diff > 0
              ? 'text-[#FA5151]'
              : 'text-[#2F2F2F]'
          "
        >
          <view v-if="props.orderItem?.status === Status.Paying && diff > 0" class="mr-[10rpx]">
            {{ showTime }}
          </view>
          <view v-else-if="props.orderItem?.status === Status.Doing">
            {{
              props.orderItem?.taskStatus === TaskStatus.Booking
                ? OrderStatusName.BOOKING
                : OrderStatusName.CHECK_IN
            }}
          </view>
          <view v-else>{{ EOrderStatus[props.orderItem?.status] }}</view>
        </view>
      </view>

      <!-- 已取消的白色蒙版 -->
      <view
        v-if="props.orderItem?.status === Status.Cancel"
        class="absolute top-0 left-0 right-0 bottom-0 m-auto bg-[rgba(255,255,255,0.48)]"
      ></view>
    </view>
    <view class="pt-[24rpx] pb-[30rpx]">
      <view class="relative mb-[30rpx]" @tap="toOrderDetail">
        <view class="flex justify-between mb-[18rpx]">
          <view class="flex flex-col w-[450rpx]">
            <view
              class="h-[50rpx] mb-[4rpx] leading-[50rpx] text-[36rpx] text-[#2F2F2F] hm-medium font-500 truncate"
            >
              {{ props.orderItem?.hotelName }}
            </view>
            <view class="text-[28rpx] text-[#767675] mb-[16rpx] leading-[34rpx] truncate">
              {{ props.orderItem?.roomName }}
            </view>
            <view
              class="text-[32rpx] hm-medium font-500 leading-[44rpx] truncate"
              :class="props.orderItem?.status === Status.Cancel ? '' : 'text-[#FF4222]'"
            >
              <text class="text-[28rpx]">￥</text>
              <text class="text-[40rpx]">{{ ` ${props.orderItem?.totalPrice}` }}</text>
            </view>
          </view>
          <wd-img
            width="140rpx"
            height="140rpx"
            radius="24rpx"
            mode="aspectFill"
            :src="props.orderItem?.hotelImageUrl"
            :enable-preview="false"
          />
        </view>
        <view
          class="box-border flex items-center justify-between w-full h-[122rpx] px-[30rpx] bg-[#F8F8FA] rounded-[24rpx]"
        >
          <view>
            <view class="hm-medium font-500 text-[30rpx] text-[#2F2F2F] leading-[45rpx]">
              {{ dayjs(props.orderItem?.arrivalDate).format('MM月DD日') }}
            </view>
            <view
              class="text-[#999A9F] text-[24rpx] leading-[36rpx]"
              v-if="!props.orderItem?.hourlyRoom"
            >
              入住时间
            </view>
            <view class="text-[#999A9F] text-[24rpx] leading-[36rpx]" v-else>
              {{ props.orderItem?.checkTimeDetail?.earliestLiveTime }}后入住
            </view>
          </view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view class="text-[26rpx] text-[#2F2F2F]" v-if="!props.orderItem?.hourlyRoom">
            共{{ cacheDayNum }}晚
          </view>

          <view class="text-[26rpx] text-[#2F2F2F]" v-else>
            {{ props.orderItem?.checkTimeDetail?.stayTime }} 小时
          </view>
          <view
            class="w-[66rpx] border-b border-dotted border-b-[#999A9F] border-t-none border-x-none"
          ></view>
          <view>
            <view class="hm-medium font-500 text-[30rpx] text-[#2F2F2F] leading-[45rpx]">
              {{
                dayjs(
                  props.orderItem?.hourlyRoom
                    ? props.orderItem?.arrivalDate
                    : props.orderItem?.departureDate,
                ).format('MM月DD日')
              }}
            </view>
            <view
              class="text-[#999A9F] text-[24rpx] leading-[36rpx]"
              v-if="!props.orderItem?.hourlyRoom"
            >
              离店时间
            </view>

            <view class="text-[#999A9F] text-[24rpx] leading-[36rpx]" v-else>
              {{ props.orderItem?.checkTimeDetail?.latestLiveTime }}后离店
            </view>
          </view>
        </view>

        <!-- 已取消的白色蒙版 -->
        <view
          v-if="props.orderItem?.status === Status.Cancel"
          class="absolute top-0 left-0 right-0 bottom-0 m-auto w-[690rpx] bg-[rgba(255,255,255,0.48)]"
        ></view>
      </view>
      <view class="flex justify-between items-center">
        <view class="flex items-center">
          <view
            class="text-[24rpx] h-[86rpx] leading-[86rpx]"
            :class="props.orderItem?.status === Status.Cancel ? 'text-[#767675]' : ''"
          >
            {{ props.orderItem?.createTime ?? '-' }}
          </view>
        </view>
        <view class="flex justify-end items-center">
          <wd-button
            v-if="
              props.orderItem?.status == Status.Paying ||
              (props.orderItem?.status == Status.Confirming &&
                props.orderItem?.refundStatus === RefundStatus.Unrefund) ||
              (props.orderItem?.status == Status.Doing &&
                props.orderItem?.refundStatus === RefundStatus.Unrefund &&
                props.orderItem?.taskStatus !== TaskStatus.CheckIn)
            "
            size="small"
            type="info"
            :hairline="false"
            custom-class=" !w-[196rpx] !h-[70rpx] !leading-[70rpx] !mr-0 !ml-[20rpx] !text-[#2F2F2F] !text-[28rpx] !border-[#C7C7C7] !hm-medium !font-500"
            @click="cancelOrder"
            :disabled="cancelDisabled"
            :plain="!cancelDisabled"
          >
            取消预订
          </wd-button>
          <wd-button
            v-if="props.orderItem?.status === Status.Paying"
            size="small"
            :hairline="false"
            custom-class="!w-[168rpx] !h-[70rpx] !leading-[70rpx] !mr-0 !ml-[20rpx]  !bg-[#FF5D15] !text-[28rpx] !hm-medium !font-500"
            @tap="toPay"
          >
            立即支付
          </wd-button>
          <wd-button
            v-if="props.orderItem?.status !== Status.Paying"
            size="small"
            :hairline="false"
            custom-class="!w-[168rpx] !h-[70rpx] !leading-[70rpx] !mr-0 !ml-[20rpx]  !bg-[#2F2F2F] !text-[28rpx] !hm-medium !font-500"
            @tap="onAgain"
          >
            再次预订
          </wd-button>
        </view>
      </view>
    </view>
  </view>
  <!-- <wd-toast /> -->
  <wd-overlay :show="overlayShow" :zIndex="99" customStyle="background-color: transparent;">
    <view class="h-full flex items-center justify-center">
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/pay-loading.gif"
        mode="scaleToFill"
        class="w-[100rpx] h-[100rpx]"
      />
    </view>
  </wd-overlay>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { ContinuePay } from '@/service/order/order'
import {
  TravelOrderHotelDTO,
  Status,
  RefundStatus,
  EOrderStatus,
  OrderStatusName,
  TaskStatus,
  PayTypeName,
} from '@/service/order/order.d'
import { navigateTo } from '@/utils/navigateTo'
import { useToast } from 'wot-design-uni'
import { useSysStore, useSearchStore } from '@/store'
const overlayShow = ref(false)
const props = defineProps<{
  orderItem: TravelOrderHotelDTO
  itemIndex: number
}>()
const emit = defineEmits<{
  (e: 'countDownTimeEnd', itemIndex: number, statusVal: string, type: string): void
  (e: 'orderStatusChange'): void
  (e: 'onCancelOrder', orderInfo: TravelOrderHotelDTO): void
}>()
// const hotelDetStore = useHotelDetStore()
const cacheDayNum = computed(() => {
  const checkIn = dayjs(props.orderItem?.arrivalDate)
  const checkOut = dayjs(props.orderItem?.departureDate)
  return checkOut.diff(checkIn, 'day')
})
const showTime = ref('')
const now = dayjs()
const endTime = dayjs(props.orderItem?.payExpireTime)
const diff = ref(0)
let timeInterval

const toast = useToast()

const cancelDisabled = computed(() => {
  // if (
  //   props.orderItem?.status == Status.Doing &&
  //   props.orderItem?.refundStatus === RefundStatus.Unrefund &&
  //   props.orderItem?.taskStatus !== TaskStatus.CheckIn
  // )
  //   return true
  if (props.orderItem?.status == 'PAYING') return false
  // if (props.orderItem?.refundStatus != 'UNREFUND') return true
  // if (props.orderItem?.cancelPolicy?.cancelType == 4) {
  //   //可能取消
  //   return true
  // } else if (props.orderItem?.cancelPolicy?.cancelType == 3) {
  //   let cancelTime = props.orderItem?.cancelPolicy?.ladderParseList.find(
  //     (item) => item?.shortDesc == '免费取消',
  //   )

  //   return dayjs(cancelTime?.endTime * 1000).isBefore(dayjs().valueOf())
  // }
  // return false
  return !props.orderItem?.nowIsCancel
})
// 根据房间号分类
function groupByRoomNo(data: any) {
  const groupedData = {}

  data.forEach((item) => {
    // 如果房间号对应的数组不存在，则创建一个新数组
    if (!groupedData[item.roomNo]) {
      groupedData[item.roomNo] = []
    }
    // 将当前项添加到对应房间号的数组中
    groupedData[item.roomNo].push(`${item.firstName}${item.lastName}`)
  })

  const result = []
  for (const roomNo in groupedData) {
    // 拼接房间号和客人姓名，用逗号分隔
    const roomString = `房间${roomNo}: ${groupedData[roomNo].join('，')}`

    // 将拼接后的字符串添加到结果数组中
    result.push(roomString)
  }

  return result
}
const countDownTime = () => {
  if (diff.value <= 0) {
    showTime.value = '剩余00:00 待支付'
    clearInterval(timeInterval)
    emit('countDownTimeEnd', props.itemIndex, Status.Cancel, 'hotel')
  } else {
    timeInterval = setInterval(() => cycleTime(), 1000)
    // timeInterval = setInterval(() => {
    //   diff.value -= 1
    //   if (diff.value <= 0) {
    //     showTime.value = '剩余00:00 待支付'
    //     clearInterval(timeInterval)
    //     emit('countDownTimeEnd', props.itemIndex, Status.Cancel, 'hotel')
    //   } else {
    //     showTime.value = `剩余${dayjs.unix(diff.value).format('mm:ss')} 待支付`
    //   }
    // }, 1000)
  }
}

const cycleTime = () => {
  diff.value -= 1
  if (diff.value <= 0) {
    showTime.value = '剩余00:00 待支付'
    clearInterval(timeInterval)
    emit('countDownTimeEnd', props.itemIndex, Status.Cancel, 'hotel')
  } else {
    showTime.value = `剩余${dayjs.unix(diff.value).format('mm:ss')} 待支付`
  }
}
const toOrderDetail = (orderId: string) => {
  useSysStore().isRefreshRp = true

  navigateTo('/pages/order-details-hotel/index', {
    orderId: props.orderItem?.id,
    isRetainCurrentPage: true,
  })
}
// const cancelObj = computed(() => {
//   const rpObj = props.orderItem.value?.hotelRatePlanInfo?.ratePlans?.length
//     ? props.orderItem.value?.hotelRatePlanInfo?.ratePlans[0]
//     : { isCancel: 1 }
//   return rpObj
// })
const toHotelDetail = () => {
  // 检查离店日期是否在今天之前
  const today = dayjs().startOf('day')
  const departureDate = dayjs(useSearchStore().hotelDateRange.departureDate).startOf('day')

  if (departureDate.isBefore(today)) {
    toast.error('离店日期不能在今天之前，已自动更新')

    // 如果离店日期在今天之前，更新日期
    useSearchStore().hotelDateRange.arrivalDate = dayjs().format('YYYY-MM-DD')
    useSearchStore().hotelDateRange.departureDate = dayjs().add(1, 'day').format('YYYY-MM-DD')

    useSysStore().isRefreshRp = true
    navigateTo('/pages-sub/hotel/hotel-detail/index', {
      hotelId: props.orderItem.hotelId,
    })
    return
  }

  useSysStore().isRefreshRp = true
  navigateTo('/pages-sub/hotel/hotel-detail/index', {
    hotelId: props.orderItem.hotelId,
  })
}
// 取消预订
const cancelOrder = () => {
  props.orderItem.type = 'hotel'
  emit('onCancelOrder', props.orderItem)
}
const onAgain = () => {
  // 再次预订
  toHotelDetail()
}

const toPay = () => {
  // 去支付
  // overlayShow.value = true
  uni.showLoading({
    title: '支付连接中...',
  })

  ContinuePay({ orderId: props.orderItem?.id })
    .then((res) => {
      uni.requestPayment({
        ...res.data,
        package: res.data?.dataPackage,
        success: (res) => {
          toast.show({
            msg: '支付成功',
            opened: () => {
              emit('orderStatusChange')
            },
          })
        },
        fail: () => {
          toast.show({
            msg: '支付失败',
            opened: () => {},
          })
        },
        finally: () => {
          // overlayShow.value = false
          uni.hideLoading()
        },
      } as any)
    })
    .finally(() => {
      uni.hideLoading()
    })
}
onMounted(() => {
  if (props.orderItem?.status === Status.Paying) {
    // 倒计时
    diff.value = dayjs(props.orderItem.createTime).add(15, 'minute').diff(now, 'second')
    // diff.value = dayjs().add(20, 'second').diff(now, 'second')
    cycleTime()

    countDownTime()
  }
})
onUnmounted(() => {
  clearInterval(timeInterval)
})
</script>

<style lang="scss" scoped>
.pending-pay-bg {
  background: linear-gradient(to left, rgba(255, 66, 34, 0.1) 0%, rgba(255, 255, 255, 0.1) 100%);
}
.tag-btn-img {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 42rpx;
  padding: 2rpx 16rpx;
  font-size: 22rpx;
  color: #ff7535;
  background: rgba(255, 117, 53, 0.05);
  border: 1px solid #ff7535;
  border-radius: 8rpx;
}
.tag-btn-fail {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 42rpx;
  padding: 2rpx 16rpx;
  font-size: 22rpx;
  color: #ff4222;
  background: rgba(255, 117, 53, 0.05);
  border: 1px solid #ff4222;
  border-radius: 8rpx;
}
.tag-btn-success {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 42rpx;
  padding: 2rpx 16rpx;
  font-size: 22rpx;
  color: #999a9f;
  border: 1px solid #999a9f;
  border-radius: 8rpx;
}
.tag-box {
  position: absolute;
  top: -26rpx;
  right: -28rpx;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 400rpx;
  height: 88rpx;
  padding-right: 120rpx;
  background: linear-gradient(270deg, rgba(255, 117, 53, 0.1) 0%, rgba(255, 255, 255, 0.1) 100%);
}
</style>
