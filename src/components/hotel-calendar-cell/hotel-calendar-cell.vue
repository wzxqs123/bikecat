<template>
  <!-- <Teleport :disabled="false" to="body"> -->
  <view @touchmove.stop.prevent>
    <view
      @click="goToSelectDate"
      class="flex justify-between items-center"
      v-if="props.type === 'cell'"
    >
      <view class="flex items-center gap-[42rpx]">
        <view class="flex flex-col">
          <view class="text-[24rpx] leading-[45rpx] text-[#888] hm-medium">入住日期</view>
          <view class="flex items-baseline gap-x-[6rpx]">
            <view class="flex items-baseline hm-medium font-700 leading-[45rpx] text-[34rpx]">
              <text>{{ startMM }}</text>
              <text>月</text>
              <text>{{ startDD }}</text>
              <text>日</text>
            </view>
            <view class="text-[#555] text-[24rpx] leading-[45rpx]">{{ startCN }}</view>
          </view>
        </view>
        <view class="w-[26rpx] h-[2px] bg-[#BFBFBF]"></view>
        <view class="flex flex-col">
          <view class="text-[24rpx] leading-[45rpx] text-[#888] hm-medium">离店日期</view>
          <view class="flex items-baseline gap-x-[6rpx]">
            <view class="flex items-baseline hm-medium font-700 leading-[45rpx] text-[34rpx]">
              <text>{{ endMM }}</text>
              <text>月</text>
              <text>{{ endDD }}</text>
              <text>日</text>
            </view>
            <view class="text-[#555] text-[24rpx] leading-[45rpx]">{{ endCN }}</view>
          </view>
        </view>
      </view>

      <view class="shrink-0 text-[24rpx] leading-[45rpx] hm-medium">共{{ cacheDayNum }}晚</view>
    </view>

    <view class="px-[26rpx]" v-if="props.type === 'col'" @click="goToSelectDate">
      <view class="flex items-center">
        <text class="text-[#9E9E9E] text-[22rpx] leading-[32rpx] mr-[10rpx]">住</text>
        <text class="text-[#2F2F2F] text-[24rpx] leading-[32rpx] whitespace-nowrap hm-medium-500">
          {{ startMM }}-{{ startDD }}
        </text>
      </view>
      <view class="relative flex items-center pr-[24rpx]">
        <text class="text-[#9E9E9E] text-[22rpx] leading-[32rpx] mr-[10rpx]">离</text>
        <text class="text-[#2F2F2F] text-[24rpx] leading-[32rpx] whitespace-nowrap hm-medium-500">
          {{ endMM }}-{{ endDD }}
        </text>
        <!-- 图标 -->
        <!-- <view class="absolute right-0 bottom-[6rpx] w-[14rpx] h-[14rpx] r-b-icon"></view> -->
      </view>
    </view>

    <slot></slot>

    <wd-calendar
      ref="calendarRef"
      type="daterange"
      title="选择入住离店日期"
      v-model="dateRangeValue"
      @confirm="handleDateConfirm"
      @change="handleDateChange"
      @cancel="closeDate"
      :min-date="dayjs().valueOf()"
      :max-date="dayjs().add(90, 'day').valueOf()"
      :z-index="9999"
      :max-range="90"
      :formatter="formatter"
      immediate-change
      :confirmText="`确定${dayNum ? ' ' + dayNum + '晚' : ''}`"
      :show-confirm="false"
      bottomText=""
    >
      <view></view>
      <!-- <template #bottom>
        <view
          class="px-[24rpx] py-[30rpx] flex items-center justify-between"
          style="box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.16)"
        >
          <view>
            <text class="text-[#888888] text-[20rpx]">入住日期</text>
            <view class="text-[#222222] text-[30rpx] font-500">
              {{ startMM }}月{{ startDD }}日
              <text class="text-[#555555] text-[20rpx]">{{ startCN }}</text>
            </view>
          </view>
          <view
            class="px-[20rpx] border-[#F0EFF4] lh-[38rpx.] border-[2rpx] border-solid text-[20rpx] text-[#555555] font-bold rounded-full"
          >
            {{ `共${cacheDayNum}晚` }}
          </view>
          <view>
            <text class="text-[#888888] text-[20rpx]">离店日期</text>
            <view class="text-[#222222] text-[30rpx] font-500">
              {{ endMM }}月{{ endDD }}日
              <text class="text-[#555555] text-[20rpx]">{{ endCN }}</text>
            </view>
          </view>
        </view>
      </template> -->
    </wd-calendar>
  </view>
  <!-- :formatter="formatter" -->
  <!-- </Teleport> -->
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { navigateTo } from '@/utils/navigateTo'
import { useSearchStore, useSysStore } from '@/store'
import { WEEK_TEXT_MAP } from '@/utils/constants'
import isToday from 'dayjs/plugin/isToday'

import calendarConverter from 'js-calendar-converter'
// defineOptions({
//   options: {
//     styleIsolation: 'shared',
//   },
// })
const festival = ref(calendarConverter.festival)
dayjs.extend(isToday)
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

const props = defineProps<{ type?: string }>()
const emit = defineEmits(['handleDateConfirm'])
const startMM = ref<string>('')
const startDD = ref<string>('')
const startCN = ref<string>('')
const endMM = ref<string>('')
const endDD = ref<string>('')
const endCN = ref<string>('')
// 日期范围选择
const calendarRef = ref()
const dateRangeValue = ref<number[]>([dayjs().valueOf(), dayjs().add(1, 'day').valueOf()])
const goToSelectDate = () => {
  // navigateTo('/pages-sub/hotel-date-select/index', {
  //   hotelId: props.hotelId,
  // })
  useSysStore().isShowTabbar = false
  calendarRef.value?.open()
  if (cacheDayNum?.value) {
    dayNum.value = cacheDayNum.value
  }
}
// const { hotelDateRange } = useSearchStore()

// const { arrivalDate, departureDate } = hotelDateRange
const handleDateConfirm = (params) => {
  // 验证日期值有效性
  if (!params?.value || !params.value[0] || !params.value[1]) {
    console.error('日期选择无效', params)
    return
  }

  const beginDate = dayjs(params.value[0]).format('YYYY-MM-DD')
  const endDate = dayjs(params.value[1]).format('YYYY-MM-DD')

  useSearchStore().hotelDateRange = {
    arrivalDate: beginDate,
    departureDate: endDate,
  }

  useSysStore().isShowTabbar = true
  emit('handleDateConfirm')
}
const initTime = () => {
  let { arrivalDate, departureDate } = useSearchStore().hotelDateRange

  // 如果 arrivalDate 是今天之前的日期，则重置为今天和明天
  const today = dayjs().startOf('day')
  if (dayjs(arrivalDate).startOf('day').isBefore(today)) {
    arrivalDate = dayjs().format('YYYY-MM-DD')
    departureDate = dayjs().add(1, 'day').format('YYYY-MM-DD')
    useSearchStore().hotelDateRange = {
      arrivalDate,
      departureDate,
    }
  }

  dateRangeValue.value = [dayjs(arrivalDate).valueOf(), dayjs(departureDate).valueOf()]
  const startTimeIsToday = dayjs(arrivalDate).isToday()
  const startTimeIsTomorrow = dayjs(dayjs(arrivalDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )
  const endTimeIsTomorrow = dayjs(dayjs(departureDate).format('YYYY-MM-DD')).isSame(
    dayjs(dayjs().add(1, 'day').format('YYYY-MM-DD')),
  )
  // console.log('arrivalDate', arrivalDate)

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

onMounted(() => {})
const formatter = (day) => {
  const date = new Date(day.date)
  const now = new Date()

  const year = date.getFullYear()
  const month = date.getMonth()
  const da = date.getDate()
  const nowYear = now.getFullYear()
  const nowMonth = now.getMonth()
  const nowDa = now.getDate()
  day.bottomColor = '#999A9F'
  if (year === nowYear && month === nowMonth && da === nowDa) {
    day.topInfo = '今天'
  }
  if (year === nowYear && month === nowMonth && da - nowDa === 1) {
    day.topInfo = '明天'
  }

  // day.bottomInfo = calendarConverter.solar2lunar(year, month, da).IDayCn

  // if () {
  //   day.bottomInfo = '结束'
  // }
  if (festival.value[`${month + 1}-${da}`]) {
    day.bottomInfo = festival.value[`${month + 1}-${da}`]?.title
  }

  if (day.type === 'start') {
    day.bottomInfo = '开始'
    day.bottomColor = '#fff'
  }

  if (day.type === 'end') {
    day.bottomInfo = '结束'
    day.bottomColor = '#fff'
  }

  if (day.type === 'same') {
    day.bottomInfo = '开始/结束'
    day.bottomColor = '#fff'
  }

  return day
}
const closeDate = () => {
  useSysStore().isShowTabbar = true
}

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
const dayNum = ref(0)
const handleDateChange = (day: any) => {
  if (day.value[0] && day.value[1]) {
    dayNum.value = dayjs(day.value[1]).diff(dayjs(day.value[0]).startOf('day'), 'day')
  } else {
    dayNum.value = 0
  }
}
defineExpose({
  goToSelectDate,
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
:deep(.wd-month-panel__week) {
  &:first-of-type,
  &:last-of-type {
    color: #00d7e5 !important;
  }
}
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

.r-b-icon {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/arrow-right-bottom.png') 0 0 no-repeat;
  background-size: contain;
}
</style>
