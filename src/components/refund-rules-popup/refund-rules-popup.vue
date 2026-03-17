<!--
 * @Author: Czy
 * @Date: 2025-01-09 10:28:00
 * @FilePath: /bikecat/src/components/refund-rules-popup/refund-rules-popup.vue
 *  
-->
<template>
  <view
    class="pl-[10rpx]"
    @click="openPop"
    :style="{ color: query.color ? query.color : '#FF5D15' }"
  >
    购买须知

    <wd-icon
      name="arrow-right"
      size="24rpx"
      :color="query.color ? query.color : '#FF5D15'"
    ></wd-icon>
  </view>
  <wd-popup v-model="showPop" custom-style="border-radius:32rpx" position="bottom">
    <view
      class="w-full sticky z-2 top-[0rpx] box-border bg-[#fff] p-30rpx flex justify-between items-center"
    >
      <view></view>
      <text class="text-[36rpx] ellipsis-2 hm-medium font-500">
        {{ query.title ?? '退改规则' }}
      </text>
      <!-- <wd-icon name="close-outline" size="22px" color="#CED5D8" @click="showPop = false"></wd-icon> -->
      <image
        src="https://hx-mp-res.hitrips.cn/museum-wechat/error-right.png"
        mode="scaleToFill"
        class="w-[36rpx] h-[36rpx] shrink-0"
        @click="showPop = false"
      />
    </view>
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] px-[30rpx] min-h-[448rpx] max-h-[75vh]">
      <view class="text-[32rpx] leading-[46rpx] relative hm-medium font-500">
        <text class="z-2">退改规则</text>

        <view
          class="w-[128rpx] z-[-1] h-[20rpx] absolute bottom-[0rpx] left-[2rpx] rounded-[6rpx]"
          style="background: linear-gradient(270deg, #19d4e0 0%, rgba(255, 255, 255, 0) 100%)"
        ></view>
      </view>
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
            class="px-[24rpx] rounded-t-[24rpx] w-auto text-[26rpx] bg-[#F8F8FA] flex border-style-solid border-[#d8d8d8] border-[1px]"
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
              class="px-[24rpx] w-auto text-[26rpx] bg-[#F8F8FA] flex"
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
            <view class="text-[#767675] text-[26rpx] mt-[12rpx]" v-else>
              {{ item?.refundRule || '-' }}
            </view>
          </template>
        </view>
        <!-- <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/refuse-rules.svg"
          mode="scaleToFill"
          class="w-[full] h-[525rpx]"
        /> -->
        <!-- <view class="text-[26rpx] text-[#767675] leading-[36rpx] mt-[10rpx]">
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
            class="w-[144rpx] h-[42rpx] shrink-0"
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
              <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
                {{ item.tag }}
              </view>
            </view>
            <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
            class="w-[144rpx] h-[42rpx] shrink-0"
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
              <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
                {{ item.tag }}
              </view>
            </view>
            <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
            class="w-[144rpx] h-[42rpx] shrink-0"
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
              <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
                {{ item.tag }}
              </view>
            </view>
            <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
              <view v-for="(desc, index) in item.desc" :key="index">
                {{ desc }}
              </view>
            </view>
          </view>
        </view>
      </template>

      <!-- 预定说明 -->
      <view
        class="rounded-[24rpx] mt-[46rpx]"
        v-if="info?.reservationDescriptionInfo.length > 0"
        style="border: 1px solid #d8d8d8"
      >
        <view
          class="bg-[#F8F8FA] rounded-t-[24rpx] px-[24rpx] py-[32rpx] text-[32rpx] font-bold text"
          style="border-bottom: 1px solid #d8d8d8"
        >
          预订说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.reservationDescriptionInfo"
          :key="index"
          :style="{
            'border-bottom':
              index != info?.reservationDescriptionInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
              {{ item.tag }}
            </view>
          </view>
          <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right leading-[34rpx] text-[26rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse> -->
          </view>
        </view>
      </view>

      <!-- 费用说明 -->
      <view
        class="rounded-[24rpx] mt-[46rpx]"
        v-if="info?.expenseDescriptionInfo.length > 0"
        style="border: 1px solid #d8d8d8"
      >
        <view
          class="bg-[#F8F8FA] rounded-t-[24rpx] px-[24rpx] py-[32rpx] text-[32rpx] font-bold"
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
            <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
              {{ item.tag }}
            </view>
          </view>
          <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right leading-[34rpx] text-[26rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse> -->
          </view>
        </view>
      </view>

      <!-- 使用说明 -->
      <view
        class="rounded-[24rpx] mt-[46rpx]"
        v-if="info?.useDescriptionInfo.length > 0"
        style="border: 1px solid #d8d8d8"
      >
        <view
          class="bg-[#F8F8FA] rounded-t-[24rpx] px-[24rpx] py-[32rpx] text-[32rpx] font-bold"
          style="border-bottom: 1px solid #d8d8d8"
        >
          使用说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.useDescriptionInfo"
          :key="index"
          :style="{
            'border-bottom':
              index != info?.useDescriptionInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
              {{ item.tag }}
            </view>
          </view>
          <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right leading-[34rpx] text-[26rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse> -->
          </view>
        </view>
      </view>

      <!-- 其他说明 -->
      <view
        class="rounded-[24rpx] mt-[46rpx]"
        v-if="info?.otherDescriptionInfo.length > 0"
        style="border: 1px solid #d8d8d8"
      >
        <view
          class="bg-[#F8F8FA] rounded-t-[24rpx] px-[24rpx] py-[32rpx] text-[32rpx] font-bold"
          style="border-bottom: 1px solid #d8d8d8"
        >
          其他说明
        </view>
        <view
          class="mx-[24rpx] w-auto text-[26rpx] py-[32rpx]"
          v-for="(item, index) in info?.otherDescriptionInfo"
          :key="index"
          :style="{
            'border-bottom':
              index != info?.otherDescriptionInfo.length - 1 ? '1px solid #d8d8d8' : '',
          }"
        >
          <view class="flex items-center">
            <wd-icon name="check-circle-filled" size="28rpx" color="#00D7E5"></wd-icon>
            <view class="ml-[6rpx] hm-medium font-500 text-[28rpx]">
              {{ item.tag }}
            </view>
          </view>
          <view class="text-[#767675] text-[26rpx] leading-[34rpx] mt-[16rpx]">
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
                  class="text-[#00D7E5] mx-1 flex-1 w-[600rpx] text-right leading-[34rpx] text-[26rpx]"
                >
                  {{ item.show ? '收起' : '展开' }}
                </view>
              </template>
            </wd-collapse> -->
          </view>
        </view>
      </view>

      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { GetAttrInfo, ScenicCommodityTicketAttrDTO } from '@/service/order/order'

//21字一行

const showPop = ref(false)
const openPop = () => {
  getAttrInfo()
  showPop.value = true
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
