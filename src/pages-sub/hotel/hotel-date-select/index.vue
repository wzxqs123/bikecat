<!--
 * @Author: Czy
 * @Date: 2024-10-18 17:55:51
 * @FilePath: /museum-wechat/src/pages-sub/hotel/hotel-date-select/index.vue
 *  
-->
<route lang="json5" type="page">
{
  style: { navigationBarTitleText: '日期选择' },
}
</route>

<template>
  <wd-calendar-view
    :show-panel-title="false"
    type="daterange"
    allow-same-day
    :min-date="dayjs().valueOf()"
    :formatter="formatter"
    v-model="calendarValue"
    @change="handleChange"
    :max-range="90"
  />
</template>

<script lang="ts" setup>
import dayjs from 'dayjs'
import { useSearchStore } from '@/store'
import { GetHotelDetail } from '@/service/hotel/hotel'
const { setHotelDateRange } = useSearchStore()
const query = defineProps<{
  hotelId?: string
}>()
const calendarValue = ref([])
const priceDateList = ref([])
const formatter = ref()
function handleChange({ value }) {
  if (value[1]) {
    if (dayjs(value[0]).isSame(dayjs(value[1]), 'day')) {
      return uni.showToast({
        icon: 'none',
        title: '不可选择同一日期',
      })
    }
    setHotelDateRange({
      arrivalDate: dayjs(value[0]).format('YYYY-MM-DD'),
      departureDate: dayjs(value[1]).format('YYYY-MM-DD'),
    })
    uni.navigateBack()
  }
}

onLoad(() => {
  const { hotelDateRange } = useSearchStore()
  const { arrivalDate, departureDate } = hotelDateRange || {}
  calendarValue.value = [dayjs(arrivalDate).valueOf(), dayjs(departureDate).valueOf()]
  if (query?.hotelId) {
    GetHotelDetail({
      hotelIds: query.hotelId,
      arrivalDate: dayjs().format('YYYY-MM-DD'),
      departureDate: dayjs().add(1, 'month').format('YYYY-MM-DD'),
    }).then((res) => {
      priceDateList.value = res?.data?.rooms?.[0]?.ratePlans?.[0]?.nightlyRates?.map((item) => {
        return {
          date: dayjs(item.date).format('YYYY-MM-DD'),
          price: item.member,
        }
      })
      formatter.value = (day) => {
        const date = new Date(day.date)
        const now = new Date()

        const year = date.getFullYear()
        const month = date.getMonth()
        const da = date.getDate()
        const nowYear = now.getFullYear()
        const nowMonth = now.getMonth()
        const nowDa = now.getDate()

        const dayjsDate = dayjs(day.date).format('YYYY-MM-DD')
        const findItem = priceDateList.value.find((item) => item.date === dayjsDate)

        if (findItem) {
          day.bottomInfo = `￥${findItem.price}`
        }

        if (year === nowYear && month === nowMonth && da === nowDa) {
          day.topInfo = '今天'
        }

        if (day.type === 'start') {
          day.bottomInfo = '开始'
        }

        if (day.type === 'end') {
          day.bottomInfo = '结束'
        }

        if (day.type === 'same') {
          day.bottomInfo = '开始/结束'
        }

        return day
      }
    })
  }
})
</script>

<style lang="scss" scoped>
:deep(.wd-calendar-view) {
  height: 100vh;
  .wd-month-panel {
    display: flex;
    flex-direction: column;
    height: 100%;
  }
}
</style>
