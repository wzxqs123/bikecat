<template>
  <view class="flex flex-col h-[70vh]">
    <view class="flex-auto flex h-0">
      <view class="shrink-0 basis-[188rpx] bg-[#F3F4F8]">
        <scroll-view :scroll-y="true" class="h-full">
          <template v-for="item in categoryList" :key="item.id">
            <view
              v-if="item?.subHotelFilterInfos?.length"
              class="pl-[30rpx] text-[28rpx] h-[100rpx] leading-[100rpx]"
              :class="[categoryId === item.id ? 'bg-white text-[#00D7E5] hm-medium-500' : '']"
              @tap="categoryIdChange(item.id)"
            >
              {{ item.nameCn }}
            </view>
          </template>
        </scroll-view>
      </view>
      <view class="flex-auto bg-[#fff]">
        <scroll-view :scroll-y="true" class="h-full">
          <view class="flex min-h-full px-[30rpx]">
            <template v-if="categorySelList[0].subHotelFilterInfos?.[0]?.hasSubNode">
              <view class="shrink-0 basis-[133rpx] mr-[24rpx]">
                <view
                  v-for="(selListItem, selListIndex) in categorySelList[0]?.subHotelFilterInfos"
                  class="box-border h-[100rpx] pt-[24rpx] text-[28rpx] border-t border-t-solid border-t-[#F3F4F8] leading-[42rpx] truncate"
                  :class="categorySubNodeId == selListItem.id ? 'text-[#00D7E5]' : 'text-[#2F2F2F]'"
                  :key="'subNode' + selListIndex"
                  @tap="categorySubNodeId = selListItem.id"
                >
                  {{ selListItem?.nameCn }}
                </view>
              </view>
              <view
                class="flex-auto box-border min-h-full pl-[30rpx] border-l border-l-solid border-l-[#F3F4F8]"
              >
                <view
                  v-for="(subNodeListItem, subNodeListIndex) in subNodeList"
                  :key="'subNodeList' + subNodeListIndex"
                  class="box-border flex items-center justify-between w-full min-h-[100rpx] border-t border-t-solid border-t-[#F3F4F8]"
                  @tap="selItemId(subNodeListItem)"
                >
                  <view class="flex-auto">
                    <view
                      class="text-[28rpx]"
                      :class="
                        isSelItem(subNodeListItem?.id, subNodeList)
                          ? 'text-[#00D7E5] hm-medium-500'
                          : 'text-[#2F2F2F]'
                      "
                    >
                      {{ subNodeListItem?.nameCn || '-' }}
                    </view>
                    <view
                      v-if="subNodeListItem?.userDistribution"
                      class="text-[#767675] text-[22rpx]"
                    >
                      {{ subNodeListItem.userDistribution }}
                    </view>
                  </view>
                  <view class="shrink-0 basis-[28rpx]">
                    <wd-icon
                      v-if="isSelItem(subNodeListItem?.id, subNodeList)"
                      name="check-circle-filled"
                      size="28rpx"
                      color="#00D7E5"
                    ></wd-icon>
                  </view>
                </view>
              </view>
            </template>
            <view v-else class="flex-auto box-border min-h-full">
              <view
                v-for="(subNodeListItem, subNodeListIndex) in categorySelList[0]
                  ?.subHotelFilterInfos"
                :key="'subNodeList' + subNodeListIndex"
                class="box-border flex items-center justify-between w-full min-h-[100rpx] border-t border-t-solid border-t-[#F3F4F8]"
                @tap="selItemId(subNodeListItem)"
              >
                <view class="flex-auto">
                  <view
                    class="text-[28rpx]"
                    :class="
                      isSelItem(subNodeListItem?.id, categorySelList[0]?.subHotelFilterInfos)
                        ? 'text-[#00D7E5] hm-medium-500'
                        : 'text-[#2F2F2F]'
                    "
                  >
                    {{ subNodeListItem?.nameCn || '-' }}
                  </view>
                  <view
                    v-if="subNodeListItem?.userDistribution"
                    class="text-[#767675] text-[22rpx]"
                  >
                    {{ subNodeListItem.userDistribution }}
                  </view>
                </view>
                <view class="shrink-0 basis-[28rpx]">
                  <wd-icon
                    v-if="isSelItem(subNodeListItem?.id, categorySelList[0]?.subHotelFilterInfos)"
                    name="check-circle-filled"
                    size="28rpx"
                    color="#00D7E5"
                  ></wd-icon>
                  <view
                    v-if="
                      !isSelItem(subNodeListItem?.id, categorySelList[0]?.subHotelFilterInfos) &&
                      categorySelList[0].selectMode &&
                      subNodeListItem.id != '-1'
                    "
                    class="box-border w-[28rpx] h-[28rpx] border-[2rpx] border-solid border-[#C7C7C7] rounded-full"
                  ></view>
                </view>
              </view>
            </view>
          </view>
        </scroll-view>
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
const props = defineProps<{
  filterInfoList: ELongHotelFilterDTO[]
  hotFilterInfoList: ELongHotelFilterDTO[]
  outerFilterList: FilterList[]
}>()
const emit = defineEmits(['setFilterInfoList', 'onConfirmRegional'])
const categoryList = ref<ELongHotelFilterDTO[]>([
  {
    nameCn: '热门',
    typeId: '1888',
    id: '0',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '行政区',
    typeId: '4',
    id: '7',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '商业区',
    typeId: '5',
    id: '8',
    selectMode: true, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '机场车站',
    typeId: '6',
    id: '9',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '医院',
    typeId: '6',
    id: '13',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '地铁线',
    typeId: '6',
    id: '14',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '大学',
    typeId: '6',
    id: '15',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '景点',
    typeId: '6',
    id: '42',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
  {
    nameCn: '演出场馆',
    typeId: '6',
    id: '38',
    selectMode: false, // 是否多选
    subHotelFilterInfos: [], // 子项列表
  },
])
const categoryId = ref(categoryList.value[0].id)
const categorySubNodeId = ref() // 子项选中id
const categorySelList = computed(() => {
  const list = categoryList.value.filter((item) => item.id === categoryId.value)
  if (list[0]?.subHotelFilterInfos?.[0]?.hasSubNode && !categorySubNodeId.value) {
    categorySubNodeId.value = list[0]?.subHotelFilterInfos[0]?.id
  }
  return list
})
const subNodeList = computed(() => {
  let list = [] as ELongHotelFilterDTO[]
  if (categorySelList.value[0]?.subHotelFilterInfos?.[0]?.hasSubNode) {
    categorySelList.value[0]?.subHotelFilterInfos?.forEach((item) => {
      if (item.id == categorySubNodeId.value) {
        list = item?.subHotelFilterInfos
      }
    })
  }
  return list
})
const filterList = ref<FilterList[]>([])
const categoryIdChange = (id: string) => {
  categoryId.value = id
  categorySubNodeId.value = undefined
}
const isSelItem = (id: string, nodeList: ELongHotelFilterDTO[]) => {
  let isSel = false

  const filterListIds = filterList.value.map((item) => item.filterId)
  const nodeListIds = nodeList.map((item) => String(item.id))
  let hasId = nodeListIds.some((item) => filterListIds.includes(item))
  if (hasId) {
    nodeList.forEach((item) => {
      if (filterListIds.includes(String(item.id)) && String(item.id) === String(id)) {
        isSel = true
      }
    })
  } else if (id === '-1') {
    isSel = true
  }
  return isSel
}
const selItemId = (listItem: ELongHotelFilterDTO) => {
  if (listItem.id === '-1') {
    filterList.value = []
    return
  }
  if (categorySelList.value[0].selectMode) {
    // 多选
    const filterTypeIds = filterList.value?.map((item) => item.filterType)
    const filterIds = filterList.value?.map((item) => item.filterId)
    if (filterTypeIds.includes(listItem.typeId)) {
      // 已存在
      const filterIdIndex = filterIds.indexOf(String(listItem.id))
      if (filterIdIndex != -1) {
        filterList.value.splice(filterIdIndex, 1)
      } else {
        filterList.value.push({
          filterId: String(listItem.id),
          filterType: listItem.typeId,
          filterName: listItem.nameCn,
        })
      }
    } else {
      // 不存在
      filterList.value = [
        {
          filterId: String(listItem.id),
          filterType: listItem.typeId,
          filterName: listItem.nameCn,
        },
      ]
    }
  } else {
    // 单选
    filterList.value = [
      {
        filterId: String(listItem.id),
        filterType: listItem.typeId,
        filterName: listItem.nameCn,
      },
    ]
  }
}
const onReset = () => {
  filterList.value = []
}
const onConfirm = () => {
  emit('onConfirmRegional', filterList.value)
}
watch(
  () => props.filterInfoList,
  (val) => {
    categoryList.value?.forEach((item) => {
      if (val?.length !== 0) {
        val?.forEach((filterItem) => {
          if (filterItem.id == '14' && item.id === filterItem.id) {
            // 地铁线特殊处理
            filterItem?.subHotelFilterInfos?.forEach((subItem, subIndex) => {
              subItem.id = subItem.id + (subIndex + '')
            })
          }
          if (item.id === filterItem.id) {
            item.subHotelFilterInfos = filterItem?.subHotelFilterInfos
          }
        })
      } else {
        item.subHotelFilterInfos = []
      }
    })
    nextTick(() => {
      init()
    })
  },
)
watch(
  () => props.hotFilterInfoList,
  (val) => {
    categoryList.value?.forEach((item) => {
      if (val?.length !== 0) {
        val?.forEach((filterItem) => {
          if (item.id === filterItem.id) {
            item.subHotelFilterInfos = filterItem?.subHotelFilterInfos
          }
        })
      } else {
        item.subHotelFilterInfos = []
      }
    })
  },
  {
    immediate: true,
  },
)
const init = () => {
  const outerLists = JSON.parse(JSON.stringify(props.outerFilterList))
  filterList.value = []
  const categoryListTypeIds = categoryList.value.map((item) => item.typeId)

  outerLists.forEach((item) => {
    if (categoryListTypeIds.includes(item.filterType)) {
      filterList.value.push(item)
    }
  })

  if (filterList.value?.length) {
    const setCategoryId = (
      item: ELongHotelFilterDTO,
      outerItem: ELongHotelFilterDTO,
      subNodeId?: string,
    ) => {
      filterList.value.forEach((filterListItem, filterListIndex) => {
        if (filterListItem.filterId === String(item.id)) {
          filterListItem.filterName = item.nameCn
          if (filterListIndex == filterList.value?.length - 1) {
            categoryId.value = outerItem.id
            categorySubNodeId.value = subNodeId
          }
        }
      })
    }
    props.filterInfoList.forEach((item) => {
      if (item.hasSubNode) {
        item?.subHotelFilterInfos?.forEach((subItem) => {
          if (subItem?.hasSubNode) {
            subItem?.subHotelFilterInfos?.forEach((subSubItem) => {
              setCategoryId(subSubItem, item, subItem.id)
            })
          } else {
            setCategoryId(subItem, item)
          }
        })
      }
    })
    emit('setFilterInfoList', filterList.value)
  }
}
defineExpose({
  init,
})
</script>
<style lang="scss" scoped>
.btn-shadow {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}
</style>
