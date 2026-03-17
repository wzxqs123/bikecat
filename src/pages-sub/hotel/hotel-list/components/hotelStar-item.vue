<template>
  <view class="pt-[40rpx] box-border !z-99">
    <view class="px-[30rpx] pb-[20rpx]">
      <!-- 价格 -->
      <view class="hm-medium-500 text-[30rpx] leading-[36rpx] text-[#2F2F2F] flex items-center">
        价格
        <text class="text-[#00D7E5] text-[24rpx] ml-[20rpx]">{{ showText }}</text>
      </view>

      <view class="flex items-center justify-between text-[#767676] text-[20rpx] mx-[2rpx]">
        <text>¥0</text>
        <text>¥1000以上</text>
      </view>

      <view class="ml-[10rpx] mr-[10rpx] mb-[20rpx]">
        <!-- <wd-slider hide-min-max v-model="priceArr" :min="0" :max="1000" :step="10" /> -->
        <!-- <xz-slider-range v-model="priceArr" :min="0" :max="1000" /> -->

        <kw-slider
          barHeight="5"
          activeColor="#00D7E5"
          labelColor="#B2B2B2"
          tipBackgroundColor="#00D7E5"
          tipColor="#fff"
          v-model="priceArr"
          :min="0"
          :max="1050"
          :step="50"
          customBlock
          :showLabel="false"
          @changing="changePrice"
          v-if="showPrice"
        >
          <template #minBlock>
            <view class="slider-block">
              <view class="slider-block-icon" v-for="(item, index) in 3" :key="index"></view>
            </view>
          </template>
          <template #maxBlock>
            <view class="slider-block">
              <view class="slider-block-icon" v-for="(item, index) in 3" :key="index"></view>
            </view>
          </template>
        </kw-slider>
      </view>
      <!-- 价格快捷选择 -->
      <view class="flex flex-wrap gap-x-[15rpx] gap-y-[20rpx] mb-[20rpx]">
        <view
          v-for="(item, index) in priceList"
          :key="'priceList' + index"
          class="box-border flex justify-center items-center w-[220rpx] h-[90rpx] text-[26rpx] text-center rounded-[10rpx]"
          :class="
            item.id == selPriceId
              ? 'border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)] text-[#00D7E5] hm-medium-500'
              : 'bg-[#F3F4F8] text-[#2F2F2F]'
          "
          @tap="selPriceItemId(item)"
        >
          {{ item.name }}
        </view>
      </view>

      <!-- 酒店星级 -->
      <view class="flex justify-between items-center mb-[30rpx]">
        <view class="hm-medium-500 text-[30rpx] leading-[36rpx] text-[#2F2F2F]">酒店星级</view>
        <view class="flex items-center">
          <!-- 星级说明 -->
          <StarDescribe></StarDescribe>
          <wd-icon
            name="arrow-right"
            size="26rpx"
            color="#999A9F"
            custom-class="ml-[10rpx]"
          ></wd-icon>
        </view>
      </view>
      <view class="flex flex-wrap gap-x-[15rpx] gap-y-[20rpx]">
        <view
          v-for="(item, index) in starList.subHotelFilterInfos"
          :key="'starList' + index"
          class="box-border flex justify-center items-center w-[220rpx] h-[90rpx] text-[26rpx] text-center rounded-[10rpx]"
          :class="
            isSelItem(item.id)
              ? 'border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)] text-[#00D7E5] hm-medium-500'
              : 'bg-[#F3F4F8] text-[#2F2F2F]'
          "
          @tap="selItemId(item)"
        >
          {{ item.nameCn }}
        </view>
      </view>
    </view>
    <view class="px-[30rpx] py-[20rpx] text-[32rpx] flex gap-[30rpx] btn-shadow">
      <view
        class="h-[88rpx] leading-[88rpx] rounded-full border border-[#C7C7C7] border-solid box-border flex-1 text-center"
        @tap="onReset"
      >
        重置
      </view>
      <view
        class="h-[88rpx] leading-[88rpx] rounded-full text-white bg-gradient-to-r from-[#FF7E15] to-[#FF5D15] flex-1 text-center"
        @tap="onConfirm"
      >
        查看
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { ELongHotelFilterDTO, FilterList } from '@/service/hotel/hotel.d'
import StarDescribe from '@/components/star-describe/star-describe.vue'
const props = defineProps<{
  filterInfoList: ELongHotelFilterDTO[]
  outerFilterList: FilterList[]
  priceObj: { lowRate: number; highRate: number }
}>()
const emit = defineEmits(['onConfirmStar'])
const starList = ref<ELongHotelFilterDTO>({
  nameCn: '星级',
  typeId: '1008',
  id: '4',
  selectMode: true, // 是否多选
  subHotelFilterInfos: [], // 子项列表
})

const showText = computed(() => {
  if (priceArr.value[0] == 1050) {
    return '¥1100以上'
  } else if (priceArr.value[1] == 1050) {
    return `¥${priceArr.value[0]}以上`
  } else {
    return `¥${priceArr.value[0]} - ${priceArr.value[1]}`
  }
})

const filterList = ref<FilterList[]>([])
const selPriceId = ref(null)
const priceArr = ref<number[]>([0, 1050])
// const priceArr = ref<number[]>([0, 550])

const priceList = [
  { id: 0, name: '¥150以下' },
  { id: 1, name: '¥150-¥300' },
  { id: 2, name: '¥300-¥450' },
  { id: 3, name: '¥450-¥600' },
  { id: 4, name: '¥600-¥1000' },
  { id: 5, name: '¥1000以上' },
]
const isSelItem = (id: string) => {
  let isSel = false

  const filterListIds = filterList.value.map((item) => item.filterId)

  if (filterListIds.includes(id)) {
    isSel = true
  }
  return isSel
}
const changePrice = (value) => {
  selPriceId.value = null
}
const selItemId = (listItem: ELongHotelFilterDTO) => {
  // 多选
  const filterIds = filterList.value?.map((item) => item.filterId)

  const filterIdIndex = filterIds.indexOf(listItem.id)
  if (filterIdIndex != -1) {
    filterList.value.splice(filterIdIndex, 1)
  } else {
    filterList.value.push({
      filterId: listItem.id,
      filterType: listItem.typeId,
    })
  }
}

const selPriceItemId = (listItem: any) => {
  // if (!selPriceId.value) {
  //   showPrice.value = false
  //   setTimeout(() => {
  //     showPrice.value = true
  //   }, 0)
  // }
  selPriceId.value = listItem.id
  if (listItem.id == 0) {
    priceArr.value = [0, 150]
  } else if (listItem.id == 1) {
    priceArr.value = [150, 300]
  } else if (listItem.id == 2) {
    priceArr.value = [300, 450]
  } else if (listItem.id == 3) {
    priceArr.value = [450, 600]
  } else if (listItem.id == 4) {
    priceArr.value = [600, 1000]
  } else if (listItem.id == 5) {
    priceArr.value = [1000, 1050]
  }
}

const onReset = () => {
  setTimeout(() => {
    selPriceId.value = null
    priceArr.value = [0, 1050]
    filterList.value = []
  }, 300)
}
const onConfirm = () => {
  emit('onConfirmStar', filterList.value, priceArr.value)
}
const showPrice = ref(true)
const switchPrice = () => {
  if (priceArr.value[0] == 0 && priceArr.value[1] == 150) {
    selPriceId.value = 0
  } else if (priceArr.value[0] == 150 && priceArr.value[1] == 300) {
    selPriceId.value = 1
  } else if (priceArr.value[0] == 300 && priceArr.value[1] == 450) {
    selPriceId.value = 2
  } else if (priceArr.value[0] == 450 && priceArr.value[1] == 600) {
    selPriceId.value = 3
  } else if (priceArr.value[0] == 600 && priceArr.value[1] == 1000) {
    selPriceId.value = 4
  } else if (priceArr.value[0] == 1000 && priceArr.value[1] == 1050) {
    selPriceId.value = 5
  } else {
    selPriceId.value = null
  }
}
const init = () => {
  const outerLists = JSON.parse(JSON.stringify(props.outerFilterList))
  filterList.value = []

  outerLists?.forEach((item) => {
    if (item.filterType === starList.value.typeId) {
      filterList.value.push(item)
    }
  })

  priceArr.value[0] = props.priceObj?.lowRate || 0

  priceArr.value[1] = props.priceObj?.highRate || 1050
  switchPrice()
  // priceList.find((item) => {item.id ==})
}
watch(
  () => props.filterInfoList,
  (val) => {
    if (val?.length !== 0) {
      val?.forEach((filterItem) => {
        if (filterItem?.id == starList.value?.id) {
          starList.value.subHotelFilterInfos = filterItem.subHotelFilterInfos
        }
      })
    } else {
      starList.value.subHotelFilterInfos = []
    }
    init()
  },
  {
    immediate: true,
  },
)

defineExpose({
  init,
  onReset,
})
</script>
<style lang="scss" scoped>
.btn-shadow {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}

.slider-block {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 48rpx;
  height: 48rpx;
  background: #ffffff;
  background-color: #fff;
  border: 1px solid #999a9f;
  border-radius: 90rpx 90rpx 90rpx 90rpx;
  box-shadow: 0rpx 4rpx 10rpx 0rpx #d8d8d8;
  .slider-block-icon {
    width: 2rpx;
    height: 18rpx;
    margin: 0 2rpx;
    background-color: #999a9f;
  }
}
</style>
