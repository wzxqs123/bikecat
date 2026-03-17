<!--
 * @Author: Czy
 * @Date: 2025-01-09 10:28:00
 * @FilePath: /bikecat/src/components/refund-rules-view/refund-rules-view.vue
 *  
-->
<template>
  <template v-if="!showView">
    <view class="mx-[2rpx] bg-[#D8D8D8] w-auto h-[1px]"></view>

    <view class="text-[#767675] text-[24rpx] center my-[30rpx]" @click="openView">
      查看费用明细、退改规则
      <wd-icon name="arrow-down" size="18px" custom-class="ml-[10rpx]" color="#999A9F"></wd-icon>
    </view>
  </template>

  <template v-else>
    <template v-if="info?.limitedRefundInfo.length > 0">
      <view class="text-[28rpx] leading-[42rpx] mt-[28rpx] flex items-center">
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/exclamatory-mark.png"
          mode="scaleToFill"
          class="w-[24rpx] h-[24rpx] mr-[4rpx]"
        />
        有条件退
      </view>
      <view class="mt-[18rpx]">
        <view
          class="px-[24rpx] rounded-t-[24rpx] w-auto text-[24rpx] bg-[#F8F8FA] flex border-style-solid border-[#d8d8d8] border-[1px]"
        >
          <view
            class="w-[460rpx] py-[32rpx] border-r-style-solid border-r-[1px] border-color-[#d8d8d8]"
          >
            取消时间 (当地时间)
          </view>
          <view class="w-[230rpx] py-[32rpx] border-color-[#d8d8d8] pl-[21rpx]">损失费用</view>
        </view>

        <template v-for="(item, index) in info?.limitedRefundInfo" :key="index">
          <view
            class="px-[24rpx] w-auto text-[24rpx] bg-[#F8F8FA] flex"
            :style="{
              'border-bottom':
                index != info?.limitedRefundInfo.length - 1 ? '1px solid #d8d8d8' : '',
              'border-right': '1px solid #d8d8d8',
              'border-left': '1px solid #d8d8d8',
            }"
            v-if="item.refundPercentage != null"
          >
            <view
              class="w-[460rpx] py-[32rpx] border-r-style-solid border-r-[1px] border-color-[#d8d8d8]"
            >
              {{ item.refundRule }}
            </view>
            <view class="w-[230rpx] py-[32rpx] pl-[21rpx]">{{ item?.refundPercentage }}%</view>
          </view>
          <view class="text-[#767675] text-[24rpx] mt-[12rpx]" v-else>
            {{ item?.refundRule || '-' }}
          </view>
        </template>
      </view>
      <!-- <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/refuse-rules.svg"
          mode="scaleToFill"
          class="w-[full] h-[525rpx]"
        /> -->
      <!-- <view class="text-[24rpx] text-[#767675] leading-[36rpx] mt-[10rpx]">
          1.如使用优惠，则损失费用按照优惠前金额的比例收取，最高不超过实付金额。
          <br />
          2.产品不支持部分退
        </view> -->
    </template>

    <!-- 无忧退 -->
    <template v-else-if="info?.freeRefundInfo.length > 0">
      <view class="text-[32rpx] leading-[42rpx] mt-[28rpx] flex items-center mb-[-30rpx]">
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/wyt-icon.png"
          mode="scaleToFill"
          class="w-[144rpx] h-[42rpx]"
        />
      </view>
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1px solid #d8d8d8">
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.freeRefundInfo"
          :key="index"
          :style="{
            'border-bottom': index != info?.freeRefundInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.tag }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] leading-[34rpx] mt-[16rpx]">
            <view v-for="(desc, index) in item.desc" :key="index">
              {{ desc }}
            </view>
          </view>
        </view>
      </view>
    </template>

    <!-- 有损退 -->
    <template v-else-if="info?.lossyRefundInfo.length > 0">
      <view class="text-[32rpx] leading-[42rpx] mt-[28rpx] flex items-center mb-[-30rpx]">
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/yst-icon.png"
          mode="scaleToFill"
          class="w-[144rpx] h-[42rpx]"
        />
      </view>
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1px solid #d8d8d8">
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.lossyRefundInfo"
          :key="index"
          :style="{
            'border-bottom': index != info?.lossyRefundInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.tag }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] leading-[34rpx] mt-[16rpx]">
            <view v-for="(desc, index) in item.desc" :key="index">
              {{ desc }}
            </view>
          </view>
        </view>
      </view>
    </template>

    <!-- 不可退 -->
    <template v-else-if="info?.nonRefundInfo.length > 0">
      <view class="text-[32rpx] leading-[42rpx] mt-[28rpx] flex items-center mb-[-30rpx]">
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/bkt-icon.png"
          mode="scaleToFill"
          class="w-[144rpx] h-[42rpx]"
        />
      </view>
      <view class="rounded-[24rpx] mt-[46rpx]" style="border: 1px solid #d8d8d8">
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.nonRefundInfo"
          :key="index"
          :style="{
            'border-bottom': index != info?.nonRefundInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx]">{{ item.tag }}</view>
          </view>
          <view class="text-[#767675] text-[24rpx] leading-[34rpx] mt-[16rpx]">
            <view v-for="(desc, index) in item.desc" :key="index">
              {{ desc }}
            </view>
          </view>
        </view>
      </view>
    </template>

    <!-- 费用说明 -->
    <view
      class="rounded-[24rpx] mt-[46rpx]"
      v-if="info?.expenseDescriptionInfo.length > 0"
      style="border: 1px solid #d8d8d8"
    >
      <view
        class="bg-[#F8F8FA] rounded-t-[24rpx] px-[24rpx] py-[32rpx]"
        style="border-bottom: 1px solid #d8d8d8"
      >
        费用说明
      </view>
      <view
        class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
        v-for="(item, index) in info?.expenseDescriptionInfo"
        :key="index"
        :style="{
          'border-bottom':
            index != info?.expenseDescriptionInfo.length - 1 ? '1px solid #d8d8d8' : '',
        }"
      >
        <view class="flex items-center">
          <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
          <view class="ml-[6rpx]">{{ item.tag }}</view>
        </view>
        <view class="text-[#767675] text-[24rpx] leading-[34rpx] mt-[16rpx]">
          <view v-for="(desc, index) in item.desc" :key="index">
            {{ desc }}
          </view>
          <!-- <wd-collapse
              use-more-slot
              :viewmore="item?.content?.length > 126"
              :line-num="6"
              v-model="item.show"
            >
              {{ item.content }}
              <template #more>
                <view
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right leading-[34rpx] text-[24rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse> -->
        </view>
      </view>
    </view>

    <view class="mx-[2rpx] bg-[#D8D8D8] w-auto h-[1px] mt-[30rpx]"></view>
    <view class="text-[#767675] text-[24rpx] center my-[30rpx]" @click="showView = false">
      收起
      <wd-icon name="arrow-up" size="18px" custom-class="ml-[10rpx]" color="#999A9F"></wd-icon>
    </view>
  </template>
</template>

<script lang="ts" setup>
import { GetAttrInfo, ScenicCommodityTicketAttrDTO } from '@/service/order/order'

//21字一行

const showView = ref(false)
const openView = () => {
  if (!info.value) {
    getAttrInfo()
  }

  showView.value = true
}
const query = defineProps<{
  commodityId: string
  title?: string
  color?: string
}>()
const info = ref<ScenicCommodityTicketAttrDTO>()
const getAttrInfo = () => {
  GetAttrInfo(query.commodityId).then((res) => {
    info.value = res.data
  })
}

onMounted(() => {
  // openPop()
})
</script>

<style lang="scss" scoped>
//
</style>
