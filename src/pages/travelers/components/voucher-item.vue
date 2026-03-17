<template>
  <view class="pt-[30rpx]">
    <view
      class="p-[30rpx] bg-[#fff] flex items-center justify-between rounded-[16rpx] mb-[30rpx]"
      @tap="handleEdit(item)"
      v-for="item in props.dataList"
      :key="item.id"
    >
      <view class="mr-[30rpx] flex-auto">
        <view class="flex items-start">
          <view class="text-[28rpx] break-all">{{ item.name }}</view>
          <view
            class="text-[22rpx] text-[#767675] leading-[31rpx] py-[2rpx] px-[8rpx] bg-[#F3F4F8] ml-[10rpx] rounded-"
          >
            <!-- {{ item.type }} -->
            <dict-text type="bikecat_head_type" :value="item?.type" />
          </view>
        </view>

        <view
          class="text-[24rpx] text-[#999A9F] mt-[20rpx] flex items-start"
          v-if="item.type !== InvoiceType.PERSONAL && item.taxNo"
        >
          <text class="shrink-0">公司税号：</text>
          <text class="flex-auto w-0 break-all">{{ item.taxNo }}</text>
        </view>
        <view
          class="mt-[30rpx] relative"
          v-if="item.type !== InvoiceType.PERSONAL && item.needAddTaxInvoce == 1"
        >
          <view
            class="py-[16rpx] px-[24rpx] bg-[#F6F9FC] rounded-[16rpx] text-[26rpx] border border-solid border-[#E3EAF0]"
          >
            <view class="flex items-start justify-between leading-[40rpx]">
              <view class="text-[#767675] shrink-0">公司地址：</view>
              <view class="text-right">{{ item.address }}</view>
            </view>
            <view class="flex items-start justify-between leading-[40rpx]">
              <view class="text-[#767675] shrink-0">公司电话：</view>
              <view class="text-right">{{ item.phone }}</view>
            </view>
            <view class="flex items-start justify-between leading-[40rpx]">
              <view class="text-[#767675] shrink-0">银行名称：</view>
              <view class="text-right">{{ item.bankName }}</view>
            </view>
            <view class="flex items-start justify-between leading-[40rpx]">
              <view class="text-[#767675] shrink-0">银行账号：</view>
              <view class="tetxt-right">{{ item.bankAccount }}</view>
            </view>
          </view>
          <view
            class="absolute -top-[10rpx] left-[30rpx] w-[20rpx] h-[20rpx] bg-[#F6F9FC] rotate-45 border-l-[#E3EAF0] border-l-solid border-l-[2rpx] border-t-[#E3EAF0] border-t-solid border-t-[2rpx]"
          ></view>
        </view>
      </view>
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/edit.png"
        mode="scaleToFill"
        class="w-[26rpx] h-[26rpx]"
      />
    </view>
  </view>
</template>

<script setup lang="ts">
import { InvoiceListRes, InvoiceType } from '@/service/invoice/invoice.d'

const props = defineProps<{
  dataList: InvoiceListRes[]
}>()

const emit = defineEmits<{
  (e: 'edit', value: InvoiceListRes): void
}>()

const handleEdit = (item: InvoiceListRes) => {
  emit('edit', item)
}
</script>
