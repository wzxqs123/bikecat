<!--
 * @Author: Czy
 * @Date: 2024-09-20 19:05:19
 * @FilePath: /bikecat/src/pages/travelers-create/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '新增出行人',
  },
}
</route>

<template>
  <view class="pt-[24rpx] pb-[150rpx] box-border flex flex-col bg-[#F3F4F8]">
    <view class="mx-[30rpx] box-border">
      <TravelersForm ref="travelForm" @submit="handleSubmit" :data="data"></TravelersForm>
    </view>
    <!-- <view class="text-right mt-[48rpx] mx-[32rpx]" v-if="data?.travelerId">
      <wd-button @click="handleDelete" plain type="info" custom-class="custom-btn">
        <view class="flex items-center">
          <image
            src="https://hx-mp-res.hitrips.cn/museum-wechat/delete.svg"
            mode="scaleToFill"
            class="w-[28rpx] h-[28rpx] mr-[10rpx]"
          />
          删除信息
        </view>
      </wd-button>
    </view> -->
  </view>
  <wd-gap safe-area-bottom height="0"></wd-gap>
  <view
    class="fixed bottom-0 left-0 w-screen bg-white p-[30rpx] box-border"
    :style="{
      paddingBottom: 'calc(env(safe-area-inset-bottom) + 30rpx)',
    }"
  >
    <view class="flex justify-between items-center gap-x-[30rpx]">
      <wd-button
        plain
        type="info"
        custom-class="custom-btn w-[100%] h-[88rpx]"
        @click="handleDelete"
        size="large"
        v-if="data?.travelerId"
      >
        删除
      </wd-button>
      <wd-button block @click="handleSave" custom-class="w-[100%] h-[88rpx]" size="large">
        保存
      </wd-button>
    </view>
  </view>
</template>

<script lang="ts" setup>
import TravelersForm from '@/components/travelers-form/index.vue'
import { CreateTraveler, UpdateTraveler, DeleteTraveler } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import { useMessage } from 'wot-design-uni'

const message = useMessage()

const data = ref<TravelBaseInfo | Record<string, any>>({})
const travelForm = ref()

const handleDelete = () => {
  message
    .confirm({
      msg: '是否确定删除该信息？',
      title: '提示',
    })
    .then(() => {
      DeleteTraveler({ travelerId: data.value.travelerId }).then((res) => {
        uni.navigateBack()
      })
    })
}

const handleSave = () => {
  travelForm.value?.submit()
}

const handleSubmit = (value) => {
  if (data.value.travelerId) {
    UpdateTraveler(value).then((res) => {
      uni.navigateBack()
    })
  } else {
    CreateTraveler(value).then((res) => {
      uni.navigateBack()
    })
  }
}

onLoad((option) => {
  if (option.item) {
    data.value = JSON.parse(option.item)
  }
})
</script>

<style lang="scss" scoped>
:deep(.wd-picker__placeholder) {
  color: #999999 !important;
}
:deep(.wd-input__placeholder) {
  color: #999999 !important;
}
:deep(.custom-btn) {
  color: #767675 !important;
  background-color: #fff !important;
  border-color: rgba(0, 0, 0, 0.102) !important;
}
</style>
