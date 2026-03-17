<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '常用信息',
    // usingComponents: {
    //   'add-Invoice-header-btn': '/pages-sub/invoice/components/add-Invoice-header-btn.vue',
    // },
    // componentPlaceholder: {
    //   'add-Invoice-header-btn': 'view',
    // },
  },
}
</route>

<template>
  <z-paging ref="pagingRef">
    <!-- <template #top>
      <view class="flex items-center leading-[42rpx] h-[98rpx] bg-[#fff]">
        <view
          v-for="item in tabList"
          :key="item.type"
          class="flex-1 relative"
          @tap="tabType = item.type"
          :style="{
            color: tabType === item.type ? '#2F2F2F' : '#999A9F',
            fontWeight: tabType === item.type ? '700' : '',
          }"
        >
          <view class="text-[30rpx] text-center">{{ item.name }}</view>
          <view
            v-if="tabType === item.type"
            class="bg-[var(--wot-button-primary-bg-color)] w-[36rpx] h-[8rpx] rounded-[4rpx] mx-auto absolute -bottom-[16rpx] left-1/2 -translate-x-1/2"
          ></view>
        </view>
      </view>
    </template> -->
    <view class="px-[30rpx] mt-[30rpx]">
      <scroll-view :scroll-y="true" class="h-full">
        <template v-if="tabType === '1'">
          <TravelersItem :dataList="dataList"></TravelersItem>
        </template>
        <template v-if="tabType === '2'">
          <VoucherItem :dataList="invoiceDataList" @edit="handleEdit"></VoucherItem>
        </template>
      </scroll-view>
    </view>
    <view class="text-center mt-[30%]" v-if="dataList.length === 0 && tabType === '1'">
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/traveler-empty.png"
        mode="scaleToFill"
        class="w-[304rpx] h-[293rpx]"
      />
      <view class="text-[32rpx] text-[#999A9F] text-center mt-[30rpx]">暂无出行人</view>
    </view>
    <view class="text-center mt-[30%]" v-if="invoiceDataList.length === 0 && tabType === '2'">
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/voucher-empty.png"
        mode="scaleToFill"
        class="w-[414rpx] h-[410rpx]"
      />
      <view class="text-[32rpx] text-[#999A9F] text-center -mt-[30rpx]">暂无报销凭证</view>
    </view>

    <template #bottom>
      <view class="w-screen bg-white px-[30rpx] py-[30rpx] box-border">
        <wd-button block size="large" @tap="handleCreate" v-if="tabType === '1'">
          <view class="flex items-center">添加出行人</view>
        </wd-button>
        <template v-else>
          <AddInvoiceHeaderBtn ref="invoiceRef" @refresh="getVoiceList" />
        </template>
      </view>
      <wd-gap safe-area-bottom height="0" bgColor="white"></wd-gap>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { GetTravelerList } from '@/service/travel'
import TravelersItem from './components/travelers-item.vue'
import VoucherItem from './components/voucher-item.vue'
import type { TravelBaseInfo } from '@/service/travel'
import { InvoiceListRes } from '@/service/invoice/invoice.d'
import { getListInvoice } from '@/service/invoice/invoice'
import AddInvoiceHeaderBtn from '@/components/add-Invoice-header-btn/add-Invoice-header-btn.vue'

const dataList = ref<TravelBaseInfo[]>([])
const invoiceDataList = ref<InvoiceListRes[]>([])
const tabType = ref('1')
const invoiceRef = ref()

const tabList = readonly([
  {
    name: '出行人',
    type: '1',
  },
  {
    name: '报销凭证',
    type: '2',
  },
])

const getList = () => {
  GetTravelerList().then((res) => {
    dataList.value = res.rows
  })
}

const getVoiceList = () => {
  getListInvoice({}).then((res) => {
    invoiceDataList.value = res.rows
  })
}

const handleCreate = () => {
  uni.navigateTo({
    url: `/pages/travelers-create/index`,
  })
}

onShow(() => {
  getList()
})

onMounted(() => {
  getVoiceList()
})

const handleEdit = (item: InvoiceListRes) => {
  invoiceRef.value.onEdit(item)
}
</script>

<style lang="scss" scoped></style>
