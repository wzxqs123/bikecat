<template>
  <view class="flex flex-col h-[70vh]">
    <view class="flex-auto flex h-0">
      <scroll-view :scroll-y="true" class="shrink-0 basis-[188rpx] bg-[#F3F4F8] h-full">
        <template v-for="item in categoryList" :key="item.typeId">
          <view
            v-if="item.isShow"
            class="pl-[30rpx] text-[28rpx] h-[100rpx] leading-[100rpx]"
            :class="[categoryId === item.typeId ? 'bg-white text-[#00D7E5] hm-medium-500' : '']"
            @tap="handleChange(item.typeId, item.nodeId)"
          >
            {{ item.name }}
          </view>
        </template>
      </scroll-view>
      <view class="flex-auto bg-[#fff]">
        <scroll-view :scroll-y="true" class="h-full" :scroll-into-view="viewId">
          <view class="px-[30rpx]">
            <!-- 热门推荐 -->
            <view v-if="hotRecommendList?.length" class="pb-[10rpx]" id="hotRecommend">
              <view class="py-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">热门推荐</text>
                <view
                  class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                  @tap="hotRecommendExtra = !hotRecommendExtra"
                  v-if="hotRecommendList.length > 6"
                >
                  <text>{{ hotRecommendExtra ? '收起' : '更多' }}</text>
                  <wd-icon :name="hotRecommendExtra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                </view>
              </view>
              <view class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]">
                <view
                  class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                  :class="[
                    isHotRecommendItemSelected(item.id)
                      ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                      : 'bg-[#F3F4F8]',
                  ]"
                  v-for="item in hotRecommendExtra
                    ? hotRecommendList
                    : hotRecommendList.slice(0, 6)"
                  :key="item.id"
                  @tap="handleHotRecommendClick(item.id, item.typeId)"
                >
                  <view class="line-clamp-2 leading-[30rpx] text-center">{{ item.nameCn }}</view>
                </view>
              </view>
            </view>
            <!-- 住宿类型 -->
            <view v-if="lodgingList?.length" class="pb-[10rpx]" id="lodging">
              <view class="py-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">住宿类型</text>
                <view
                  class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                  @tap="lodgingExtra = !lodgingExtra"
                  v-if="lodgingList.length > 6"
                >
                  <text>{{ lodgingExtra ? '收起' : '更多' }}</text>
                  <wd-icon :name="lodgingExtra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                </view>
              </view>
              <view class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]">
                <view
                  class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                  :class="[
                    searchObj.lodgingSelectIds.findIndex((selectObj) => selectObj.id == item.id) !==
                    -1
                      ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                      : 'bg-[#F3F4F8]',
                  ]"
                  v-for="item in lodgingExtra ? lodgingList : lodgingList.slice(0, 6)"
                  :key="item.id"
                  @tap="handleLodgingClick(item.id, item.typeId)"
                >
                  <view class="line-clamp-2 leading-[30rpx] text-center">
                    {{ item.nameCn }}
                  </view>
                </view>
              </view>
            </view>
            <!-- 设施 -->
            <view v-if="facilityList?.length" class="pb-[10rpx]" id="facility">
              <view class="pt-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">设施</text>
              </view>
              <template v-for="sunItem in facilityList" :key="sunItem.id">
                <view v-if="sunItem.subHotelFilterInfos?.length">
                  <view class="py-[10rpx] flex items-center justify-between">
                    <text class="text-[26rpx] text-[#767675]">{{ sunItem.nameCn }}</text>
                    <view
                      class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                      @tap="sunItem.extra = !sunItem.extra"
                      v-if="sunItem.subHotelFilterInfos.length > 6"
                    >
                      <text>{{ sunItem.extra ? '收起' : '更多' }}</text>
                      <wd-icon :name="sunItem.extra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                    </view>
                  </view>
                  <view
                    class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]"
                  >
                    <view
                      class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                      :class="[
                        searchObj.facilitySelectIds.findIndex(
                          (selectObj) => selectObj.id == item.id,
                        ) !== -1
                          ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                          : 'bg-[#F3F4F8]',
                      ]"
                      v-for="item in sunItem.extra
                        ? sunItem.subHotelFilterInfos
                        : sunItem.subHotelFilterInfos.slice(0, 6)"
                      :key="item.id"
                      @tap="handleFacilityClick(item.id, item.typeId)"
                    >
                      <view class="line-clamp-2 leading-[30rpx] text-center">
                        {{ item.nameCn }}
                      </view>
                    </view>
                  </view>
                </view>
              </template>
            </view>
            <!-- 品牌 -->
            <view v-if="brandList?.length" class="pb-[10rpx]" id="brand">
              <view class="pt-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">品牌</text>
              </view>
              <template v-for="sunItem in brandList" :key="sunItem.id">
                <view v-if="sunItem.subHotelFilterInfos?.length">
                  <view class="py-[10rpx] flex items-center justify-between">
                    <text class="text-[26rpx] text-[#767675]">
                      {{ sunItem.nameCn }}
                    </text>
                    <view
                      class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                      @tap="onExtra(sunItem)"
                      v-if="sunItem.subHotelFilterInfos.length > 6"
                    >
                      <text>{{ sunItem.extra ? '收起' : '更多' }}</text>
                      <wd-icon :name="sunItem.extra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                    </view>
                  </view>
                  <view
                    class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]"
                  >
                    <view
                      class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                      :class="[
                        brandSelect.findIndex((selectObj) => selectObj.extraId === item.extraId) !==
                        -1
                          ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                          : 'bg-[#F3F4F8]',
                      ]"
                      v-for="item in sunItem.extra
                        ? sunItem.subHotelFilterInfos
                        : sunItem.subHotelFilterInfos.slice(0, 6)"
                      :key="item.id"
                      @tap="handleBrandClick(sunItem.id, item)"
                    >
                      <view class="line-clamp-2 leading-[30rpx] text-center">
                        {{ item.nameCn }}
                      </view>
                    </view>
                  </view>
                </view>
              </template>
            </view>
            <!-- 主题特色 -->
            <view v-if="topicList?.length" class="pb-[10rpx]" id="topic">
              <view class="pt-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">主题特色</text>
              </view>
              <template v-for="sunItem in topicList" :key="sunItem.id">
                <view v-if="sunItem.subHotelFilterInfos?.length">
                  <view class="py-[10rpx] flex items-center justify-between">
                    <text class="text-[26rpx] text-[#767675]">{{ sunItem.nameCn }}</text>
                    <view
                      class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                      @tap="sunItem.extra = !sunItem.extra"
                      v-if="getSubTopic(sunItem).length > 6"
                    >
                      <text>{{ sunItem.extra ? '收起' : '更多' }}</text>
                      <wd-icon :name="sunItem.extra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                    </view>
                  </view>
                  <view
                    class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]"
                  >
                    <view
                      class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                      :class="[
                        isTopicItemSelected(item)
                          ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                          : 'bg-[#F3F4F8]',
                      ]"
                      v-for="item in getSubTopic(sunItem).data"
                      :key="item.id"
                      @tap="handleTopicClick(item.id, item.typeId)"
                    >
                      <view class="line-clamp-2 leading-[30rpx] text-center">
                        {{ item.nameCn }}
                      </view>
                    </view>
                  </view>
                </view>
              </template>
            </view>
            <!-- 点评 -->
            <view v-if="commentsList?.length" class="pb-[10rpx]" id="comments">
              <view class="pt-[20rpx] flex items-center justify-between">
                <text class="text-[28rpx] hm-medium-500">点评</text>
              </view>
              <template v-for="sunItem in commentsList" :key="sunItem.id">
                <view v-if="sunItem.subHotelFilterInfos?.length">
                  <view class="py-[10rpx] flex items-center justify-between">
                    <text class="text-[26rpx] text-[#767675]">{{ sunItem.nameCn }}</text>
                    <view
                      class="flex items-center gap-[6rpx] text-[#767675] text-[24rpx]"
                      @tap="sunItem.extra = !sunItem.extra"
                      v-if="sunItem.subHotelFilterInfos.length > 6"
                    >
                      <text>{{ sunItem.extra ? '收起' : '更多' }}</text>
                      <wd-icon :name="sunItem.extra ? 'arrow-up' : 'arrow-down'"></wd-icon>
                    </view>
                  </view>
                  <view
                    class="grid grid-cols-3 gap-x-[10rpx] gap-y-[14rpx] text-[26rpx] pb-[10rpx]"
                  >
                    <view
                      class="flex items-center justify-center box-border rounded-[10rpx] h-[80rpx]"
                      :class="[
                        searchObj.commentsSelectIds.findIndex(
                          (selectObj) => selectObj.id == item.id,
                        ) !== -1
                          ? 'text-[#00D7E5] border border-solid border-[#00D7E5] bg-[rgba(0,215,229,0.06)]'
                          : 'bg-[#F3F4F8]',
                      ]"
                      v-for="item in sunItem.extra
                        ? sunItem.subHotelFilterInfos
                        : sunItem.subHotelFilterInfos.slice(0, 6)"
                      :key="item.id"
                      @tap="handleCommentsClick(item.id, item.typeId)"
                    >
                      <view class="line-clamp-2 leading-[30rpx] text-center">
                        {{ item.nameCn }}
                      </view>
                    </view>
                  </view>
                </view>
              </template>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
    <view class="px-[30rpx] py-[20rpx] text-[32rpx] flex gap-[30rpx] btn-shadow">
      <view
        class="h-[88rpx] leading-[88rpx] rounded-full border border-[#C7C7C7] border-solid box-border flex-1 text-center"
        @tap="reset"
      >
        重置
      </view>
      <view
        class="h-[88rpx] leading-[88rpx] rounded-full text-white bg-gradient-to-r from-[#FF7E15] to-[#FF5D15] flex-1 text-center"
        @tap="handleSave"
      >
        查看
      </view>
    </view>
  </view>
  <wd-toast />
</template>
<script lang="ts" setup>
import { ELongHotelFilterDTO, SearchObj, FilterList } from '@/service/hotel/hotel.d'
import { useToast } from 'wot-design-uni'

const props = defineProps<{
  filterInfoList: ELongHotelFilterDTO[]
  outerSearchObj: SearchObj
  outerBrandSelect: ELongHotelFilterDTO[]
  outerFilterList: FilterList[]
}>()
const toast = useToast()

const emit = defineEmits<{
  (
    e: 'save',
    value: FilterList[],
    total: number,
    searchObjVal: SearchObj,
    brandSelectVal: ELongHotelFilterDTO[],
  ): void
}>()

// 住宿、设施数据
const searchObj = reactive<SearchObj>({
  hotRecommendSelectIds: [],
  lodgingSelectIds: [],
  facilitySelectIds: [],
  topicSelectIds: [],
  commentsSelectIds: [],
})
// 品牌数据
const brandSelect = ref<ELongHotelFilterDTO[]>([])

const viewId = ref('')
const hotRecommendExtra = ref(false)
const lodgingExtra = ref(false)

const hotRecommendList = computed(() => {
  const data =
    props.filterInfoList?.filter((item) => {
      return item.id === '146'
    })[0]?.subHotelFilterInfos || []
  return data
})

const lodgingList = computed(() => {
  const data =
    props.filterInfoList?.filter((item) => {
      return item.id === '46'
    })[0]?.subHotelFilterInfos || []
  return data
})

const facilityList = computed(() => {
  const data =
    props.filterInfoList?.filter((item) => {
      return item.id === '26'
    })[0]?.subHotelFilterInfos || []

  return data.map((item) => {
    item.extra = false
    return item
  })
})

const brandList = computed(() => {
  if (!props.filterInfoList) return []
  const list = JSON.parse(JSON.stringify(props.filterInfoList))
  const data =
    list?.filter((item) => {
      return item.id === '20'
    })[0]?.subHotelFilterInfos || []

  return data.map((item) => {
    item.extra = false
    if (item.id !== '21') {
      item.subHotelFilterInfos.unshift({
        typeId: `${item.id}_all`,
        nameCn: `全部${item.nameCn}酒店`,
        id: item.id,
      })
    }
    item.subHotelFilterInfos?.forEach((innerItem) => {
      innerItem.extraId = `${item.id}_${innerItem.id}`
    })
    return item
  })
})

const topicList = computed(() => {
  const data =
    props.filterInfoList?.filter((item) => {
      return item.id === '181'
    })[0]?.subHotelFilterInfos || []

  return data.map((item) => {
    item.extra = false
    return item
  })
})

const commentsList = computed(() => {
  const data =
    props.filterInfoList?.filter((item) => {
      return item.id === '41'
    })[0]?.subHotelFilterInfos || []

  const newData = data?.filter((item) => item.id === '35')

  return newData.map((item) => {
    item.extra = false
    return item
  })
})

const total = computed(() => {
  // 🔥 收集所有选中项的唯一 ID（filterId），然后去重计数
  const allSelectedIds = new Set<string>()

  // 添加热门推荐的 ID
  searchObj.hotRecommendSelectIds.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 添加住宿类型的 ID
  searchObj.lodgingSelectIds.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 添加设施的 ID
  searchObj.facilitySelectIds.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 添加主题的 ID
  searchObj.topicSelectIds.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 添加点评的 ID
  searchObj.commentsSelectIds.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 添加品牌的 ID（品牌本身已经去重）
  brandSelect.value.forEach((item) => {
    allSelectedIds.add(item.id)
  })

  // 返回去重后的总数
  return allSelectedIds.size
})
const categoryList = computed(() => {
  return [
    {
      name: '热门推荐',
      typeId: '1040',
      id: '146',
      nodeId: 'hotRecommend',
      isShow: hotRecommendList.value.length > 0,
    },
    {
      name: '住宿类型',
      typeId: '1031',
      id: '46',
      nodeId: 'lodging',
      isShow: lodgingList.value.length > 0,
    },
    {
      name: '设施',
      typeId: '1011',
      id: '26',
      nodeId: 'facility',
      isShow: facilityList.value.length > 0,
    },
    {
      name: '品牌',
      typeId: '3',
      id: '20',
      nodeId: 'brand',
      isShow: brandList.value.length > 0,
    },
    {
      name: '主题特色',
      typeId: '1012',
      id: '181',
      nodeId: 'topic',
      isShow: topicList.value.length > 0,
    },
    {
      name: '点评',
      typeId: '1020',
      id: '41',
      nodeId: 'comments',
      isShow: commentsList.value.length > 0,
    },
  ]
})
const categoryId = ref(categoryList.value[0].typeId)

const getSubTopic = (sunItem: ELongHotelFilterDTO) => {
  const filterData = sunItem.subHotelFilterInfos?.filter((item) => item.id !== '974')
  const data = sunItem.extra ? filterData : filterData.slice(0, 6)
  return {
    data,
    length: filterData.length,
  }
}

// 判断主题特色分类下的项是否被选中
// 因为这个分类下可能包含住宿类型（typeId='1031'）和真正的主题（typeId='1012'）
const isTopicItemSelected = (item: ELongHotelFilterDTO) => {
  const targetArray = item.typeId === '1031' ? searchObj.lodgingSelectIds : searchObj.topicSelectIds
  return targetArray.findIndex((selectObj) => selectObj.id == item.id) !== -1
}

const handleChange = (typeId: string, nodeId: string) => {
  categoryId.value = typeId
  viewId.value = nodeId
}

// 判断热门推荐项是否被选中（同时检查热门推荐、品牌、住宿类型、设施等所有分类）
const isHotRecommendItemSelected = (id: string) => {
  // 检查热门推荐列表
  const inHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id) !== -1
  // 检查品牌列表中是否有相同 filterId 的项被选中
  const inBrand = brandSelect.value.some((item) => item.id === id)
  // 检查住宿类型列表
  const inLodging = searchObj.lodgingSelectIds.findIndex((item) => item.id === id) !== -1
  // 检查设施列表
  const inFacility = searchObj.facilitySelectIds.findIndex((item) => item.id === id) !== -1
  // 检查主题列表
  const inTopic = searchObj.topicSelectIds.findIndex((item) => item.id === id) !== -1
  // 检查点评列表
  const inComments = searchObj.commentsSelectIds.findIndex((item) => item.id === id) !== -1

  return inHotRecommend || inBrand || inLodging || inFacility || inTopic || inComments
}

const handleHotRecommendClick = (id: string, typeId: string) => {
  // 检查是否已经在各个分类中被选中
  const indexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id)
  const indexInBrand = brandSelect.value.findIndex((item) => item.id === id)
  const indexInLodging = searchObj.lodgingSelectIds.findIndex((item) => item.id === id)
  const indexInFacility = searchObj.facilitySelectIds.findIndex((item) => item.id === id)
  const indexInTopic = searchObj.topicSelectIds.findIndex((item) => item.id === id)
  const indexInComments = searchObj.commentsSelectIds.findIndex((item) => item.id === id)

  const isSelected =
    indexInHotRecommend !== -1 ||
    indexInBrand !== -1 ||
    indexInLodging !== -1 ||
    indexInFacility !== -1 ||
    indexInTopic !== -1 ||
    indexInComments !== -1

  if (!isSelected) {
    // 选中操作
    if (total.value >= 10) {
      toast.show('最大筛选数量不可超过10个')
      return
    }

    searchObj.hotRecommendSelectIds.push({
      typeId,
      id,
    })

    // 🔥 同步选中品牌列表中相同 filterId 的项
    brandList.value.forEach((brandCategory) => {
      brandCategory.subHotelFilterInfos?.forEach((brandItem) => {
        if (brandItem.id === id) {
          const exists = brandSelect.value.some((item) => item.extraId === brandItem.extraId)
          if (!exists) {
            brandSelect.value.push(brandItem)
          }
        }
      })
    })

    // 🔥 同步选中住宿类型中相同 filterId 的项
    if (typeId === '1031') {
      const exists = searchObj.lodgingSelectIds.some((item) => item.id === id)
      if (!exists) {
        searchObj.lodgingSelectIds.push({ typeId, id })
      }
    }
    // 🔥 同步选中设施中相同 filterId 的项
    else if (typeId === '1011') {
      const exists = searchObj.facilitySelectIds.some((item) => item.id === id)
      if (!exists) {
        searchObj.facilitySelectIds.push({ typeId, id })
      }
    }
    // 🔥 同步选中主题中相同 filterId 的项
    else if (typeId === '1012') {
      const exists = searchObj.topicSelectIds.some((item) => item.id === id)
      if (!exists) {
        searchObj.topicSelectIds.push({ typeId, id })
      }
    }
    // 🔥 同步选中点评中相同 filterId 的项
    else if (typeId === '1020') {
      const exists = searchObj.commentsSelectIds.some((item) => item.id === id)
      if (!exists) {
        searchObj.commentsSelectIds.push({ typeId, id })
      }
    }
  } else {
    // 取消选中操作：同时移除热门推荐、品牌、住宿类型、设施等所有分类中的对应项
    if (indexInHotRecommend !== -1) {
      searchObj.hotRecommendSelectIds.splice(indexInHotRecommend, 1)
    }
    // 移除品牌中所有相同 filterId 的项
    brandSelect.value = brandSelect.value.filter((item) => item.id !== id)
    // 移除住宿类型中的对应项
    if (indexInLodging !== -1) {
      searchObj.lodgingSelectIds.splice(indexInLodging, 1)
    }
    // 移除设施中的对应项
    if (indexInFacility !== -1) {
      searchObj.facilitySelectIds.splice(indexInFacility, 1)
    }
    // 移除主题中的对应项
    if (indexInTopic !== -1) {
      searchObj.topicSelectIds.splice(indexInTopic, 1)
    }
    // 移除点评中的对应项
    if (indexInComments !== -1) {
      searchObj.commentsSelectIds.splice(indexInComments, 1)
    }
  }
}

const handleLodgingClick = (id: string, typeId: string) => {
  const index = searchObj.lodgingSelectIds.findIndex((item) => item.id === id)
  const indexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id)

  if (index === -1) {
    if (total.value >= 10) {
      toast.show('最大筛选数量不可超过10个')
      return
    }

    searchObj.lodgingSelectIds.push({
      typeId,
      id,
    })

    // 🔥 同步选中热门推荐中相同 filterId 的项
    const hotRecommendItem = hotRecommendList.value.find((item) => item.id === id)
    if (hotRecommendItem && indexInHotRecommend === -1) {
      searchObj.hotRecommendSelectIds.push({
        id,
        typeId: hotRecommendItem.typeId,
      })
    }
  } else {
    searchObj.lodgingSelectIds.splice(index, 1)

    // 🔥 同步移除热门推荐中相同 filterId 的项
    if (indexInHotRecommend !== -1) {
      searchObj.hotRecommendSelectIds.splice(indexInHotRecommend, 1)
    }
  }
}

const handleFacilityClick = (id: string, typeId: string) => {
  const index = searchObj.facilitySelectIds.findIndex((item) => item.id === id)
  const indexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id)

  if (index === -1) {
    if (total.value >= 10) {
      toast.show('最大筛选数量不可超过10个')
      return
    }

    searchObj.facilitySelectIds.push({
      typeId,
      id,
    })

    // 🔥 同步选中热门推荐中相同 filterId 的项
    const hotRecommendItem = hotRecommendList.value.find((item) => item.id === id)
    if (hotRecommendItem && indexInHotRecommend === -1) {
      searchObj.hotRecommendSelectIds.push({
        id,
        typeId: hotRecommendItem.typeId,
      })
    }
  } else {
    searchObj.facilitySelectIds.splice(index, 1)

    // 🔥 同步移除热门推荐中相同 filterId 的项
    if (indexInHotRecommend !== -1) {
      searchObj.hotRecommendSelectIds.splice(indexInHotRecommend, 1)
    }
  }
}

const handleTopicClick = (id: string, typeId: string) => {
  // 根据 typeId 判断应该操作哪个数组
  // typeId='1031' 是住宿类型，应该使用 lodgingSelectIds
  // 其他情况使用 topicSelectIds
  const targetArray = typeId === '1031' ? searchObj.lodgingSelectIds : searchObj.topicSelectIds
  const indexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id)

  const index = targetArray.findIndex((item) => item.id == id)
  if (index === -1) {
    if (total.value >= 10) {
      toast.show('最大筛选数量不可超过10个')
      return
    }

    targetArray.push({
      typeId,
      id,
    })

    // 🔥 同步选中热门推荐中相同 filterId 的项
    const hotRecommendItem = hotRecommendList.value.find((item) => item.id === id)
    if (hotRecommendItem && indexInHotRecommend === -1) {
      searchObj.hotRecommendSelectIds.push({
        id,
        typeId: hotRecommendItem.typeId,
      })
    }
  } else {
    targetArray.splice(index, 1)

    // 🔥 同步移除热门推荐中相同 filterId 的项
    if (indexInHotRecommend !== -1) {
      searchObj.hotRecommendSelectIds.splice(indexInHotRecommend, 1)
    }
  }
}

const handleCommentsClick = (id: string, typeId: string) => {
  const indexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex((item) => item.id === id)

  if (searchObj.commentsSelectIds.length > 0) {
    if (searchObj.commentsSelectIds[0].id === id) {
      searchObj.commentsSelectIds = []

      // 🔥 同步移除热门推荐中相同 filterId 的项
      if (indexInHotRecommend !== -1) {
        searchObj.hotRecommendSelectIds.splice(indexInHotRecommend, 1)
      }
    } else {
      // 先移除旧的点评项对应的热门推荐
      const oldId = searchObj.commentsSelectIds[0].id
      const oldIndexInHotRecommend = searchObj.hotRecommendSelectIds.findIndex(
        (item) => item.id === oldId,
      )
      if (oldIndexInHotRecommend !== -1) {
        searchObj.hotRecommendSelectIds.splice(oldIndexInHotRecommend, 1)
      }

      searchObj.commentsSelectIds = [
        {
          typeId,
          id,
        },
      ]

      // 🔥 同步选中热门推荐中相同 filterId 的项
      const hotRecommendItem = hotRecommendList.value.find((item) => item.id === id)
      if (hotRecommendItem && indexInHotRecommend === -1) {
        searchObj.hotRecommendSelectIds.push({
          id,
          typeId: hotRecommendItem.typeId,
        })
      }
    }
  } else {
    if (total.value >= 10) {
      toast.show('最大筛选数量不可超过10个')
      return
    }

    searchObj.commentsSelectIds = [
      {
        typeId,
        id,
      },
    ]

    // 🔥 同步选中热门推荐中相同 filterId 的项
    const hotRecommendItem = hotRecommendList.value.find((item) => item.id === id)
    if (hotRecommendItem && indexInHotRecommend === -1) {
      searchObj.hotRecommendSelectIds.push({
        id,
        typeId: hotRecommendItem.typeId,
      })
    }
  }
}

const handleBrandClick = (subId: string, record: ELongHotelFilterDTO) => {
  const index = brandSelect.value.findIndex((item) => item.extraId === record.extraId)
  if (index === -1) {
    const [parentId, currentId] = record.extraId.split('_')
    if (subId !== '21') {
      // 判断当前点击的项的父类是否被选中过
      const parentIdItemIndex = brandSelect.value.findIndex((item) =>
        item.extraId.includes(`${parentId}_`),
      )
      // 父类对应项未被选中直接判断数据长度不超过10
      if (parentIdItemIndex === -1) {
        if (total.value >= 10) {
          toast.show('最大筛选数量不可超过10个')
          return
        }
      }
      // 非热门类型酒店处理全选规则
      if (record.typeId.includes('_all')) {
        // 选中全选选项，需要清空对应父级id的选项
        // brandSelect.value = brandSelect.value?.filter((item) => {
        //   return !item.extraId.includes(`${parentId}_`)
        // })
        brandSelect.value = []
      } else {
        // 判断是否存在全部选项，不存在直接判断数据长度不超过10
        const parentAllIndex = brandSelect.value.findIndex((item) => item.typeId.includes(`_all`))
        if (parentAllIndex === -1) {
          if (total.value >= 10) {
            toast.show('最大筛选数量不可超过10个')
            return
          }
        }
        // 选中非全部选项，需要清空全选的选中
        brandSelect.value = brandSelect.value?.filter((item) => {
          return !item.typeId.includes(`_all`)
        })
        // 同时清空热门对应id的酒店
        brandSelect.value = brandSelect.value?.filter((item) => {
          return !item.extraId.includes(`21_${currentId}`)
        })
      }
    } else {
      if (total.value >= 10) {
        toast.show('最大筛选数量不可超过10个')
        return
      }
      // 热门选中清除非热门酒店的相同id酒店
      brandSelect.value = brandSelect.value?.filter((item) => {
        return !item.extraId.includes(`_${currentId}`)
      })
    }

    // 添加当前选中的品牌
    brandSelect.value.push(record)

    // 🔥 核心优化：查找并同步选中所有相同 filterId (currentId) 的品牌项
    brandList.value.forEach((brandCategory) => {
      brandCategory.subHotelFilterInfos?.forEach((brandItem) => {
        // 检查是否是相同的 filterId 但不同的 extraId（即不同分类中的同一品牌）
        if (brandItem.id === currentId && brandItem.extraId !== record.extraId) {
          // 检查是否已经存在
          const exists = brandSelect.value.some((item) => item.extraId === brandItem.extraId)
          if (!exists) {
            brandSelect.value.push(brandItem)
          }
        }
      })
    })

    // 🔥 同步选中热门推荐中相同 filterId 的项
    const hotRecommendItem = hotRecommendList.value.find((item) => item.id === currentId)
    if (hotRecommendItem) {
      const existsInHotRecommend = searchObj.hotRecommendSelectIds.some(
        (item) => item.id === currentId,
      )
      if (!existsInHotRecommend) {
        searchObj.hotRecommendSelectIds.push({
          id: currentId,
          typeId: hotRecommendItem.typeId,
        })
      }
    }
  } else {
    // 取消选中：移除当前项以及所有相同 filterId 的项
    const [parentId, currentId] = record.extraId.split('_')
    brandSelect.value = brandSelect.value.filter((item) => {
      const [, itemId] = item.extraId.split('_')
      return itemId !== currentId
    })
    // 🔥 同步移除热门推荐中相同 filterId 的项
    searchObj.hotRecommendSelectIds = searchObj.hotRecommendSelectIds.filter(
      (item) => item.id !== currentId,
    )
  }
}

const init = () => {
  // 从 props 初始化（保留已有的选中状态）
  const searchObjVal = JSON.parse(JSON.stringify(props.outerSearchObj || {}))
  searchObj.hotRecommendSelectIds = searchObjVal.hotRecommendSelectIds || []
  searchObj.lodgingSelectIds = searchObjVal.lodgingSelectIds || []
  searchObj.facilitySelectIds = searchObjVal.facilitySelectIds || []
  searchObj.topicSelectIds = searchObjVal.topicSelectIds || []
  searchObj.commentsSelectIds = searchObjVal.commentsSelectIds || []
  brandSelect.value = JSON.parse(JSON.stringify(props.outerBrandSelect || []))

  // 优化回显逻辑：直接遍历 filterInfoList 的所有子节点，查找与 outerFilterList.filterId 匹配的项
  if (props.outerFilterList?.length > 0 && props.filterInfoList?.length > 0) {
    props.outerFilterList.forEach((filterItem) => {
      const filterId = String(filterItem.filterId)
      const filterType = String(filterItem.filterType)

      // 跳过品牌类型（已单独处理）
      if (filterType === '3') return

      // 遍历 filterInfoList 查找匹配的子项
      props.filterInfoList?.forEach((topItem) => {
        topItem.subHotelFilterInfos?.forEach((subItem) => {
          // 检查一级子节点
          if (String(subItem.id) === filterId) {
            const selectItem = { id: String(subItem.id), typeId: String(subItem.typeId) }
            addToSearchObj(filterType, selectItem)
          }
          // 检查二级子节点
          subItem.subHotelFilterInfos?.forEach((subSubItem) => {
            if (String(subSubItem.id) === filterId) {
              const selectItem = { id: String(subSubItem.id), typeId: String(subSubItem.typeId) }
              addToSearchObj(filterType, selectItem)
            }
          })
        })
      })
    })
  }

  // 品牌类型单独处理
  if (props.outerFilterList?.length > 0 && brandList.value?.length > 0) {
    const brandFilterItems = props.outerFilterList.filter((item) => String(item.filterType) === '3')

    if (brandFilterItems.length > 0) {
      brandFilterItems.forEach((filterItem) => {
        brandList.value?.forEach((brandCategory) => {
          const foundItem = brandCategory.subHotelFilterInfos?.find(
            (subItem) => String(subItem.id) === String(filterItem.filterId),
          )

          if (foundItem) {
            const exists = brandSelect.value?.some((item) => item.extraId === foundItem.extraId)
            if (!exists) {
              brandSelect.value.push(foundItem)
            }
          }
        })
      })
    }
  }

  initScroll()
}

// 辅助函数：根据 filterType 将选中项添加到对应的 searchObj 字段
const addToSearchObj = (filterType: string, selectItem: { id: string; typeId: string }) => {
  const exists = (arr: any[]) => arr?.some((item) => String(item.id) === String(selectItem.id))
  const type = String(filterType)

  if (type === '1031') {
    // 住宿类型
    if (!exists(searchObj.lodgingSelectIds)) {
      searchObj.lodgingSelectIds = [selectItem]
    }
  } else if (type === '1011') {
    // 设施
    if (!exists(searchObj.facilitySelectIds)) {
      searchObj.facilitySelectIds = [selectItem]
    }
  } else if (type === '1012') {
    // 主题特色
    if (!exists(searchObj.topicSelectIds)) {
      searchObj.topicSelectIds = [selectItem]
    }
  } else if (type === '1020') {
    // 点评
    if (!exists(searchObj.commentsSelectIds)) {
      searchObj.commentsSelectIds = [selectItem]
    }
  } else if (type === '1040') {
    // 热门推荐
    if (!exists(searchObj.hotRecommendSelectIds)) {
      searchObj.hotRecommendSelectIds = [selectItem]
    }
  }
}
const initScroll = () => {
  nextTick(() => {
    if (props.outerFilterList?.length > 0) {
      const outerLists = JSON.parse(JSON.stringify(props.outerFilterList))
      const categoryListTypeIds = categoryList.value.map((item) => item.typeId)
      const newFilterList = outerLists?.filter((item) =>
        categoryListTypeIds.includes(item.filterType),
      )
      const lastFilterItem = newFilterList[newFilterList.length - 1]

      categoryList.value?.forEach((item) => {
        if (item.typeId === lastFilterItem?.filterType) {
          handleChange(item.typeId, item.nodeId)
        }
      })
    }
  })
}
const reset = () => {
  searchObj.hotRecommendSelectIds = []
  searchObj.lodgingSelectIds = []
  searchObj.facilitySelectIds = []
  searchObj.topicSelectIds = []
  searchObj.commentsSelectIds = []
  brandSelect.value = []
}
const onExtra = (sunItem: ELongHotelFilterDTO) => {
  sunItem.extra = !sunItem.extra
  nextTick(() => {
    triggerRef(brandList)
  })
}

const handleSave = () => {
  const concatArr = searchObj.hotRecommendSelectIds.concat(
    searchObj.lodgingSelectIds,
    searchObj.facilitySelectIds,
    searchObj.topicSelectIds,
    searchObj.commentsSelectIds,
  )
  const concatArrIds = concatArr.map((item) => ({
    filterId: item.id,
    filterType: item.typeId,
  }))

  // 选中单个的酒店
  const noAll = brandSelect.value?.filter((item) => {
    return !item.typeId.includes('_all')
  })
  // 选中全部的酒店
  const hasAll = brandSelect.value?.filter((item) => {
    return item.typeId.includes('_all')
  })
  const BrandAll = hasAll
    .map((item) => {
      return brandList.value
        .find((brand) => {
          return brand.id === item.id
        })
        .subHotelFilterInfos?.filter((item) => {
          return !item.typeId.includes('_all')
        })
        .map((item) => ({
          filterId: item.id,
          filterType: item.typeId,
        }))
    })
    .flat()

  const brandIds = noAll.map((item) => ({
    filterId: item.id,
    filterType: item.typeId,
  }))

  // 🔥 合并后按 filterId 去重，相同 filterId 只保留一个
  const allFilterList = concatArrIds.concat(brandIds, BrandAll)
  const filterList = Array.from(
    new Map(allFilterList.map((item) => [item.filterId, item])).values(),
  )

  const searchObjVal = JSON.parse(JSON.stringify(searchObj))
  const brandSelectVal = JSON.parse(JSON.stringify(brandSelect.value))
  emit('save', filterList, total.value, searchObjVal, brandSelectVal)
}
watch(
  () => props.filterInfoList,
  (newVal, oldVal) => {
    // 只在 filterInfoList 从有数据变为有数据时才调用 init()
    // 避免首次加载时覆盖已经设置好的 searchObj
    if (oldVal && oldVal.length > 0) {
      init()
    }
  },
)
defineExpose({
  init,
  initScroll,
})
</script>
<style lang="scss" scoped>
.btn-shadow {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}
</style>
