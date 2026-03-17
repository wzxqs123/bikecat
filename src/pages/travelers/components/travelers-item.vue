<!--
 * @Author: Czy
 * @Date: 2025-01-20 09:53:47
 * @FilePath: /bikecat/src/pages/travelers/components/travelers-item.vue
 *  
-->
<template>
  <view
    class="flex bg-white rounded-[20rpx] box-border items-center justify-between p-[32rpx] !mb-[24rpx]"
    v-for="item in props.dataList"
    :key="item.travelerId"
    @click="handleEdit(item)"
  >
    <view class="text-[#666666] w-[90%] text-[26rpx] font-medium">
      <view class="flex items-center mb-[2rpx] pb-[10rpx]">
        <view
          class="mr-[20rpx] text-[32rpx] max-w-[50%] ellipsis hm-medium font-500 text-[#1E1E1E]"
        >
          {{ item.fullName }}
        </view>
        <!-- <view>{{ item.phone }}</view> -->
      </view>

      <view class="flex items-start flex-col text-[28rpx]" v-if="item.identity || item.phone">
        <!-- <view class="mr-[32rpx]" v-if="item.identity">
          {{ IdentityNameType[item.identity] }}
        </view> -->
        <view class="my-[8rpx] text-[#888888]">手机号码 {{ item.phone || '-' }}</view>

        <view class="my-[8rpx] text-[#888888]">身份证号 {{ item.certificateNumber || '-' }}</view>
      </view>
    </view>
    <view class="flex justify-center w-[10%]">
      <!-- <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/edit.png"
        mode="scaleToFill"
        class="w-[28rpx] h-[28rpx]"
      /> -->
      <wd-icon name="arrow-right" size="17px" :color="'#888888'"></wd-icon>
    </view>
  </view>
</template>

<script setup lang="ts">
import { IdentityNameType } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'

const props = defineProps<{
  dataList: TravelBaseInfo[]
}>()

const handleEdit = (item: TravelBaseInfo) => {
  uni.navigateTo({
    url: `/pages/travelers-create/index?item=${JSON.stringify(item)}`,
  })
}
</script>
