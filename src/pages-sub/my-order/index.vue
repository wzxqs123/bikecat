<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '我的订单',
  },
}
</route>

<template>
  <z-paging
    ref="pagingRef"
    v-model="dataList"
    @query="
      (pageNum, pageSize) => {
        queryList(pageNum, pageSize, tabIdx)
      }
    "
    safe-area-inset-bottom
    :data-key="tabIdx"
    class="bg-[#F3F4F8]"
    auto-hide-empty-view-when-loading
    auto-show-system-loading
  >
    <!-- z-paging默认铺满全屏，此时页面所有view都应放在z-paging标签内，否则会被盖住 -->
    <!-- 需要固定在页面顶部的view请通过slot="top"插入，包括自定义的导航栏 -->
    <template #top>
      <wd-tabs
        @change="changeTabs"
        v-model="tabIdx"
        inactiveColor="#999a9f"
        color="2f2f2f"
        custom-class="hm-medium"
      >
        <block v-for="item in tabArr" :key="item.id">
          <wd-tab :title="item.tit" class="1111"></wd-tab>
        </block>
      </wd-tabs>
    </template>
    <template #refresher>
      <Refresher></Refresher>
    </template>
    <view class="box-border pt-[30rpx]">
      <template v-for="(orderItem, index) in dataList" :key="index">
        <HotelOrderItem
          v-if="orderItem.orderType === OrderTypeEnum.HOTEL"
          :orderItem="orderItem.hotelOrderInfoOrder"
          :itemIndex="index"
          @countDownTimeEnd="countDownTimeEnd"
          @orderStatusChange="refuseOrder"
          @onCancelOrder="onCancelOrder"
        ></HotelOrderItem>
      </template>
    </view>

    <template #empty>
      <view class="mt-[-350rpx]">
        <wd-img
          width="304rpx"
          height="315rpx"
          src="https://hx-mp-res.hitrips.cn/museum-wechat/default-empty.png"
          mode="aspectFit"
        />
        <view class="text-center pt-[21rpx] text-[#999A9F] text-[32rpx] leading-[45rpx]">
          暂无订单记录
        </view>

        <wd-button block custom-class="!h-[88rpx] !w-[280rpx] !text-lg mt-[26rpx]" @click="goList">
          查看低价酒店
        </wd-button>
      </view>
    </template>
    <template #loadingMoreLoading>
      <LoadingMoreLoading></LoadingMoreLoading>
    </template>

    <!-- 取消订单弹窗 -->
    <wd-popup
      closable
      v-model="showReason"
      custom-class="rounded-6 py-4"
      position="bottom"
      @close="showReason = false"
    >
      <Reason ref="reasonRef" @submit="handleCancelSubmit"></Reason>
      <view class="w-4/5 my-8 box-border mx-auto">
        <wd-button block size="large" @click="submitCancelReason">提交</wd-button>
      </view>
    </wd-popup>
    <!-- <customer-fab /> -->
  </z-paging>
</template>

<script lang="ts" setup>
import Refresher from '@/components/refresher/index.vue'
import Reason from '@/components/reason/index.vue'
import { navigateTo } from '@/utils/navigateTo'
import LoadingMoreLoading from '@/components/loading-more-loading/index.vue'
import HotelOrderItem from './components/hotel-order-item/index.vue'
import { GetMyOrder, OrderCancel, OrderRefund } from '@/service/order/order'
import { OrderTypeEnum, TravelOrderHotelDTO, Status } from '@/service/order/order.d'
import { useOrderStore, useUserStore } from '@/store'
import { useMessage } from 'wot-design-uni'
import { useDebounce } from '@/utils/index'

const query = defineProps<{
  type?: number
}>()
const tabIdx = ref<number>(0)
const pagingRef = ref(null)
const dataList = ref([])
const tabArr = ref([
  { id: 0, tit: '全部订单' },
  { id: 1, tit: '待支付' },
  { id: 2, tit: '待出行' },
  { id: 3, tit: '已完成' },
  { id: 4, tit: '已取消' },
])
const message = useMessage()

const changeTabs = (params) => {
  tabIdx.value = params.index
  pagingRef?.value.reload()
}
const refuseOrder = () => {
  nextTick(() => {
    pagingRef?.value.refresh()
  })
}
const OrderStatus = () => {
  switch (tabIdx.value) {
    case 1:
      return 'PAYING'
    case 2:
      return 'DOING'
    case 3:
      return 'FINISHED'
    case 4:
      return 'CANCEL'

    default:
      return ''
  }
}
// 分页请求数据
const queryList = (pageNum, pageSize, fetchTabIdx) => {
  GetMyOrder({
    pageNum,
    pageSize,
    status: OrderStatus(),
  })
    .then((res) => {
      // pagingRef.value.complete(res.rows)
      // 将请求结果通过complete传给z-paging处理，同时也代表请求结束，这一行必须调用
      if (fetchTabIdx === tabIdx.value) {
        pagingRef.value.completeByKey(res.rows, tabIdx.value)
      }
    })
    .catch(() => {
      // 如果请求失败写paging.value.complete(false);
      // 注意，每次都需要在catch中写这句话很麻烦，z-paging提供了方案可以全局统一处理
      // 在底层的网络请求抛出异常时，写uni.$emit('z-paging-error-emit');即可
      pagingRef.value.complete(false)
      uni.$emit('z-paging-error-emit')
    })
}
const countDownTimeEnd = (itemIndex: number, statusVal: string, type: string) => {
  if (type === 'hotel') {
    dataList.value[itemIndex].hotelOrderInfoOrder.status = statusVal
  }
}
const onCancelOrder = (orderInfo: TravelOrderHotelDTO) => {
  // 统一跳转到取消订单页面
  uni.navigateTo({
    url: `/pages-sub/cancel-order/index?orderId=${orderInfo.id}&hotelId=${orderInfo.hotelId || ''}&cancelPolicy=${encodeURIComponent(JSON.stringify(orderInfo.cancelPolicy || {}))}`,
  })
}
import { useToast } from 'wot-design-uni'

const showReason = ref(false)

const goList = () => {
  navigateTo('/pages-sub/hotel/hotel-list/index')
}

const toast = useToast()
const selectHotelObj = ref()
const handleCancelSubmit = useDebounce((value) => {
  //判断状态 退款还是取消
  if (selectHotelObj.value.status === Status.Paying) {
    OrderCancel({
      ...value,
      orderId: selectHotelObj.value.id,
    }).then((res) => {
      if (res.code === 200) {
        toast.show('取消成功')
        // emit('refuseOrder')
        pagingRef.value?.reload()
      } else {
        toast.show(res.msg)
      }

      showReason.value = false
    })
  } else {
    // 申请退款
    OrderRefund({
      ...value,
      orderId: selectHotelObj.value.id,
    }).then((res) => {
      if (res.code === 666) {
        return uni.showToast({
          icon: 'none',
          title: '取消失败',
        })
      } else {
        uni.showToast({
          icon: 'none',
          title: '已提交申请',
        })
      }
      showReason.value = false

      refuseOrder()
    })
  }
}, 1000)
const reasonRef = ref()

const submitCancelReason = () => {
  reasonRef.value?.handleSubmit()
}

onShow(() => {
  pagingRef.value?.refresh()
})
const isLogined = computed(() => useUserStore().isLogined ?? false)

onLoad(() => {
  tabIdx.value = Number(query.type) ?? 0
  if (isLogined.value) {
    // TryActivateDefault()
    useOrderStore().upPlatformList()
  }
})
</script>

<style lang="scss" scoped>
:deep(.wd-tabs) {
  .wd-tabs__nav {
    height: var(--wot-tabs-nav-height, 108rpx) !important;
  }
  .wd-tabs__nav-item {
    height: var(--wot-tabs-nav-height, 108rpx) !important;
    font-size: 32rpx !important;
  }
  .is-active {
    font-size: 30rpx !important;
    font-weight: 500 !important;
    .wd-tabs__nav-item-text {
      position: relative;
      overflow: visible;
      &::after {
        position: absolute;
        bottom: -6rpx;
        left: 0rpx;
        z-index: -1;
        display: block;
        width: 64rpx;
        height: 20rpx;
        content: '';
        background: linear-gradient(to right, #00d7e5 0%, rgba(255, 255, 255, 0) 100%);
        border-radius: 8rpx;
      }
    }
  }
  /* stylelint-disable-next-line no-descending-specificity */
  .wd-tabs__nav-item-text {
    z-index: 2;
  }
  .wd-tabs__line {
    display: none;
  }
}
</style>
