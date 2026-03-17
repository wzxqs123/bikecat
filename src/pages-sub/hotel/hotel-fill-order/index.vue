<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '订单确认',
    navigationStyle: 'custom',
    disableScroll: true,
  },
}
</route>

<template>
  <view class="h-[100vh] flex flex-col justify-between custom-bg">
    <!-- 全屏遮罩，阻止 loading 时的点击 -->
    <view
      v-if="pageLoading"
      class="fixed inset-0 z-[99]"
      @click.stop.prevent
      @touchmove.stop.prevent
    ></view>
    <view class="mb-[30rpx]">
      <fly-navbar noFixed textColor="#000" returnButColorClass="text-[#000]">
        <view class="flex justify-between items-start break-all box-border w-full pl-[44px]">
          {{ hotelDetail.hotelName }}
        </view>
      </fly-navbar>
    </view>

    <view class="flex-auto h-0 flex flex-col justify-between">
      <view class="flex-auto h-0">
        <scroll-view scroll-y class="h-full px-[30rpx] box-border">
          <view class="bg-[#fff] mb-[20rpx] p-[30rpx] rounded-[24rpx]">
            <view class="flex items-center justify-between mb-[14rpx]">
              <view class="text-[32rpx] flex-auto w-0 truncate mr-[10rpx] font-bold">
                {{ selHotelRoom?.name ?? '-' }}
              </view>
              <text class="text-[24rpx] text-[#006790]" @click="openFacilities">房型详情</text>
            </view>
            <view v-if="props.type == 'hourly'" class="text-[26rpx]">
              {{ selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.earliestLiveTime }}-{{
                selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.latestLiveTime
              }}可住，其中任选 {{ selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.stayTime }}小时
            </view>
            <!-- 早餐床型 - 骨架屏/真实数据 -->
            <view v-if="pageLoading" class="mb-[30rpx]">
              <wd-skeleton :row-col="[{ width: '50%', height: '24rpx' }]" />
            </view>
            <view v-else class="text-[#767675] text-[24rpx] mb-[30rpx]">
              <text class="mr-[6rpx]">
                {{
                  selHotelRoom?.ratePlans?.[rpIndex]?.breakfastCount
                    ? `${selHotelRoom?.ratePlans?.[rpIndex]?.breakfastCount}份早餐`
                    : '无早餐'
                }}
              </text>
              <text class="mr-[6rpx]">{{ selHotelRoom?.bedType ?? '-' }}</text>
            </view>
            <view class="flex justify-between items-center">
              <view class="">
                <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">入住</view>
                <view class="leading-[45rpx] text-[32rpx] font-bold">
                  {{ dayjs(hotelDateRange.arrivalDate).format('MM月DD日') }}
                </view>
              </view>
              <view
                class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
              ></view>
              <view
                class="border-[2rpx] border-solid border-[#2F2F2F] h-[36rpx] w-[96rpx] flex items-center justify-center text-[22rpx] leading-[36rpx] hm-medium font-500 rounded-[18rpx]"
              >
                <template v-if="props.type == 'hourly'">
                  {{ selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.stayTime }}小时
                </template>

                <template v-else>
                  共{{
                    dayjs(hotelDateRange.departureDate).diff(
                      dayjs(hotelDateRange.arrivalDate),
                      'day',
                    )
                  }}晚
                </template>
              </view>
              <view
                class="border-x-0 border-b-0 border-t-[2rpx] border-dashed border-[#999A9F] shrink grow flex-auto mx-[30rpx]"
              ></view>
              <view class="">
                <view class="text-[#999A9F] leading-[36rpx] text-[24rpx]">离店</view>
                <view class="leading-[45rpx] text-[32rpx] font-bold">
                  {{
                    dayjs(
                      props.type == 'hourly'
                        ? hotelDateRange.arrivalDate
                        : hotelDateRange.departureDate,
                    ).format('MM月DD日')
                  }}
                </view>
              </view>
            </view>
            <view class="h-[2rpx] my-[20rpx] bg-[#F3F4F8]"></view>
            <!-- 取消- 骨架屏/真实数据 -->
            <template v-if="pageLoading">
              <wd-skeleton
                :row-col="[{ width: '40%', height: '24rpx' }]"
                custom-class="mb-[8rpx]"
              />
              <wd-skeleton :row-col="[{ width: '100%', height: '24rpx' }]" />
            </template>
            <template v-else>
              <view
                v-if="selHotelRoom.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelTag"
                class="flex items-center gap-x-[8rpx]"
              >
                <image :src="cancelIcon" mode="scaleToFill" class="w-[30rpx] h-[30rpx] shrink-0" />
                <view
                  class="text-[24rpx] leading-[30rpx]"
                  :class="
                    getCancelItem(
                      selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelTag,
                      selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.shortDesc2,
                    ).includes('免费')
                      ? 'text-[#006790]'
                      : 'text-[#FF4222]'
                  "
                >
                  {{
                    getCancelItem(
                      selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelTag,
                      selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.shortDesc2,
                    )
                  }}
                </view>
              </view>

              <view class="flex items-center gap-x-[8rpx] mt-[16rpx]">
                <image
                  class="w-[31rpx] h-[32rpx]"
                  src="https://hx-mp-res.hitrips.cn/bikecat/cancel-clock.png"
                  mode="scaleToFill"
                />
                <text class="text-[24rpx] leading-[30rpx] text-[#555555]">
                  预计30分钟内确认订单
                </text>
              </view>
            </template>
          </view>

          <view class="mb-[20rpx]">
            <view class="bg-[#fff] pt-[30rpx] rounded-[24rpx] relative">
              <view class="flex items-center justify-between px-[30rpx] mb-[26rpx]">
                <text class="text-[36rpx] font-bold">入住人信息</text>
                <view v-if="pageLoading">
                  <wd-skeleton :row-col="[{ width: '140rpx', height: '44rpx' }]" />
                </view>
                <view v-else class="flex items-center">
                  <wd-icon
                    @click="changeRoomNumber('minus')"
                    name="minus-circle"
                    size="22px"
                    :color="roomNumber === 1 ? '#999A9F' : '#00D7E5'"
                  ></wd-icon>
                  <text class="inline-block mx-[30rpx] text-[30rpx]">{{ roomNumber }}间</text>
                  <wd-icon
                    @click="changeRoomNumber('add')"
                    name="add-circle1"
                    size="22px"
                    :color="
                      roomNumber == selHotelRoom?.ratePlans?.[rpIndex].inv || roomNumber == 5
                        ? '#999A9F'
                        : '#00D7E5'
                    "
                  ></wd-icon>
                </view>
              </view>
              <!-- 骨架屏内容 -->
              <view v-if="pageLoading" class="px-[30rpx] pb-[30rpx]">
                <view class="flex items-center py-[26rpx]">
                  <view class="flex items-center gap-x-8rpx !w-[200rpx]">
                    <text class="text-[#2F2F2F] text-[30rpx]">入住人</text>
                    <wd-icon name="info-circle" size="18px" color="#999999"></wd-icon>
                  </view>
                  <wd-skeleton
                    :row-col="[{ width: '100%', height: '40rpx' }]"
                    custom-class="flex-1"
                  />
                </view>
                <view class="h-[1px] w-full bg-[#F3F4F8]"></view>
                <view class="flex items-center py-[26rpx]">
                  <view class="text-[#2F2F2F] text-[30rpx] !w-[200rpx]">手机号</view>
                  <wd-skeleton
                    :row-col="[{ width: '100%', height: '40rpx' }]"
                    custom-class="flex-1"
                  />
                </view>
                <view v-if="props.type == 'hourly'">
                  <view class="h-[1px] w-full bg-[#F3F4F8]"></view>
                  <view class="flex items-center py-[26rpx]">
                    <view class="text-[#2F2F2F] text-[30rpx] !w-[200rpx]">入住时段</view>
                    <wd-skeleton
                      :row-col="[{ width: '100%', height: '40rpx' }]"
                      custom-class="flex-1"
                    />
                  </view>
                </view>
              </view>
              <!-- 正常表单内容 -->
              <view v-else class="flex items-center gap-x-[32rpx] pr-[30rpx] pl-[30rpx]">
                <wd-form
                  ref="form"
                  :model="formModel"
                  :resetOnChange="false"
                  custom-class="flex-[1]"
                >
                  <wd-input
                    use-label-slot
                    v-for="(item, index) in formModel.nameList"
                    :key="item.key + '-' + index"
                    :prop="'nameList.' + index + '.value'"
                    label-width="200rpx"
                    clearable
                    v-model="item.value"
                    placeholder="请填写入住人姓名"
                    :maxlength="25"
                    :rules="[
                      {
                        required: false,
                        validator: (val) => nameValidator(val, index),
                        message: '入住人姓名不得为空',
                      },
                    ]"
                    :custom-input-class="
                      formModel.nameList[index].isError
                        ? '!bg-[rgba(255,66,34,0.1)] !pl-[20rpx]'
                        : '!pl-[20rpx]'
                    "
                    @blur="({ value }) => handleNameBlur(value, index)"
                    custom-class="!pl-[0rpx] !pr-0 !py-[26rpx]"
                    placeholderClass="!text-[#999A9F] text-[28rpx]"
                  >
                    <template #label>
                      <view class="flex items-center gap-x-8rpx">
                        <text>
                          {{ formModel.nameList?.length > 1 ? '房间' + (index + 1) : '入住人' }}
                        </text>
                        <wd-icon
                          v-if="index === 0"
                          name="info-circle"
                          size="18px"
                          color="#999999"
                          @click="openNameFillInfoPopup"
                        ></wd-icon>
                      </view>
                    </template>
                  </wd-input>
                  <view class="h-[1px] w-full bg-[#F3F4F8]"></view>
                  <wd-input
                    label="手机号"
                    label-width="200rpx"
                    prop="phone"
                    clearable
                    v-model="formModel.phone"
                    placeholder="用于接收预定信息"
                    :rules="[
                      { required: false, validator: phoneValidator, message: '手机号码不得为空' },
                    ]"
                    @blur="handleBlur(`phone`)"
                    custom-class="!pl-[0rpx] !pr-0 !py-[26rpx]"
                    :custom-input-class="
                      formModel.phoneIsError
                        ? '!bg-[rgba(255,66,34,0.1)] !pl-[20rpx]'
                        : '!pl-[20rpx]'
                    "
                    placeholderClass="!text-[#999A9F] text-[28rpx]"
                  />

                  <!-- 入住时段 -->
                  <view v-if="props.type == 'hourly'">
                    <view class="h-[1px] w-full bg-[#F3F4F8] mb-[26rpx]"></view>
                    <view class="flex items-center w-full items-center justify-between">
                      <view class="text-[#2F2F2F] text-[30rpx] leading-[45rpx] !w-[208rpx]">
                        入住时段
                      </view>

                      <view
                        class="ml-[20rpx] flex-1 h-[120rpx] flex items-center"
                        @click="showTimeSlotPicker = true"
                      >
                        <view v-if="hourRoomForm.earliestLiveTime" class="text-[28rpx] ml-[20rpx]">
                          {{ hourRoomForm.earliestLiveTime }}-{{
                            hourRoomForm.latestLiveTime
                          }}
                          连住{{ hourRoomForm.stayTime }}小时
                        </view>

                        <view v-else class="h-[120rpx] ml-[20rpx]">
                          <view class="text-[#999A9F] text-[28rpx] leading-[33rpx]">
                            请选择入住时段
                          </view>
                          <view class="text-[#595959] text-[24rpx] leading-[28rpx]">
                            您可入住
                            {{ selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.stayTime }}
                            小时，最晚{{
                              selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.latestLiveTime
                            }}
                            离店
                          </view>
                        </view>
                      </view>
                    </view>
                  </view>
                </wd-form>
                <wd-icon
                  @tap="handleAddPerson"
                  name="user-circle"
                  size="22px"
                  color="#00D7E5"
                ></wd-icon>
              </view>
              <!-- loading 遮罩 -->
              <view
                v-if="pageLoading"
                class="absolute inset-0 flex items-center justify-center bg-[rgba(255,255,255,0.8)] rounded-[24rpx]"
              >
                <!-- <view class="flex flex-col items-center">
                  <wd-loading type="ring" color="#999" />
                  <text class="text-[#595959] text-[26rpx] mt-[16rpx]">加载中...</text>
                </view> -->
              </view>
            </view>
          </view>

          <view
            class="bg-[#fff] p-[30rpx] rounded-[24rpx] flex items-center justify-between"
            @click="openMustRead"
          >
            <template v-if="hotelDetail.bookingNoticeFacilities?.length > 0">
              <view class="flex flex-col">
                <view
                  class="max-w-[465rpx] text-[28rpx] leading-[39rpx] truncate"
                  v-for="(item, idx) in hotelDetail.bookingNoticeFacilities"
                  :key="idx"
                >
                  {{ item.facilityName }}
                </view>
              </view>
            </template>
            <div v-else>仅接待大陆客人</div>

            <view class="text-[24rpx] flex items-center shrink-0">
              <view class="text-[#FF5D15] leading-[34rpx] mr-[8rpx]">订房必读</view>
              <wd-icon name="arrow-right" size="14px"></wd-icon>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>

    <view
      :style="{
        boxShadow: '0rpx -4rpx 12rpx 2rpx rgba(0, 0, 0, 0.08)',
        paddingBottom: 'calc(env(safe-area-inset-bottom) + 20rpx)',
      }"
      class="px-[30rpx] pt-[20rpx] bg-[#ffffff] flex items-center justify-between sticky bottom-0 left-0 right-0 z-[9]"
    >
      <view class="flex items-center">
        <text class="text-[26rpx] mr-[12rpx]">在线付</text>
        <view>
          <text class="text-[28rpx] color-[#FF4222]">￥</text>
          <text class="hm-medium-500 text-[42rpx] color-[#FF4222]" v-if="!pageLoading">
            {{ (selHotelRoom.ratePlans?.[rpIndex].totalShowPrice * roomNumber).toFixed(2) }}
          </text>
        </view>
      </view>
      <view class="flex items-center gap-x-[14rpx]">
        <view class="flex items-center gap-x-[6rpx]">
          <text class="text-[#9E9E9E] text-[24rpx]" @click="openOrderCostDetails">明细</text>
          <wd-img
            width="16rpx"
            height="16rpx"
            src="https://hx-mp-res.hitrips.cn/museum-wechat/gray-right.png"
            mode="aspectFill"
            custom-class="shrink-0"
          />
        </view>
        <wd-button v-if="pageLoading" size="large" custom-class="!bg-[#FF5D15]">···</wd-button>
        <wd-button v-else size="large" @click="handlePay" custom-class="!bg-[#FF5D15]">
          立即预定
        </wd-button>
      </view>
    </view>

    <orderCostDetailsPopup
      ref="orderCostDetailsRef"
      :roomNumber="roomNumber"
    ></orderCostDetailsPopup>
    <confirmOrderInfoPopup
      ref="confirmOrderInfoPopupRef"
      :roomNumber="roomNumber"
      :type="props.type"
      :hourRoomForm="hourRoomForm"
      @onClose="onClose"
      :maskClosable="false"
    ></confirmOrderInfoPopup>
    <bookRoomReadPopup ref="bookRoomReadPopupRef"></bookRoomReadPopup>
    <nameFillInfoPopup ref="nameFillInfoPopupRef"></nameFillInfoPopup>
    <room-rp-pop
      ref="roomRpRop"
      :facilities="hotelDetail?.facilities"
      :swiperList="swiperList"
      :roomItem="selHotelRoom"
      :checkArr="[
        props?.type == 'hourly'
          ? `${selHotelRoom?.ratePlans?.[0]?.hourRule?.earliestLiveTime || ''}`
          : hotelDetail?.checkInTime,
        props?.type == 'hourly'
          ? `${selHotelRoom?.ratePlans?.[0]?.hourRule?.latestLiveTime || ''}`
          : hotelDetail?.checkOutTime,
      ]"
      :hideBtn="true"
      :roomDetail="hotelDetail"
    />
  </view>
  <!-- 时间段选择器 -->
  <time-slot-picker
    v-model="showTimeSlotPicker"
    :start-time="selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.earliestLiveTime"
    :end-time="selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.latestLiveTime"
    :stay-time="selHotelRoom?.ratePlans?.[rpIndex]?.hourRule?.stayTime"
    :selected-slot="hourRoomForm"
    :selected-date="hotelDateRange.arrivalDate"
    @confirm="handleTimeSlotConfirm"
  />
  <CheckPopup
    ref="checkRef"
    :type="popupType"
    :roomItem="useHotelFillOrder().selHotelRoom"
    @check-fail="handleCheckFail"
    @check-success="handleCheckSuccess"
    @check-cancel="handleCheckFail"
    :roomNumber="roomNumber"
  ></CheckPopup>

  <wd-overlay :show="checkShow">
    <view class="wrapper">
      <loading-logo />
    </view>
  </wd-overlay>
  <room-detail-tabs
    ref="roomDetailTabsRef"
    :mustReadData="mustReadData"
    :swiperList="swiperList"
    :roomItem="selHotelRoom"
    :checkArr="[
      props?.type == 'hourly'
        ? `${selHotelRoom?.ratePlans?.[0]?.hourRule?.earliestLiveTime || ''}`
        : hotelDetail?.checkInTime,
      props?.type == 'hourly'
        ? `${selHotelRoom?.ratePlans?.[0]?.hourRule?.latestLiveTime || ''}`
        : hotelDetail?.checkOutTime,
    ]"
    :roomDetail="hotelDetail"
  />
</template>

<script lang="ts" setup>
import orderCostDetailsPopup from './components/order-cost-details-popup.vue'
import confirmOrderInfoPopup from './components/confirm-order-info-popup.vue'
import bookRoomReadPopup from './components/book-room-read-popup.vue'
import nameFillInfoPopup from './components/name-fill-info-popup.vue'
import { navigateTo } from '@/utils/navigateTo'
import { useToast, useMessage } from 'wot-design-uni'
import { isMobile } from '@/utils/validator'
import { reactive, ref } from 'vue'
import { useHotelFillOrder, useSearchStore, useSysStore } from '@/store'
import { hotelOrderCreate } from '@/service/hotel/hotel'
import { GetOrderContactInfo, ContinuePay, CheckOrder } from '@/service/order/order'
import { OrderTypeEnum } from '@/service/order/order.d'
import dayjs from 'dayjs'
import calendar from 'dayjs/plugin/calendar'
import CheckPopup, { type PopupType } from '@/components/check-popup/check-popup.vue'
// import { cancelRequest } from '@/utils/http'
dayjs.extend(calendar)
const checkShow = ref(false)
const pageLoading = ref(true) // 页面加载状态

const message = useMessage()
const toast = useToast()
const { selHotelRoom, rpIndex } = useHotelFillOrder()

const hotelDetail = computed(() => useHotelFillOrder().hotelDetail)

const { hotelDateRange } = useSearchStore()
const roomNumber = ref(1) // 入住间数
const orderCostDetailsRef = ref()
const confirmOrderInfoPopupRef = ref()
const bookRoomReadPopupRef = ref()
const nameFillInfoPopupRef = ref()
const forcedOrder = ref(true) // 是否检查相同信息的待付款订单

// 房间图片直接从 selHotelRoom 中获取
const swiperList = computed(() => {
  if (selHotelRoom?.imageList && selHotelRoom.imageList.length > 0) {
    return selHotelRoom.imageList.map((img) => img.locations?.[0]?.url).filter(Boolean)
  }
  return []
})

// 时间段选择器
const showTimeSlotPicker = ref(false)
const selectedTravelersList = ref([])
const form = ref()
const hasInitialized = ref(false) // 标记是否已经初始化过数据
interface NameItem {
  key: number
  value: string
  isError: boolean
}
const formModel = reactive<{
  phone: string
  phoneIsError: boolean
  nameList: NameItem[]
}>({
  phone: '',
  phoneIsError: false,
  nameList: [
    {
      key: Date.now(),
      value: '',
      isError: false,
    },
  ],
})
const emit = defineEmits(['check-fail'])
// 可定检查弹窗类型
const checkRef = ref()
const popupType = ref<PopupType>('priceChange')

const roomRpRop = ref()
const props = defineProps<{
  type: string
}>()

const roomDetailTabsRef = ref()
const mustReadData = ref<any>(null)

const openFacilities = () => {
  // roomRpRop.value.openPop(rpIndex ?? 0)
  // 同时准备订房必读数据，以便用户切换 tab 时能看到数据
  mustReadData.value = {
    checkInTime:
      (hotelDetail.value as any)?.checkInTime ||
      (hotelDetail.value as any)?.policies?.checkin?.beginTime,
    checkOutTime:
      (hotelDetail.value as any)?.checkOutTime ||
      (hotelDetail.value as any)?.policies?.checkout?.time,
    receptionPolicy: (hotelDetail.value as any)?.bookingNoticeFacilities?.map(
      (item) => item.facilityName,
    ),
    importantNotice: (hotelDetail.value as any)?.description,

    petPolicy: (hotelDetail.value as any)?.petPolicy,
    frontDeskService: (hotelDetail.value as any)?.frontDeskServiceDesc,
    idCardTips: null, // 证件提示暂无对应字段
    bookingNotice: null, // 订房须知暂无对应字段

    cityInfoList: hotelDetail.value?.notices?.filter((item) => item.category === 'City') || [], //城市通知
    hotelInfoList: hotelDetail.value?.notices?.filter((item) => item.category === 'Hotel') || [], //酒店通知
    depositPolicy: (hotelDetail.value as any)?.depositPolicy || null, // 收费说明
    checkinPolicies: (hotelDetail.value as any)?.checkinPolicies || null,
  }
  roomDetailTabsRef.value?.openPop(rpIndex ?? 0)
}
// 打开订房必读 - 直接使用酒店详情数据，不再调用接口
const openMustRead = () => {
  // 从 hotelDetail 构建订房必读数据，格式与酒店信息页面一致
  mustReadData.value = {
    checkInTime:
      (hotelDetail.value as any)?.checkInTime ||
      (hotelDetail.value as any)?.policies?.checkin?.beginTime,
    checkOutTime:
      (hotelDetail.value as any)?.checkOutTime ||
      (hotelDetail.value as any)?.policies?.checkout?.time,
    receptionPolicy: (hotelDetail.value as any)?.bookingNoticeFacilities?.map(
      (item) => item.facilityName,
    ),
    importantNotice: (hotelDetail.value as any)?.description,

    petPolicy: (hotelDetail.value as any)?.petPolicy,
    frontDeskService: (hotelDetail.value as any)?.frontDeskServiceDesc,
    idCardTips: null, // 证件提示暂无对应字段
    bookingNotice: null, // 订房须知暂无对应字段
    cityInfoList: hotelDetail.value?.notices?.filter((item) => item.category === 'City') || [], //城市通知
    hotelInfoList: hotelDetail.value?.notices?.filter((item) => item.category === 'Hotel') || [], //酒店通知
    depositPolicy: (hotelDetail.value as any)?.depositPolicy || null, // 收费说明
    checkinPolicies: (hotelDetail.value as any)?.checkinPolicies || null,
  }
  console.log('mustReadData', mustReadData.value)

  roomDetailTabsRef.value?.openMustRead()
}
// 改变数量
const changeRoomNumber = (type: string) => {
  if (roomNumber.value === 1 && type === 'minus') return
  if (
    (roomNumber.value == selHotelRoom?.ratePlans?.[rpIndex].inv || roomNumber.value === 5) &&
    type === 'add'
  )
    return

  if (type === 'add') {
    roomNumber.value++
    formModel.nameList.push({
      key: Date.now(),
      value: '',
      isError: false,
    })
    form.value!.validate(`nameList.${formModel.nameList.length - 1}.value`)
  } else {
    roomNumber.value--
    formModel.nameList.splice(formModel.nameList.length - 1, 1)
  }
}
const flag = ref(true)
const errorCode = ['1949006014', '1949006015', '1949006016', '1949006018']

const traceId = ref(0)

const hourRoomForm = ref<{
  earliestLiveTime: string
  latestLiveTime: string
  stayTime: string | number
}>({
  earliestLiveTime: '',
  latestLiveTime: '',
  stayTime: '',
})
const hourRoomFormError = ref(false) // 入住时段错误提示

// 抽取 CheckOrder 验证方法
const checkOrderAvailability = async (): Promise<boolean> => {
  try {
    const checkParams = {
      arrivalDate: hotelDateRange.arrivalDate,
      departureDate: hotelDateRange.departureDate,
      hotelId: hotelDetail.value?.hotelId,
      hixRatePlan: selHotelRoom?.ratePlans?.[rpIndex],
    }
    uni.showToast({
      title: '加载中...', //显示的文字
      duration: 60000, //显示多少时间，默认1500毫秒
      icon: 'loading', //自定义显示的图标，默认成功success，错误error,加载loading，不显示图标是none
    })

    const checkRes = await CheckOrder(checkParams as any)

    if (checkRes.code === 200 && !checkRes.data?.available) {
      if (checkRes.data?.hixRatePlan) {
        // 价格变动
        popupType.value = 'priceChange'
      } else {
        // 库存变动
        popupType.value = 'stockChange'
      }
      checkRef.value.openPop(rpIndex ?? 0, checkRes.data?.hixRatePlan)
      return false
    }

    if (checkRes.code !== 200 || !checkRes.data?.available) {
      popupType.value = 'fail'
      checkRef.value.openPop(rpIndex ?? 0)
      return false
    }

    return true
  } catch (error) {
    toast.error('下单失败')
    return false
  } finally {
    uni.hideToast()
  }
}

// onUnmounted(() => {
//   cancelRequest({
//     method: 'post',
//     url: '/command/bikecat/product/hotelOrder/check',
//     params: {
//       arrivalDate: hotelDateRange.arrivalDate,
//       departureDate: hotelDateRange.departureDate,
//       hotelId: hotelDetail.value.hotelId,
//       hixRatePlan: selHotelRoom?.ratePlans?.[rpIndex],
//     },
//   })
// })

const handlePay = () => {
  form.value.validate().then(async ({ valid }) => {
    // 如果是钟点房，验证入住时段
    // if (props.type === 'hourly' && !hourRoomForm.value.earliestLiveTime) {
    //   hourRoomFormError.value = true
    //   return
    // }
    // hourRoomFormError.value = false

    if (valid) {
      // 先调用 CheckOrder 接口验证
      // const isAvailable = await checkOrderAvailability()
      // if (!isAvailable) return

      createOrder()
    }
  })
}

const onSubscribe = () => {
  return new Promise((resolve, reject) => {
    uni.getSetting({
      withSubscriptions: true,
      success(res) {
        console.log(res, '订阅信息', res.subscriptionsSetting)
        if (!res.subscriptionsSetting.mainSwitch) {
          uni.showModal({
            title: '您未开启消息订阅',
            content: '为了给您提供更好的服务，请您授权消息订阅',
            success: (res2) => {
              if (res2.confirm) {
                uni.openSetting({
                  success(res) {
                    console.log('打开设置页', res.authSetting)
                    // eslint-disable-next-line prefer-promise-reject-errors
                    reject()
                  },
                })
              } else {
                resolve(true)
                // eslint-disable-next-line prefer-promise-reject-errors
              }
            },
          })
        } else {
          uni.requestSubscribeMessage({
            tmplIds: [
              'l9ADb0Hhj8H8cviKru0iXHr1deUJJNdjF7Gn44YW7XE',
              'lcpIpUziwiAecSQkiC4nYcY46rmsquQ0UrM3zQ6wcOU',
            ],
            success(res: any) {
              console.log('requestSubscribeMessage 订阅信息', res)
              if (
                res?.lcpIpUziwiAecSQkiC4nYcY46rmsquQ0UrM3zQ6wcOU === 'accept' ||
                res?.l9ADb0Hhj8H8cviKru0iXHr1deUJJNdjF7Gn44YW7XE === 'accept'
              ) {
                // 用户点击确定后
                console.log('用户订阅点击确定按钮')
                // toast.show('订阅消息 成功')
                resolve(true)
                // 后端接口
              } else {
                console.log('拒绝，不会再弹出弹框 只能去设置页膝盖')
                uni.showModal({
                  title: '您未开启消息订阅',
                  content: '为了给您提供更好的服务，请您授权消息订阅',
                  success: (res2) => {
                    if (res2.confirm) {
                      uni.openSetting({
                        success(res) {
                          console.log('打开设置页', res.authSetting)
                          // eslint-disable-next-line prefer-promise-reject-errors
                          reject()
                        },
                      })
                    } else {
                      resolve(true)
                      // eslint-disable-next-line prefer-promise-reject-errors
                    }
                  },
                })
              }
            },
            fail(errMessage) {
              // toast.show('订阅消息 失败')
              console.log('订阅消息 失败 ', errMessage)
            },
            complete(errMessage) {
              console.log('成功 失败都执行 ', errMessage)
            },
          })
        }
      },
    })
  })
}

// 调用创建订单接口
const createOrder = () => {
  openConfirmOrderInfoPopup()
  isFirstCheck.value = false
  const travelersList = formModel.nameList.map((item) => {
    return {
      fullName: item.value,
      phone: formModel.phone,
    }
  })

  let hotelOrderBizInfo: any = {
    numberOfRooms: roomNumber.value,
    arrivalDate: dayjs(hotelDateRange.arrivalDate).format('YYYY-MM-DD'),
    departureDate: dayjs(hotelDateRange.departureDate).format('YYYY-MM-DD'),
    hotelId: hotelDetail.value.hotelId,
    // review: hotelDetail.value.review,
    bedType: selHotelRoom?.bedType,
    roomArea: selHotelRoom?.area,
    roomDescription: selHotelRoom?.description,
    hotelName: hotelDetail.value.hotelName,
    hotelImageUrl: hotelDetail.value.thumbNailUrl,
    address: hotelDetail.value.address,
    lat: hotelDetail.value.latitude,
    lng: hotelDetail.value.longitude,
    phone: hotelDetail.value.phone,
    cityName: hotelDetail.value.cityName,
    city: hotelDetail.value.city,
    hixRatePlan: selHotelRoom?.ratePlans?.[rpIndex],
    capacity: selHotelRoom?.capacity,
    checkInTime: hotelDetail.value?.checkInTime,
    checkOutTime: hotelDetail.value?.checkOutTime,
  }
  if (props?.type == 'hourly') {
    const selectCheckTimeDetail = {
      earliestLiveTime: hourRoomForm.value.earliestLiveTime,

      latestLiveTime: hourRoomForm.value.latestLiveTime,
      stayTime: hourRoomForm.value.stayTime,
    }

    hotelOrderBizInfo.selectCheckTimeDetail = selectCheckTimeDetail
  }

  traceId.value = traceId.value + 1
  // hotelOrderBizInfo.hixRatePlan.totalShowPrice = 1 //测试
  hotelOrderCreate({
    travelersList,
    hotelOrderBizInfo,
    forced: forcedOrder.value,
    traceId: String(traceId.value),
  })
    .then((res) => {
      if (!flag.value) return

      if (errorCode.includes(res.errorCode)) {
        return message
          .alert({
            msg: '价格变动，请重新下单',
            title: '预订失败',
          })
          .then(() => {
            useSysStore().isRefreshRp = true

            uni.navigateBack()
          })
      } else if (res.errorCode == '109001000') {
        return message
          .alert({
            msg: '网络异常，请重新下单',
            title: '预订失败',
          })
          .then(() => {
            useSysStore().isRefreshRp = true

            uni.navigateBack()
          })
      } else if (res.code !== 200) {
        // toast.show(res.msg)
        return message
          .alert({
            msg: res.errorMsg,
            title: res.msg,
          })
          .then(() => {
            useSysStore().isRefreshRp = true

            uni.navigateBack()
          })
      } else if (!res?.data?.orderId && !res?.data?.oldOrderId && !res?.data?.hixRatePlan) {
        confirmOrderInfoPopupRef.value?.closePopup?.()
        popupType.value = 'stockChange'
        checkRef.value.openPop(rpIndex ?? 0)

        return
      } else if (!res?.data?.orderId && res?.data?.hixRatePlan) {
        confirmOrderInfoPopupRef.value?.closePopup?.()
        popupType.value = 'priceChange'
        checkRef.value.openPop(rpIndex ?? 0, res?.data?.hixRatePlan)

        return
      }

      const { oldOrderId, orderId, traceId: traceIdRes } = res?.data || {}
      if (Number(traceIdRes) != traceId.value) return
      if (oldOrderId) {
        // 有相同的订单
        message
          .confirm({
            msg: '发现您有一个相同的待付款订单，重复下单可能享受不了最低价格',
            confirmButtonText: '继续提交',
            cancelButtonText: '查看订单',
          })
          .then(() => {
            // 点击了确定按钮 继续提交
            forcedOrder.value = false
            handlePay()
          })
          .catch(() => {
            // 点击了取消按钮 查看订单

            navigateTo('/pages-sub/my-order/index', { type: 1 }, 'redirectTo')
          })
      } else {
        onPay(orderId)
      }
    })
    .catch((err) => {
      // 处理超时错误
      confirmOrderInfoPopupRef.value?.closePopup?.()
      popupType.value = 'fail'
      checkRef.value.openPop(rpIndex ?? 0)
    })
}

// 去支付
const onPay = (orderId: string) => {
  if (!orderId) return
  ContinuePay({ orderId }).then((res) => {
    uni.requestPayment({
      ...res?.data,
      package: res?.data?.dataPackage,
      success: async () => {
        toast.show({
          msg: '支付成功',
          opened: () => {},
        })
        // 订阅消息，不管成功失败都跳转到订单详情页
        await onSubscribe().finally(() => {
          setTimeout(() => {
            uni.redirectTo({
              url: `/pages/order-details-hotel/index?orderId=${orderId}`,
            })
          }, 100)
        })
      },
      fail: () => {
        setTimeout(() => {
          uni.redirectTo({
            url: `/pages/order-details-hotel/index?orderId=${orderId}`,
          })
        }, 100)
      },
    } as any)
  })
}
const handleTimeSlotConfirm = (slot: any) => {
  uni.showToast({
    title: `已选择：${slot.label}，连住${slot.durationText}`,
    icon: 'none',
    duration: 2000,
  })

  hourRoomForm.value = {
    earliestLiveTime: slot.startTime,
    latestLiveTime: slot.endTime,
    stayTime: slot.duration,
  }
  hourRoomFormError.value = false // 清除错误提示
}
// 手机号验证
const phoneValidator = (val) => {
  formModel.phoneIsError = true
  if (!val) {
    return Promise.reject('手机号码不得为空')
  }
  const result = isMobile(val)
  if (!result) {
    return Promise.reject('请输入正确的手机号')
  }
  formModel.phoneIsError = false
  return Promise.resolve()
}
// 名字验证
const nameValidator = (val, index) => {
  formModel.nameList[index].isError = true
  if (!val) {
    return Promise.reject('入住人姓名不得为空')
  }
  if (val.length < 2 || val.length > 30) {
    return Promise.reject('请输入2-30个中文字符')
  }
  formModel.nameList[index].isError = false
  return Promise.resolve()
}
const handleBlur = (prop: string) => {
  form.value!.validate(prop)
}

const handleNameBlur = (val, index) => {
  formModel.nameList[index].value = val
  handleBlur(`nameList.${index}.value`)
}

// 添加出行人
const handleAddPerson = () => {
  // 保存当前填写的信息到缓存，用于出行人页面反选和返回时恢复
  const currentFilledInfo = formModel.nameList
    .filter((item) => item.value.trim())
    .map((item) => ({
      fullName: item.value,
      phone: formModel.phone,
    }))

  if (currentFilledInfo.length > 0) {
    uni.setStorageSync('currentFilledTravelers', JSON.stringify(currentFilledInfo))
  }

  // 保存当前表单状态，用于返回时恢复（如果用户没有点击确认）
  uni.setStorageSync(
    'beforeSelectTravelersState',
    JSON.stringify({
      phone: formModel.phone,
      nameList: formModel.nameList.map((item) => ({ ...item })),
    }),
  )

  if (selectedTravelersList.value.length) {
    selectedTravelersList.value = selectedTravelersList.value?.filter(
      (item) => formModel.nameList.findIndex((item2) => item2.value === item.fullName) !== -1,
    )

    saveSelectTravelersStorage()
  }
  navigateTo('/pages-sub/select-travelers/index', {
    travelersNum: roomNumber.value,
  })
}

// 打开费用明细
const openOrderCostDetails = () => {
  orderCostDetailsRef.value.showPopup()
}

// 打开确认订单弹窗
const openConfirmOrderInfoPopup = () => {
  flag.value = true
  confirmOrderInfoPopupRef.value.showPopup()
}

// 打开订房必读弹窗
const openBookRoomReadPopup = () => {
  bookRoomReadPopupRef.value.showPopup()
}

const getCancelItem = (
  cancelTag,
  shortDesc: { desc: string; highlight: boolean; time: string }[],
) => {
  const lightDesc = shortDesc.find((item) => item.highlight)
  if (cancelTag.includes('免费')) {
    return lightDesc!.desc
      ? lightDesc!.desc.includes('免费')
        ? `${lightDesc!.time}${lightDesc!.desc}`
        : lightDesc!.desc
      : '不可取消'
  } else {
    return cancelTag
  }
}

const cancelIcon = computed(() => {
  const cancelText = getCancelItem(
    selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelTag,
    selHotelRoom?.ratePlans?.[rpIndex]?.prepayCancelRule?.shortDesc2,
  )
  if (cancelText?.includes('免费')) {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-fee.png'
  } else if (cancelText?.includes('不可取消')) {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-policy-red.png'
  } else {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-money-red.png'
  }
})

// 打开住客姓名填写说明弹窗
const openNameFillInfoPopup = () => {
  nameFillInfoPopupRef.value.showPopup()
}

const saveSelectTravelersStorage = () => {
  if (selectedTravelersList.value?.length > 0) {
    uni.setStorageSync('selectTravelers', JSON.stringify(selectedTravelersList.value))
  } else {
    uni.removeStorageSync('selectTravelers')
  }
}
const fetchContactsInfo = () => {
  GetOrderContactInfo({ orderType: OrderTypeEnum.HOTEL }).then((res) => {
    if (res.data?.travelersList?.length > 0) {
      formModel.phone = res.data?.travelersList[0]?.phone
      formModel.nameList = formModel.nameList.map((item, index) => {
        if (index == 0) {
          return {
            ...item,
            value: res.data?.travelersList[index]?.fullName,
          }
        }
        return {
          ...item,
          value: '',
        }
      })
    }
  })
}
onUnmounted(() => {
  flag.value = false
})

const onClose = () => {
  flag.value = false
}

onMounted(async () => {
  // 页面进入时调用 CheckOrder 验证
  pageLoading.value = true // 开始加载
  // await checkOrderAvailability()
  pageLoading.value = false // 加载完成

  // 首次加载时获取默认联系人信息
  const existingTravelers = uni.getStorageSync('selectTravelers')
    ? JSON.parse(uni.getStorageSync('selectTravelers'))
    : []

  if (existingTravelers.length === 0) {
    fetchContactsInfo()
  } else {
    // 如果有缓存的出行人，使用缓存数据
    selectedTravelersList.value = existingTravelers
    formModel.phone = existingTravelers[0]?.phone
    formModel.nameList = formModel.nameList.map((item, index) => {
      if (index > existingTravelers.length - 1) {
        return {
          ...item,
          value: '',
        }
      }
      return {
        ...item,
        value: existingTravelers[index]?.fullName,
      }
    })
  }

  hasInitialized.value = true
})

onShow(async () => {
  useSysStore().isRefreshRp = false

  // 首次加载时不执行，避免重复获取数据
  if (!hasInitialized.value) {
    return
  }
  // flag.value = true
  const newSelectedTravelers = uni.getStorageSync('selectTravelers')
    ? JSON.parse(uni.getStorageSync('selectTravelers'))
    : []

  // 检查用户是否点击了确认按钮
  const travelersConfirmed = uni.getStorageSync('travelersConfirmed')

  if (travelersConfirmed === 'true') {
    console.log('用户点击了确认，开始回填数据')
    // 用户点击了确认，更新表单数据
    selectedTravelersList.value = newSelectedTravelers

    if (newSelectedTravelers.length > 0) {
      formModel.phone = selectedTravelersList.value[0]?.phone

      formModel.nameList = formModel.nameList.map((item, index) => {
        if (index > selectedTravelersList.value.length - 1) {
          return {
            ...item,
            value: '',
          }
        }
        return {
          ...item,
          value: selectedTravelersList.value[index]?.fullName,
        }
      })
    }

    // 清除确认标记和保存的状态
    uni.removeStorageSync('travelersConfirmed')
    uni.removeStorageSync('beforeSelectTravelersState')
  } else {
    console.log('用户未点击确认，恢复之前的状态')
    // 用户没有点击确认，恢复进入出行人页面前的状态
    const beforeState = uni.getStorageSync('beforeSelectTravelersState')
    if (beforeState) {
      const state = JSON.parse(beforeState)
      formModel.phone = state.phone
      formModel.nameList = state.nameList.map((item) => ({ ...item }))

      // 清除保存的状态
      uni.removeStorageSync('beforeSelectTravelersState')
    } else {
      console.log('没有找到保存的状态')
    }
  }
  formModel.nameList.forEach((item, index) => {
    handleBlur(`nameList.${index}.value`)
  })
  handleBlur(`phone`)
  // 如果用户只是进入出行人页面又返回（没有点击确认），保持当前表单数据不变
})

const handleCheckFail = () => {
  // 跳回详情 ？？？
  useSysStore().isRefreshRp = true
  setTimeout(() => {
    uni.navigateBack()
  }, 300)
}

const isFirstCheck = ref(true)
const handleCheckSuccess = () => {
  // 创建订单
  if (isFirstCheck.value) return
  createOrder()
}
</script>

<style lang="scss" scoped>
.show-divider {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  margin-left: 16rpx;
  font-size: 28rpx;
  &::after {
    position: absolute;
    top: 27%;
    left: 0;
    width: 1px;
    height: 46%;
    content: '';
    background: #707070;
  }
}
.border-bottom-solid {
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.show-dot {
  position: relative;
  display: inline-block;
  padding-left: 16rpx;
  font-size: 24rpx;
  &::after {
    position: absolute;
    top: 15rpx;
    left: 0;
    width: 6rpx;
    height: 6rpx;
    content: '';
    background: #333333;
    border-radius: 6rpx;
  }
}

.wrapper {
  height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top) - constant(safe-area-inset-bottom));
  height: calc(100vh - var(--window-top) - env(safe-area-inset-bottom));
}
.custom-bg {
  background: url('https://hx-mp-res.hitrips.cn/museum-wechat/book-bg.png') 0 0 no-repeat;
  background-size: contain;
  // background-image: linear-gradient(180deg, #00c8d4, #f8f8fa);
  // // background-image: linear-gradient(180deg, red, blue);
  // // background-color: red;
  // background-repeat: no-repeat;
  // background-position: 0 0;
  // background-size: 100% 754rpx;
}
:deep(.is-border:not(:first-child)) {
  // border: 2rpx solid red !important;
  // border-top: 2rpx solid red !important;
  // border-color: red !important;
  border-top: 1px solid #f3f4f8;
  // border-top-width: 2rpx !important;
}
.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
</style>
