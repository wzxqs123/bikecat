<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '出行人',
  },
}
</route>

<template>
  <z-paging ref="pagingRef">
    <template #top>
      <view
        class="bg-[#fff] mx-[32rpx] mt-[40rpx] !mb-[24rpx] rounded-[20rpx] flex items-center justify-center leading-[108rpx] text-[var(--wot-color-theme)] py-[33rpx]"
        @click="handleCreate"
      >
        <image
          src="https://hx-mp-res.hitrips.cn/museum-wechat/add-user-icon.png"
          mode="scaleToFill"
          class="w-[34rpx] h-[34rpx] mr-12rpx"
        />
        <!-- <wd-icon name="add" size="24rpx" custom-class="mr-12rpx"></wd-icon> -->
        <text class="text-[32rpx] leading-[32rpx] color-[#2F2F2F]">添加出行人</text>
      </view>
    </template>
    <view class="px-[32rpx]">
      <scroll-view :scroll-y="true" class="h-full">
        <wd-checkbox-group
          v-model="checkboxValue"
          @change="onCheckboxChange"
          custom-class="!bg-[transparent]"
        >
          <wd-checkbox
            v-for="item in travelersList"
            :key="item.travelerId"
            :modelValue="item.travelerId"
            custom-class="!flex !items-center  custom-Checkbox py-[32rpx] pl-[32rpx]"
            :disabled="
              limitTravelersNum > 1 &&
              !checkboxValue.includes(item.travelerId) &&
              checkboxValue?.length >= limitTravelersNum
            "
          >
            <!-- <view class="flex items-center w-[560rpx] justify-between py-[32rpx] pr-[32rpx]">
              <view class="text-[#666666] w-[90%] text-[26rpx] font-medium">
                <view class="flex items-center mb-[16rpx]">
                  <view
                    class="mr-[20rpx] text-[32rpx] max-w-[50%] ellipsis font-bold text-[#1E1E1E]"
                  >
                    {{ item.fullName }}
                  </view>
                  <view>{{ item.phone }}</view>
                </view>
                <view class="flex items-center" v-if="item.identity || item.certificateNumber">
                  <view class="mr-[32rpx]" v-if="item.identity">
                    {{ IdentityNameType[item.identity] }}
                  </view>
                  <view v-if="item.certificateNumber">身份证：{{ item.certificateNumber }}</view>
                </view>
              </view>
              <view class="w-[10%]">
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/edit.png"
                  mode="scaleToFill"
                  class="w-[26rpx] h-[26rpx]"
                  @click.stop="handleEdit(item)"
                />
              </view>
            </view> -->
            <view class="flex justify-between items-center">
              <view class="text-[#666666] w-[90%] text-[26rpx] font-medium">
                <view
                  class="flex items-center mb-[16rpx] pb-[20rpx]"
                  style="border-bottom: 1px solid #f3f4f8"
                >
                  <view
                    class="mr-[20rpx] text-[32rpx] max-w-[50%] ellipsis font-bold text-[#1E1E1E]"
                  >
                    {{ item.fullName }}
                  </view>
                  <!-- <view>{{ item.phone }}</view> -->
                </view>

                <view class="flex items-start flex-col" v-if="item.identity || item.phone">
                  <!-- <view class="mr-[32rpx]" v-if="item.identity">
          {{ IdentityNameType[item.identity] }}
        </view> -->
                  <view v-if="item.phone" class="my-[8rpx]">
                    手机号：{{ maskPhone(item.phone) }}
                  </view>

                  <view v-if="item.certificateNumber" class="my-[8rpx]">
                    身份证：{{ maskIdCard(item.certificateNumber) }}
                  </view>
                  <view v-else class="my-[8rpx] text-[#FF4222]">请补充个人信息</view>
                </view>
              </view>
              <view
                class="basis-[80rpx] h-[80rpx] shrink-0 flex items-center justify-center"
                @click.stop="handleEdit(item)"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/edit.png"
                  mode="scaleToFill"
                  class="w-[28rpx] h-[28rpx]"
                />
              </view>
            </view>
          </wd-checkbox>
        </wd-checkbox-group>
      </scroll-view>
    </view>

    <template #bottom>
      <view
        class="w-screen bg-white px-[58rpx] py-[12rpx] box-border"
        :style="{
          paddingBottom: 'env(safe-area-inset-bottom)',
        }"
      >
        <wd-button
          :disabled="checkboxValue?.length === 0"
          block
          custom-class="!mb-[12rpx]"
          size="large"
          @click="saveSelectTravelersInfo"
        >
          确认
        </wd-button>
      </view>
    </template>
  </z-paging>
</template>

<script lang="ts" setup>
import { GetTravelerList, IdentityNameType } from '@/service/travel'
import type { TravelBaseInfo } from '@/service/travel'
import { currRoute } from '@/utils/index'
const checkboxValue = ref([])
const travelersList = ref<TravelBaseInfo[]>([])
const limitTravelersNum = ref<number>(0) // 限制选择的出行人数
const pageType = ref<string>() // 页面类型

// 手机号脱敏：中间4位变成****
const maskPhone = (phone: string) => {
  if (!phone || phone.length < 11) return phone
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

// 身份证脱敏：第7位到第16位变成****
const maskIdCard = (idCard: string) => {
  if (!idCard || idCard.length < 16) return idCard
  return idCard.substring(0, 6) + '**********' + idCard.substring(16)
}

const getList = () => {
  GetTravelerList().then((res) => {
    travelersList.value = res.rows
  })
}

const handleEdit = (item: TravelBaseInfo) => {
  uni.navigateTo({
    url: `/pages/travelers-create/index?item=${JSON.stringify(item)}`,
  })
}

const handleCreate = () => {
  uni.navigateTo({
    url: `/pages/travelers-create/index`,
  })
}

const saveSelectTravelersInfo = () => {
  const selectedTravelersInfo = travelersList.value.filter((item) =>
    checkboxValue.value.includes(item.travelerId),
  )

  if (pageType.value === 'contacts') {
    uni.setStorageSync(
      'selectContactsInfo',
      JSON.stringify({ ...selectedTravelersInfo[0], isModified: false }),
    )
    uni.navigateBack()
  } else {
    // 标记用户已确认选择
    uni.setStorageSync('selectTravelers', JSON.stringify(selectedTravelersInfo))
    uni.setStorageSync('travelersConfirmed', 'true')

    // 清除临时缓存
    uni.removeStorageSync('currentFilledTravelers')

    // 使用 setTimeout 确保缓存写入完成后再返回
    setTimeout(() => {
      uni.navigateBack()
    }, 50)
  }
}

// checkbox change
const onCheckboxChange = ({ value }) => {
  if (limitTravelersNum.value === 1 && value.length > 0) {
    checkboxValue.value = [value.at(-1)]
  }
}

// 根据姓名和手机号反选出行人
const autoSelectTravelers = () => {
  const currentFilledInfo = uni.getStorageSync('currentFilledTravelers')
    ? JSON.parse(uni.getStorageSync('currentFilledTravelers'))
    : []

  if (currentFilledInfo.length > 0 && travelersList.value.length > 0) {
    const selectedIds: string[] = []

    currentFilledInfo.forEach((filledItem) => {
      const matchedTraveler = travelersList.value.find(
        (traveler) => traveler.fullName === filledItem.fullName,
        // && traveler.phone === filledItem.phone
      )

      if (matchedTraveler && matchedTraveler.travelerId) {
        selectedIds.push(matchedTraveler.travelerId)
      }
    })

    if (selectedIds.length > 0) {
      checkboxValue.value = selectedIds
      return
    }
  }

  // 如果没有匹配到，使用原有逻辑
  if (pageType.value === 'contacts') {
    const getStorageResult = uni.getStorageSync('selectContactsInfo')
      ? JSON.parse(uni.getStorageSync('selectContactsInfo'))
      : {}
    if (getStorageResult?.travelerId && !getStorageResult?.isModified) {
      checkboxValue.value = [getStorageResult?.travelerId]
    }
  } else {
    const getStorageResult = uni.getStorageSync('selectTravelers')
      ? JSON.parse(uni.getStorageSync('selectTravelers'))
      : []
    if (getStorageResult?.length) {
      checkboxValue.value = getStorageResult.map((item) => item.travelerId)
    }
  }
}

onShow(() => {
  const { query: { travelersNum, type } = {} } = currRoute()
  limitTravelersNum.value = Number(travelersNum) ?? 0
  pageType.value = type
  getList()

  // 延迟执行反选逻辑，确保列表已加载
  setTimeout(() => {
    if (type === 'contacts') {
      uni.setNavigationBarTitle({
        title: '选择联系人',
      })
    }
    autoSelectTravelers()
  }, 100)
})

// 页面卸载时清除临时缓存
onUnload(() => {
  // 只清除临时缓存，不清除 travelersConfirmed
  // travelersConfirmed 会在订单填写页的 onShow 中读取后清除
  uni.removeStorageSync('currentFilledTravelers')
  // 注意：不清除 beforeSelectTravelersState，让订单填写页的 onShow 来处理
})
</script>

<style lang="scss" scoped>
:deep(.wd-checkbox__label) {
  flex: 1;
}
:deep(.wd-checkbox__txt) {
  width: 100%;
}
:deep(.custom-Checkbox) {
  padding-left: 26rpx;
  background-color: #fff;
  border-radius: 20rpx;
  .wd-checkbox__shape {
    border: 2rpx solid #00d7e5;
  }
  .wd-checkbox__label {
    margin-left: 24rpx;
  }
}
</style>
