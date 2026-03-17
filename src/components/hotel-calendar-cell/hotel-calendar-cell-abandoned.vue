<template>
  <view @click="goToSelectDate" class="flex justify-between">
    <view class="flex items-center">
      <view class="flex items-baseline">
        <text class="text-[44rpx]">{{ startMM }}</text>
        <text class="text-[30rpx]">月</text>
        <text class="text-[44rpx]">{{ startDD }}</text>
        <text class="text-[30rpx]">日</text>
      </view>
      <text class="text-[22rpx] pl-[14rpx]">{{ startCN }}</text>
    </view>

    <view class="total-wrap">
      <view class="total-wrap__line"></view>
      <view class="total-wrap__text">
        共{{
          dayjs(useSearchStore().hotelDateRange.departureDate).diff(
            dayjs(useSearchStore().hotelDateRange.arrivalDate),
            'day',
          )
        }}晚
      </view>
      <view class="total-wrap__line"></view>
    </view>

    <view class="flex items-center">
      <view class="flex items-baseline">
        <text class="text-[44rpx]">{{ endMM }}</text>
        <text class="text-[30rpx]">月</text>
        <text class="text-[44rpx]">{{ endDD }}</text>
        <text class="text-[30rpx]">日</text>
      </view>
      <text class="text-[22rpx] pl-[14rpx]">{{ endCN }}</text>
    </view>
  </view>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore } from '@/store'
import { WEEK_TEXT_MAP } from '@/utils/constants'
import isToday from 'dayjs/plugin/isToday'
dayjs.extend(isToday)

const props = defineProps<{ hotelId?: string }>()
const startMM = ref<string>('')
const startDD = ref<string>('')
const startCN = ref<string>('')
const endMM = ref<string>('')
const endDD = ref<string>('')
const endCN = ref<string>('')

const goToSelectDate = () => {
  navigateTo('/pages-sub/hotel/hotel-date-select/index', {
    hotelId: props.hotelId,
  })
}
// const { hotelDateRange } = useSearchStore()

// const { arrivalDate, departureDate } = hotelDateRange

const initTime = () => {
  const { arrivalDate, departureDate } = useSearchStore().hotelDateRange

  const startTimeIsToday = dayjs(arrivalDate).isToday()
  const startTimeIsTomorrow = dayjs(dayjs(arrivalDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )
  const endTimeIsTomorrow = dayjs(dayjs(departureDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )

  startMM.value = dayjs(arrivalDate).format('MM')
  startDD.value = dayjs(arrivalDate).format('DD')
  startCN.value = startTimeIsToday
    ? '今天'
    : startTimeIsTomorrow
      ? '明天'
      : WEEK_TEXT_MAP[dayjs(arrivalDate).day()]
  endMM.value = dayjs(departureDate).format('MM')
  endDD.value = dayjs(departureDate).format('DD')
  endCN.value = endTimeIsTomorrow ? '明天' : WEEK_TEXT_MAP[dayjs(departureDate).day()]
}
onMounted(() => {
  // initTime()
})

watch(
  () => [
    useSearchStore().hotelDateRange?.arrivalDate,
    useSearchStore().hotelDateRange?.departureDate,
  ],
  () => {
    initTime()
  },
  {
    deep: true,
    immediate: true,
  },
)
</script>

<style lang="scss" scoped>
.bg-linear-gradient {
  background: linear-gradient(180deg, #ffffff 0%, #f8f8f8 100%);
}
.total-wrap {
  display: flex;
  align-items: center;
  .total-wrap__text {
    padding: 4rpx 16rpx;
    font-size: 24rpx;
    border: 2rpx solid #333333;
    border-radius: 40rpx;
  }
  .total-wrap__line {
    width: 10rpx;
    height: 2rpx;
    background-color: #333333;
  }
}
</style>
