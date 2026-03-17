<template>
  <wd-popup v-model="show" position="bottom" :z-index="999" @close="handleClose">
    <view class="bg-[#fff] rounded-t-[24rpx] pb-[env(safe-area-inset-bottom)]">
      <!-- 头部 -->
      <view class="relative px-[30rpx] pt-[40rpx] pb-[30rpx] text-center">
        <view
          class="absolute top-[30rpx] right-[30rpx] w-[60rpx] h-[60rpx] flex items-center justify-center"
          @click="handleClose"
        >
          <wd-icon name="close" size="40rpx" color="#2F2F2F" />
        </view>
        <view class="text-[36rpx] font-500 leading-[50rpx] text-[#2F2F2F] mb-[16rpx]">
          选择入住时段
        </view>
        <view class="text-[28rpx] leading-[40rpx] text-[#999A9F]">
          {{ formatTimeRange(startTime, endTime) }}可住，钟点房价格按住{{ stayTime }}小时计算
        </view>
      </view>

      <!-- 时间列表 -->
      <view class="max-h-[800rpx] px-[30rpx] pb-[30rpx] overflow-y-auto">
        <view
          v-for="(slot, index) in timeSlots"
          :key="index"
          class="relative flex items-center justify-between w-full py-[30rpx] border-b-[1px] border-[#F3F4F8] last:border-b-0"
          @click="handleSelect(index)"
        >
          <view class="flex items-center">
            <view
              class="mr-[20rpx] text-[32rpx] leading-[45rpx]"
              :class="selectedIndex === index ? 'text-[#00D7E5] font-500' : 'text-[#2F2F2F]'"
            >
              {{ slot.label }}
            </view>
            <view
              class="text-[28rpx] leading-[40rpx]"
              :class="selectedIndex === index ? 'text-[#00D7E5]' : 'text-[#999A9F]'"
            >
              连住{{ slot.durationText }}
            </view>
          </view>

          <wd-icon v-if="selectedIndex === index" name="check" size="40rpx" color="#00D7E5" />
        </view>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'

interface TimeSlot {
  startTime: string
  endTime: string
  duration: number
  label: string
  durationText: string
}

interface SelectedSlot {
  earliestLiveTime?: string
  latestLiveTime?: string
  stayTime?: string | number
  startTime?: string
  endTime?: string
  duration?: number
}

interface Props {
  modelValue: boolean
  startTime: string | number // 格式: 'HH:mm' 或 '8' 或 8
  endTime: string | number // 格式: 'HH:mm' 或 '21' 或 21
  stayTime: number // 可连续几小时
  selectedSlot?: SelectedSlot | null // 已选中的时间段，支持 hourRoomForm 格式
  selectedDate?: string // 选择的日期，格式: 'YYYY-MM-DD'
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: false,
  startTime: '8',
  endTime: '21',
  stayTime: 4,
  selectedSlot: null,
  selectedDate: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  confirm: [slot: TimeSlot]
}>()

const show = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val),
})

const selectedIndex = ref<number>(-1)
const timeSlots = ref<TimeSlot[]>([])

// 解析时间字符串，支持 '8' 或 '08:00' 格式
const parseTime = (time: string | number) => {
  const timeStr = String(time)
  if (timeStr.includes(':')) {
    return timeStr
  }
  const hour = parseInt(timeStr)
  return `${hour.toString().padStart(2, '0')}:00`
}

// 格式化时间范围显示
const formatTimeRange = (start: string | number, end: string | number) => {
  return `${parseTime(start)}-${parseTime(end)}`
}

// 向上取半小时（往后取整）
const roundUpToHalfHour = (time: dayjs.Dayjs) => {
  const minute = time.minute()
  if (minute === 0) {
    return time.second(0)
  } else if (minute <= 30) {
    return time.minute(30).second(0)
  } else {
    return time.add(1, 'hour').minute(0).second(0)
  }
}

// 判断选择的日期是否为当天
const isToday = () => {
  if (!props.selectedDate) return true // 默认当天
  return dayjs(props.selectedDate).isSame(dayjs(), 'day')
}

// 生成时间段选项
const generateTimeSlots = () => {
  const slots: TimeSlot[] = []
  const now = dayjs()

  // 解析开始和结束时间
  const startTimeStr = parseTime(props.startTime)
  const endTimeStr = parseTime(props.endTime)
  const [startHour, startMinute] = startTimeStr.split(':').map(Number)
  const [endHour, endMinute] = endTimeStr.split(':').map(Number)

  const startLimit = now.hour(startHour).minute(startMinute).second(0)
  const endLimit = now.hour(endHour).minute(endMinute).second(0)

  let currentStart: dayjs.Dayjs

  if (isToday()) {
    // 当天：当前时间向上取半小时作为第一个选项的开始时间
    currentStart = roundUpToHalfHour(now)
    // 如果当前时间早于开始时间，使用开始时间
    if (currentStart.isBefore(startLimit)) {
      currentStart = startLimit
    }
  } else {
    // 非当天：直接使用钟点房的开始时间
    currentStart = startLimit
  }

  // 可尝试的时长列表（小时），从 stayTime 开始，以 0.5 小时递减
  const durations: number[] = []
  for (let d = props.stayTime; d >= 1; d -= 0.5) {
    durations.push(d)
  }

  while (currentStart.isBefore(endLimit)) {
    let added = false

    // 尝试每个时长
    for (const duration of durations) {
      const currentEnd = currentStart.add(duration, 'hour')

      // 如果结束时间不超过限制，添加这个时间段
      if (currentEnd.isBefore(endLimit) || currentEnd.isSame(endLimit)) {
        slots.push({
          startTime: currentStart.format('HH:mm'),
          endTime: currentEnd.format('HH:mm'),
          duration,
          label: `${currentStart.format('HH:mm')}-${currentEnd.format('HH:mm')}`,
          durationText: formatDuration(duration),
        })

        // 下一个时间段从当前开始时间加30分钟开始
        currentStart = currentStart.add(30, 'minute')
        added = true
        break
      }
    }

    // 如果所有时长都无法添加，退出循环
    if (!added) {
      break
    }
  }

  timeSlots.value = slots
}

// 格式化时长显示
const formatDuration = (hours: number) => {
  // 使用 toFixed 避免浮点数精度问题
  const rounded = Math.round(hours * 2) / 2
  if (rounded % 1 === 0) {
    return `${rounded}小时`
  } else {
    return `${rounded}小时`
  }
}

// 选择时间段
const handleSelect = (index: number) => {
  selectedIndex.value = index
  emit('confirm', timeSlots.value[index])
  show.value = false
}

// 关闭弹窗
const handleClose = () => {
  show.value = false
}

// 根据已选中的时间段找到对应的索引
const findSelectedIndex = () => {
  if (!props.selectedSlot) {
    return -1
  }

  // 兼容 hourRoomForm 格式 (earliestLiveTime/latestLiveTime) 和标准格式 (startTime/endTime)
  const selectedStart = props.selectedSlot.earliestLiveTime || props.selectedSlot.startTime
  const selectedEnd = props.selectedSlot.latestLiveTime || props.selectedSlot.endTime

  if (!selectedStart || !selectedEnd) {
    return -1
  }

  return timeSlots.value.findIndex(
    (slot) => slot.startTime === selectedStart && slot.endTime === selectedEnd,
  )
}

// 监听弹窗打开，重新生成时间段
watch(
  () => props.modelValue,
  (val) => {
    if (val) {
      generateTimeSlots()
      // 延迟查找选中项，确保 timeSlots 已生成
      nextTick(() => {
        selectedIndex.value = findSelectedIndex()
      })
    }
  },
  { immediate: true },
)
</script>

<style lang="scss" scoped></style>
