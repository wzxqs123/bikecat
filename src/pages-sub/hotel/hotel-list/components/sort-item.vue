<template>
  <view class="pt-[20rpx] px-[30rpx]">
    <view
      v-for="(item, index) in sortList"
      :key="'sort' + index"
      class="flex justify-between items-center box-border h-[90rpx] border-t border-t-solid border-[#F3F4F8]"
      @tap="onSelSort(item)"
    >
      <view
        class="text-[26rpx] leading-[42rpx]"
        :class="props.sort === item.id ? 'text-[#00D7E5] hm-medium-500' : 'text-[#2F2F2F]'"
      >
        {{ item.name }}
      </view>
      <view class="shrink-0 basis-[28rpx]">
        <wd-icon
          v-if="props.sort === item.id"
          name="check-circle-filled"
          size="28rpx"
          color="#00D7E5"
        ></wd-icon>
      </view>
    </view>
  </view>
</template>
<script lang="ts" setup>
import { SortItemDTO, ELongHotelSortEnumName } from '@/service/hotel/hotel.d'
const props = defineProps<{
  sort: string
}>()
const emit = defineEmits<{
  (e: 'onSort', value: string): void
}>()

const sortList = ref<SortItemDTO[]>([
  {
    id: 'Default',
    name: ELongHotelSortEnumName.Default,
  },
  // {
  //   id: 'StarRankDesc',
  //   name: ELongHotelSortEnumName.StarRankDesc,
  // },
  {
    id: 'RateAsc',
    name: ELongHotelSortEnumName.RateAsc,
  },
  {
    id: 'RateDesc',
    name: ELongHotelSortEnumName.RateDesc,
  },
])
const onSelSort = (val: SortItemDTO) => {
  emit('onSort', val.id)
}
</script>
<style lang="sass" scoped></style>
