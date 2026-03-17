<!--
 * @Author: Czy
 * @Date: 2024-12-16 09:54:41
 * @FilePath: /bikecat/src/pages/order-details-hotel/index.vue
 *  
-->
<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationBarTitleText: '',
    navigationStyle: 'custom',
    disableScroll: true,
  },
}
</route>

<template>
  <view class="w-full h-[100vh] bg-[#F8F8FA] box-border">
    <scroll-view
      :scroll-y="true"
      enable-flex
      class="w-full h-full box-border"
      @scroll="handleScroll"
      ref="scrollRef"
    >
      <fly-navbar
        returnButColorClass="text-[#000]"
        textColor="#000"
        :immersiveTop="scrollTop"
        :scrollTopHandleNum="10"
      >
        <view class="box-border flex flex-row justify-between items-center w-full h-full pl-[44px]">
          <text class="text-[28rpx] break-all">订单号 {{ query.orderId }}</text>

          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/order-kf.png"
            mode="scaleToFill"
            class="w-[40rpx] h-[40rpx] shrink-0"
            @click="openCustomer"
          />
        </view>
        <!-- <view class="flex justify-between items-start pl-[40rpx] bg-[red]">
         
        </view> -->
      </fly-navbar>
      <view
        :style="{
          paddingTop: `${(safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 64}px`,
          paddingBottom: `calc(${safeAreaInsets.bottom + 'px'} + 128rpx)`,
        }"
        class="relative z-2 box-border min-h-full"
      >
        <view class="box-border h-[356rpx] head-bg"></view>
        <!-- 待支付 -->

        <template v-if="orderDetail?.status == 'PAYING' && countDownTime">
          <view class="flex items-center ml-[36rpx] text-[#222222] text-[40rpx] hm-bold-2">
            请在
            <view class="mx-[16rpx] text-[36rpx]">
              <wd-count-down :time="countDownTime" @finish="onFinish">
                <template #default="{ current }">
                  <span class="custom-count-down">{{ current.minutes }}</span>
                  <span class="custom-count-down-colon">:</span>
                  <span class="custom-count-down">{{ current.seconds }}</span>
                </template>
              </wd-count-down>
            </view>

            内完成支付
          </view>
          <view class="text-[#222222] text-[28rpx] ml-[36rpx] mb-[34rpx] mt-[24rpx]">
            重新预定可能涨价或者没房哦
          </view>
        </template>
        <template v-else>
          <view @tap="viewRefundProgress">
            <view
              class="flex items-center pb-[10rpx] mx-[36rpx] line-height-[56rpx] text-[40rpx] hm-bold-2"
            >
              <!-- <text v-if="orderDetail?.status === Status.Doing">
                {{
                  orderDetail?.taskStatus === TaskStatus.Booking
                    ? OrderStatusName.BOOKING
                    : OrderStatusName.CHECK_IN
                }}
              </text>
              <text v-else>{{ EOrderStatus[orderDetail?.status] }}</text> -->
              <text>{{ orderDetail?.statusShowDesc || '-' }}</text>
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/home-right.png"
                mode="scaleToFill"
                class="w-[20rpx] h-[20rpx] ml-[10rpx]"
              />
            </view>

            <view
              class="mb-[34rpx] mt-[24rpx] text-[#222] mx-[36rpx] line-height-[42rpx] text-[28rpx]"
            >
              {{ orderDetail?.statusSupplementDesc || '-' }}
            </view>
          </view>
        </template>

        <view class="pb-[16rpx] main-con text-[#222222]">
          <view class="w-auto bg-[#fff] rounded-t-[24rpx]">
            <!-- <view class="bg-[#F3F4F8] flex h-[2rpx] mx-[30rpx] mt-[30rpx]"></view> -->
            <template>
              <view class="flex items-center justify-between py-[28rpx] px-[36rpx]">
                <view class="hm-medium font-500 text-[32rpx] leading-[38rpx] flex items-center">
                  在线付
                  <view class="text-[#FA5151] ml-[8rpx]">
                    ￥{{ orderDetail?.totalPrice || '-' }}
                  </view>
                </view>

                <view class="text-[#555555] text-[24rpx] flex items-center" @click="show = true">
                  明细
                  <image
                    src="https://hx-mp-res.hitrips.cn/bikecat/home-right.png"
                    mode="scaleToFill"
                    class="w-[20rpx] h-[20rpx] ml-[10rpx]"
                  />
                </view>
              </view>
            </template>
            <view class="h-[1px] bg-[#F3F4F8] mx-[36rpx]"></view>
            <view class="flex justify-between items-center py-[30rpx] px-[36rpx] gap-x-[50rpx]">
              <view class="text-[32rpx] font-500 flex items-center gap-[4rpx] shrink-0">
                取消政策
              </view>
              <!-- 标记 -->
              <view
                class="flex items-center justify-end flex-auto text-[24rpx]"
                @click="openCancelText"
              >
                <view
                  class="ellipsis flex-auto w-0 text-right"
                  :class="cancelText?.includes('免费') ? 'text-[#006790]' : 'text-[#222222]'"
                >
                  <text v-if="cancelTime">{{ cancelTime }}</text>
                  {{ cancelText }}
                </view>
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/home-right.png"
                  mode="scaleToFill"
                  class="w-[20rpx] h-[20rpx] ml-[10rpx] shrink-0"
                />
              </view>
            </view>
          </view>

          <!-- 酒店信息卡片 -->
          <view class="py-[40rpx] px-[36rpx] w-auto bg-[#fff] mt-[16rpx]">
            <view class="flex items-start" @click="goDetail">
              <image
                :src="orderDetail?.hotelImageUrl"
                mode="scaleToFill"
                class="w-[126rpx] h-[126rpx] rounded-[24rpx] shrink-0"
              />
              <view class="ml-[24rpx] flex flex-col flex-1 justify-start items-start">
                <view class="flex items-center box-border w-full justify-between">
                  <view
                    class="text-[30rpx] ellipsis-2 hm-medium font-500 flex-1 mr-[16rpx] leading-[42rpx]"
                  >
                    {{ orderDetail?.hotelName || '-' }}
                  </view>
                  <image
                    src="https://hx-mp-res.hitrips.cn/bikecat/home-right.png"
                    mode="scaleToFill"
                    class="w-[20rpx] h-[20rpx] shrink-0"
                  />
                </view>
                <view class="mt-[10rpx] text-[#767675] text-[24rpx] leading-[34rpx]">
                  {{ orderDetail?.address || '-' }}
                  <text
                    class="text-[#555555] ml-2 w-[80rpx] underline"
                    @click.stop="toCopy(orderDetail?.address)"
                  >
                    复制
                  </text>
                </view>
              </view>
            </view>
            <view class="flex items-center gap-[14rpx] mt-[30rpx] text-[#222222] text-[26rpx]">
              <view
                class="flex items-center justify-center gap-[8rpx] flex-1 bg-[#F8F8FA] rounded-[6rpx] h-[64rpx]"
                @click="callPhone(orderDetail?.phone)"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/order-phone2.png"
                  mode="scaleToFill"
                  class="w-[28rpx] h-[28rpx]"
                />
                <text class="text-[26rpx]">联系酒店</text>
              </view>

              <view
                class="flex items-center justify-center gap-[8rpx] flex-1 bg-[#F8F8FA] rounded-[6rpx] h-[64rpx]"
                @click="openMap(orderDetail?.lng, orderDetail?.lat, orderDetail?.hotelName)"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/order-location2.png"
                  mode="scaleToFill"
                  class="w-[28rpx] h-[28rpx]"
                />
                <text class="text-[26rpx]">地图导航</text>
              </view>

              <view
                class="flex items-center justify-center gap-[8rpx] flex-1 bg-[#F8F8FA] rounded-[6rpx] h-[64rpx]"
                @click="goDetail"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/order-info2.png"
                  mode="scaleToFill"
                  class="w-[28rpx] h-[28rpx]"
                />
                <text class="text-[26rpx]">酒店详情</text>
              </view>
            </view>
          </view>

          <!-- 新的 -->
          <view class="py-[40rpx] px-[36rpx] w-auto bg-[#fff] mt-[16rpx]">
            <view class="flex justify-between items-start">
              <view class="text-[32rpx] font-500">
                {{ orderDetail?.roomName || '-' }}
                <text class="text-[#999A9F]">|</text>
                {{ orderDetail.numberOfRooms }}间
                <text v-if="!orderDetail.hourlyRoom">{{ orderDetail.nightlyRates?.length }}晚</text>
              </view>
              <view
                class="flex items-center text-[#555555] text-[24rpx] flex-shrink-0"
                @click.stop="openRoomDetail"
              >
                房型详情
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/home-right.png"
                  mode="scaleToFill"
                  class="w-[20rpx] h-[20rpx] ml-[10rpx]"
                />
              </view>
            </view>

            <view class="flex items-start mt-[24rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/order-room.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx] mr-[12rpx]"
              />
              <view class="text-[#222222] text-[26rpx]">
                <view class="font-500 leading-[40rpx]">
                  {{ dayjs(orderDetail?.arrivalDate).format('YYYY年MM月DD日') ?? '-' }} -
                  {{
                    dayjs(
                      !orderDetail.hourlyRoom
                        ? orderDetail?.departureDate
                        : orderDetail?.arrivalDate,
                    ).format('YYYY年MM月DD日') ?? '-'
                  }}
                  <template v-if="!orderDetail?.hourlyRoom">
                    <text class="text-[#999A9F]">｜</text>
                    {{ orderDetail.nightlyRates?.length }}晚
                  </template>
                  <template
                    v-if="orderDetail?.hourlyRoom && orderDetail?.checkTimeDetail?.stayTime"
                  >
                    <text class="text-[#999A9F]">｜</text>
                    共{{ orderDetail?.checkTimeDetail?.stayTime }}小时
                  </template>
                </view>

                <view
                  class="text-[#222222] text-[26rpx] leading-[30rpx] mt-[20rpx]"
                  v-if="
                    (orderDetail?.checkInTime || orderDetail?.checkOutTime) &&
                    !orderDetail?.hourlyRoom
                  "
                >
                  <view>入住：{{ orderDetail?.checkInTime }}后</view>
                  <view class="mt-[16rpx]">离店：{{ orderDetail?.checkOutTime }}前</view>
                </view>

                <view
                  class="text-[#222222] text-[26rpx] leading-[30rpx] mt-[20rpx]"
                  v-if="orderDetail?.hourlyRoom"
                >
                  <view>
                    入住：{{ orderDetail?.checkTimeDetail?.earliestLiveTime }}~{{
                      orderDetail?.checkTimeDetail?.latestLiveTime
                    }},其中任选{{ orderDetail?.checkTimeDetail?.stayTime }}小时
                  </view>
                  <view class="mt-[16rpx]" v-if="orderDetail?.selectCheckTimeDetail?.stayTime">
                    <text class="text-[#555555]">已选时段</text>
                    {{ orderDetail?.selectCheckTimeDetail?.earliestLiveTime }}~{{
                      orderDetail?.selectCheckTimeDetail?.latestLiveTime
                    }}
                    连住{{ orderDetail?.selectCheckTimeDetail?.stayTime }}小时
                  </view>
                </view>
              </view>
            </view>

            <view class="flex items-center mt-[40rpx] font-500" v-if="orderDetail?.capacity">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/order-maxNum.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx] mr-[12rpx]"
              />
              <view class="text-[#222222] text-[26rpx] leading-[30rpx] font-500">
                该房型最多入住{{ orderDetail?.capacity }}人
              </view>
            </view>

            <view class="flex items-center mt-[40rpx] font-500">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/order-bed.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx] mr-[12rpx]"
              />
              <view class="text-[#222222] text-[26rpx] leading-[30rpx]">
                {{ orderDetail?.bedType || '-' }}
              </view>
            </view>

            <view class="flex items-center mt-[40rpx] font-500">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/order-catering.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx] mr-[12rpx]"
              />
              <view class="text-[#222222] text-[26rpx] leading-[30rpx]">
                {{
                  orderDetail.breakfastCount === 0
                    ? '无早餐'
                    : `${orderDetail.breakfastCount}份早餐`
                }}
              </view>
            </view>
          </view>

          <view class="py-[40rpx] px-[36rpx] w-auto bg-[#fff] mt-[16rpx]">
            <view class="text-[32rpx] hm-medium font-500 mb-[30rpx]">入住人信息</view>

            <template v-for="(cohabitant, idx1) in travelersList" :key="idx1">
              <view class="flex items-center text-[26rpx] leading-[30rpx] mb-[40rpx] font-500">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/order-cohabitant.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] mr-[12rpx]"
                />
                房间{{ Number(idx1) + 1 }}入住人 {{ cohabitant.fullName }}
              </view>

              <view class="flex items-center font-500" v-if="idx1 == travelersList?.length - 1">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/order-phone3.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] mr-[12rpx]"
                />
                {{ maskPhone(cohabitant.phone) }}
              </view>
            </template>
          </view>

          <view class="py-[40rpx] px-[36rpx] w-auto bg-[#fff] mt-[16rpx]">
            <view class="text-[32rpx] hm-medium font-500">订单信息</view>

            <view
              class="flex items-center justify-between mt-[30rpx] leading-[30rpx] text-[26rpx] text-[#222]"
            >
              <text class="text-[#222]">订单号</text>
              <text class="">
                {{ orderDetail?.id }}
                <text class="text-[#00D7E5] ml-2" @click="toCopy(orderDetail?.id)">复制</text>
              </text>
            </view>
            <view
              class="flex items-center justify-between mt-[30rpx] leading-[30rpx] text-[26rpx] text-[#222]]"
            >
              <text class="">下单时间</text>

              <text class="">{{ orderDetail?.createTime }}</text>
            </view>
            <view
              class="flex items-center justify-between mt-[30rpx] leading-[30rpx] text-[26rpx] text-[#222]"
              v-if="orderDetail?.payTime"
            >
              <text class="text-[#222]">支付时间</text>

              <text class="">{{ orderDetail?.payTime || '-' }}</text>
            </view>

            <view
              class="flex items-center justify-between mt-[30rpx] leading-[30rpx] text-[26rpx]"
              v-if="useUserStore()?.travelCatInfo?.betaTester"
            >
              <text class="text-[#222]">价格体系</text>

              <view
                class="text-[20rpx] flex items-center"
                v-if="useUserStore()?.travelCatInfo?.betaTester"
              >
                <img
                  class="w-[36rpx] h-[36rpx] mr-[8rpx] rounded-[4rpx]"
                  :src="useOrderStore().getPlatformField('logo', orderDetail?.platform)"
                  alt=""
                  srcset=""
                />
                {{ useOrderStore().getPlatformField('platformName', orderDetail?.platform) }} |
                {{ orderDetail.priceSystem }}
              </view>
            </view>
          </view>
        </view>

        <view
          :style="{ paddingBottom: `calc(${safeAreaInsets.bottom + 'px'} + 20rpx)` }"
          class="w-screen bg-white px-[30rpx] pt-[20rpx] box-border flex justify-end items-center fixed bottom-0 left-0 z-[3] gap-x-[30rpx] footer-con"
        >
          <view
            class="!box-border !w-[100%] !h-[88rpx]"
            v-if="
              orderDetail?.status === Status.Paying ||
              (orderDetail?.status == Status.Confirming &&
                orderDetail.refundStatus === RefundStatus.Unrefund) ||
              (orderDetail?.status == Status.Doing &&
                orderDetail?.refundStatus === RefundStatus.Unrefund &&
                orderDetail?.taskStatus !== TaskStatus.CheckIn)
            "
          >
            <wd-button
              @click="cancelOrder"
              size="small"
              :hairline="false"
              type="info"
              block
              custom-class="!h-[88rpx] !text-[#767675] !text-[30rpx] border-[1px] !border-[#C7C7C7] !hm-medium !font-500"
              :disabled="cancelDisabled"
              :plain="!cancelDisabled"
            >
              取消预订
            </wd-button>
          </view>

          <view class="!box-border !w-[100%] !h-[88rpx]" v-if="orderDetail?.status !== 'PAYING'">
            <wd-button
              @click="goDetail"
              size="small"
              block
              custom-class="!h-[88rpx] !bg-[#FF5D15] !text-[30rpx] !hm-medium !font-500"
            >
              再次预订
            </wd-button>
          </view>

          <view class="!box-border !w-[100%] !h-[88rpx]" v-if="orderDetail?.status == 'PAYING'">
            <wd-button
              @click="toPay"
              size="small"
              block
              custom-class="!h-[88rpx] !bg-[#FF5D15] !text-[30rpx] !hm-medium !font-500"
            >
              立即支付
            </wd-button>
          </view>
        </view>
      </view>
    </scroll-view>
    <wd-popup
      v-model="show"
      position="bottom"
      lock-scroll
      closable
      :z-index="8"
      :safe-area-inset-bottom="true"
      :custom-style="`max-height: 60vh;`"
      custom-class="w-[full] rounded-t-[24rpx] !bg-[#F3F4F8] px-[30rpx]"
    >
      <view class="pb-[50rpx]">
        <view class="text-[32rpx] hm-bold-2 leading-[96rpx] text-[#2F2F2F] text-center">
          <!-- {{ orderDetail?.nightlyRates?.length }}晚明细 -->
          费用明细
        </view>
        <view class="bg-[#FFFFFF] rounded-[24rpx] px-[30rpx] py-[36rpx]">
          <view class="flex justify-between mb-[24rpx]">
            <text class="text-[32rpx] hm-medium font-[500]">在线付</text>
            <view class="text-[#FF4222] flex items-baseline">
              <view v-if="!orderDetail.hourlyRoom" class="text-[#767675] text-[24rpx]">
                {{ orderDetail.nightlyRates?.length }}晚{{ orderDetail.numberOfRooms }}间共
              </view>

              <text class="text-[28rpx]">￥</text>
              <text class="text-[30rpx] hm-bold-2">
                {{ orderDetail?.totalPrice }}
              </text>
            </view>
          </view>
          <!-- <view class="text-[28rpx] leading-[42rpx] mb-[6rpx] text-[#2F2F2F]">房费</view> -->
          <view class="flex justify-between items-center mb-[22rpx] last:mb-[0rpx]">
            <view class="text-[#999A9F] text-[28rpx] leading-[42rpx]">
              {{ dayjs(orderDetail?.nightlyRates?.[0]?.date).format('YYYY-MM-DD') }}
              无早餐
            </view>
            <view class="text-[32rpx] text-[#767675] leading-[38rpx]">
              <text>{{ `${orderDetail?.numberOfRooms} x ` }}</text>
              <text class="ml-[5rpx] text-[24rpx]">￥</text>
              <text>{{ orderDetail?.nightlyRates?.[0]?.showPrice ?? '-' }}</text>
            </view>
          </view>

          <template v-if="!orderDetail.hourlyRoom">
            <view
              class="flex justify-between items-center mb-[22rpx] last:mb-[0rpx]"
              v-for="(room, roomIdx) in orderDetail?.nightlyRates"
              :key="roomIdx"
            >
              <view class="text-[#999A9F] text-[28rpx] leading-[42rpx]">
                {{ dayjs(room?.date).add(1, 'day').format('YYYY-MM-DD') }}
                {{
                  orderDetail?.breakfastCount
                    ? `${showBreakFast(orderDetail?.breakfastCount)}`
                    : `无早餐`
                }}
              </view>
              <view
                class="text-[32rpx] text-[#767675] leading-[38rpx]"
                v-if="roomIdx < orderDetail?.nightlyRates.length - 1"
              >
                <text>{{ `${orderDetail?.numberOfRooms} x ` }}</text>
                <text class="ml-[5rpx] text-[24rpx]">￥</text>
                <text>{{ room?.showPrice ?? '-' }}</text>
              </view>
            </view>
          </template>
        </view>

        <!-- 新增优惠 - 适用灰度用户 -->
        <view
          class="bg-[#FFFFFF] rounded-[24rpx] px-[30rpx] py-[36rpx] mt-[20rpx]"
          v-if="
            useUserStore()?.travelCatInfo?.betaTester &&
            orderDetail?.nightlyRates?.[0]?.promotions?.length > 0
          "
        >
          <view class="text-[#2F2F2F] text-[32rpx] pb-[24rpx] leading-[45rpx]">优惠</view>
          <view class="flex flex-col gap-[12rpx] text-[28rpx] text-[#FF4222]">
            <view
              class=""
              v-for="promotion in orderDetail?.nightlyRates?.[0]?.promotions || []"
              :key="promotion.promotionTypeName"
            >
              {{ promotion.promotionTypeName }}
            </view>
          </view>
        </view>
      </view>
    </wd-popup>
  </view>
  <!-- 修改信息 -->
  <amend-check-person-info-popup
    @refuseOrder="refuseOrder"
    ref="amendOrderInfoPopupRef"
    :id="orderDetail.id"
  ></amend-check-person-info-popup>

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
  <!--  -->

  <RefundProgressPopup
    ref="refundProgressPopupRef"
    :refundStatus="orderDetail?.refundStatus"
    :refundCause="orderDetail?.refundCause"
    :refundPrice="orderDetail?.refundPrice?.value"
    :refundStartTime="orderDetail?.refundStartTime"
    :refundEndTime="orderDetail?.refundEndTime"
  ></RefundProgressPopup>
  <CancleOrderReasonPopup
    ref="cancleOrderReasonPopupRef"
    :cancelCause="orderDetail?.cancelCause"
    :cancelDesc="orderDetail?.cancelDesc"
  ></CancleOrderReasonPopup>

  <!-- 取消政策弹窗 -->
  <wd-popup
    v-model="showCancelPolicy"
    position="bottom"
    closable
    :safe-area-inset-bottom="true"
    custom-class="rounded-t-[24rpx]"
  >
    <view class="px-[30rpx] pb-[50rpx]">
      <view class="text-[32rpx] hm-bold-2 leading-[96rpx] text-[#2F2F2F] text-center">
        取消政策
      </view>
      <!-- 取消规则表格 -->
      <view
        class="overflow-hidden box-border w-full border border-solid border-[#F3F4F8] rounded-[12rpx]"
        v-if="orderDetail?.cancelPolicy?.shortDesc2?.length"
      >
        <!-- 表头 -->
        <view class="flex items-center border-b border-b-solid border-b-[#F3F4F8]">
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#F8F8FA] leading-[80rpx] text-center text-[28rpx] text-[#2F2F2F] hm-medium"
          >
            北京时间
          </view>
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#F8F8FA] leading-[80rpx] text-center text-[28rpx] text-[#2F2F2F] hm-medium border-l border-l-solid border-l-[#F3F4F8]"
          >
            取消规则
          </view>
        </view>
        <!-- 表格数据 -->
        <view
          v-for="(cancelItem, cancelIndex) in orderDetail?.cancelPolicy?.shortDesc2"
          :key="'cancel' + cancelIndex"
          class="flex items-center border-b border-b-solid border-b-[#F3F4F8] last:border-none"
        >
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#fff] leading-[80rpx] text-center text-[26rpx] text-[#2F2F2F]"
          >
            {{ cancelItem.time }}
          </view>
          <view
            class="box-border w-[50%] px-[20rpx] bg-[#fff] leading-[80rpx] text-center text-[26rpx] border-l border-l-solid border-l-[#F3F4F8]"
            :class="cancelItem?.highlight ? 'text-[#006790]' : 'text-[#2F2F2F]'"
          >
            {{ cancelItem.desc }}
          </view>
        </view>
      </view>

      <view v-else>
        <view
          class="box-border w-[100%] flex items-center"
          v-for="(cancelItem, cancelIndex) in orderDetail?.cancelPolicy?.shortDesc"
          :key="'cancel' + cancelIndex"
        >
          {{ cancelItem }}
        </view>
      </view>
    </view>
  </wd-popup>

  <!-- 房间详情弹窗 -->
  <room-detail-tabs
    ref="roomDetailTabsRef"
    :mustReadData="mustReadData"
    :swiperList="roomSwiperList"
    :roomItem="roomDetailData"
    :checkArr="roomCheckArr"
    :roomDetail="hotelDetailData"
    noPrice
  />
</template>

<script lang="ts" setup>
import {
  GetOrderInfo,
  OrderCancel,
  ContinuePay,
  OrderRefund,
  GetInfoByHotelId,
} from '@/service/order/order'
import { TravelOrderHotelDTO, Status, RefundStatus, TaskStatus } from '@/service/order/order.d'
import { useToast } from 'wot-design-uni'
import { navigateTo } from '@/utils/navigateTo'
import Reason from '@/components/reason/index.vue'
import { openLocation } from '@/utils'
import {
  useSysStore,
  useOrderStore,
  useUserStore,
  useHotelFillOrder,
  useSearchStore,
} from '@/store'

import dayjs from 'dayjs'
import RefundProgressPopup from '@/components/refund-progress-popup/refund-progress-popup.vue'
import CancleOrderReasonPopup from '@/components/cancle-order-reason-popup/cancle-order-reason-popup.vue'
const scrollRef = ref()
const emit = defineEmits(['refuseOrder'])
const show = ref(false)
const amendOrderInfoPopupRef = ref() // 修改信息弹窗
const refundProgressPopupRef = ref() // 退款进度弹窗
const cancleOrderReasonPopupRef = ref() // 超时取消原因弹窗
import { openCustomerServiceChat, useDebounce } from '@/utils/index'

const query = defineProps<{
  orderId: string
  isRetainCurrentPage?: boolean // 跳转酒店详情页时是否保留当前页面
}>()
const scrollTop = ref(0)
const { safeAreaInsets, safeArea, statusBarHeight } = uni.getWindowInfo() // 获取手机安全区域
const countDownTime = ref<number>()
const orderDetail = ref<Partial<TravelOrderHotelDTO>>({}) // 订单信息
const resDescText = computed(() => {
  let resText = ''
  if (
    orderDetail.value?.status === Status.Confirming ||
    (orderDetail.value?.status === Status.Doing &&
      orderDetail.value?.taskStatus === TaskStatus.Booking)
  ) {
    // 确认中、待入住
    if (orderDetail.value?.refundStatus === RefundStatus.Unrefund) {
      if (orderDetail.value?.taskStatus === TaskStatus.Booking) {
        //待入住
        resText = '房间将为您整晚保留，请安心入住'
      } else {
        // 未退款
        resText = '您的订单已提交，正在等待酒店确认'
      }
    } else if (
      orderDetail.value?.refundStatus === RefundStatus.Applying ||
      orderDetail.value?.refundStatus === RefundStatus.Refunding
    ) {
      // 申请中、退款中
      resText = '订单取消中，请耐心等候'
    } else if (
      orderDetail.value?.refundStatus === RefundStatus.APPLY_FAIL ||
      orderDetail.value?.refundStatus === RefundStatus.Refundfailed
    ) {
      // 拒绝退款、退款失败
      resText = '很抱歉，当前订单不符合退款条件。'
    } else if (orderDetail.value?.refundStatus === RefundStatus.Refunded) {
      // 已退款
      resText = '订单金额已退款至您的支付账户'
    }
    return resText
  } else if (
    (orderDetail.value?.status === Status.Doing &&
      orderDetail.value?.taskStatus === TaskStatus.CheckIn) ||
    orderDetail.value?.status === Status.Finished
  ) {
    // 入驻中、已完成
    resText = '期待您下次光临！'
    return resText
  } else if (orderDetail.value?.status === Status.Cancel) {
    // 已取消
    // if (orderDetail.value?.payTime) {
    resText = orderDetail.value?.cancelDescText || '订单已取消'
    // } else {
    //   resText = '订单已超过可支付时间，请重新购买'
    // }
    return resText
  }
})
// 查看退款进度
const viewRefundProgress = () => {
  let isShowBtn = false

  // if()

  navigateTo('/pages/order-progress-details/index', {
    orderId: query.orderId,
    isShowBtn,
  })
  // if (
  //   orderDetail.value?.refundStatus !== RefundStatus.Unrefund ||
  //   orderDetail.value?.status === Status.Cancel
  // ) {
  //   if (
  //     orderDetail.value?.refundStatus === RefundStatus.Unrefund &&
  //     orderDetail.value?.status === Status.Cancel
  //   ) {
  //     cancleOrderReasonPopupRef.value?.showPopup()
  //   } else {
  //     // 跳转到订单进度详情页面
  //     navigateTo('/pages/order-progress-details/index', {
  //       orderId: query.orderId,
  //     })
  //   }
  // }
}

const showReason = ref(false)
import { useMessage } from 'wot-design-uni'
const message = useMessage()

// 手机号脱敏：中间4位变成****
const maskPhone = (phone: string) => {
  if (!phone || phone.length < 11) return phone
  return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
}

const showBreakFast = (val: number) => {
  let resName
  if (val === 0) {
    resName = '无早餐'
  } else if (val === 1) {
    resName = '含单早'
  } else if (val === 2) {
    resName = '含双早'
  } else if (val === 3) {
    resName = '含三早'
  } else {
    resName = `含${val}早`
  }
  return resName
}

const cancelOrder = () => {
  // 统一跳转到取消订单页面
  // navigateTo('/pages-sub/cancel-order/index', {
  //   orderId: query.orderId,
  //   cancelPolicy: encodeURIComponent(JSON.stringify(orderDetail.value?.cancelPolicy || {})),
  // })

  uni.navigateTo({
    url: `/pages-sub/cancel-order/index?orderId=${query.orderId}&hotelId=${orderDetail.value?.hotelId || ''}&status=${orderDetail.value?.status}&cancelPolicy=${encodeURIComponent(JSON.stringify(orderDetail.value?.cancelPolicy || {}))}`,
  })
}
// 取消政策弹窗显示状态
const showCancelPolicy = ref(false)
// 取消政策表格数据（写死）
const cancelPolicyList = ref([
  {
    time: '1月1日 18:00前',
    rule: '免费取消',
    isFree: true,
  },
  {
    time: '1月1日 18:00后',
    rule: '不可取消',
    isFree: false,
  },
])

const openCancelText = () => {
  showCancelPolicy.value = true
}
// 倒计时转换
const countdownFun = (givenTime) => {
  // 使用dayjs解析给定的时间字符串
  const time = dayjs(givenTime)

  // 给这个时间加上15分钟
  const fifteenMinutesLater = time.add(15, 'minute')

  // 获取当前时间
  const now = dayjs()

  // 计算给定时间点十五分钟后的时间与当前时间的差值，单位为毫秒
  const millisecondsDifference = fifteenMinutesLater.diff(now, 'millisecond')

  countDownTime.value = millisecondsDifference > 0 ? millisecondsDifference : 0
}

const travelersList = ref<any>([])
const contact = ref()

const getDetail = () => {
  GetOrderInfo({ orderId: query.orderId }).then((res) => {
    orderDetail.value = res.data.hotelOrderInfoOrderDetail || {}
    travelersList.value = res.data.travelersList
    contact.value = res.data.contact
    if (res.data?.hotelOrderInfoOrderDetail?.status === 'PAYING') {
      countdownFun(res.data?.hotelOrderInfoOrderDetail?.createTime)
    }
    // 预加载房间详情数据
    preloadRoomDetail()
  })
}
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
}
const cancelTime = computed(() => {
  if (orderDetail.value?.status === 'CANCEL') return ''
  return orderDetail.value?.cancelPolicy?.shortDesc2.filter((item) => item.highlight)[0]?.time ?? ''
})
const cancelText = computed(() => {
  if (orderDetail.value?.status === 'CANCEL') return '订单已取消，您可查看本单的取消规则'
  return (
    orderDetail.value?.cancelPolicy?.shortDesc2.filter((item) => item.highlight)[0]?.desc ??
    '不可取消'
  )
})

const cancelDisabled = computed(() => {
  if (orderDetail.value?.status == 'PAYING') return false

  return !orderDetail.value?.nowIsCancel
})

// 计算倒计时开始时间

const onFinish = () => {
  setTimeout(() => {
    getDetail()
  }, 1500)
}
const toCopy = (copyVal: string) => {
  uni.setClipboardData({
    data: copyVal, // 要被复制的内容
    success: () => {
      // 复制成功的回调函数
      uni.showToast({
        // 提示
        title: '复制成功',
        icon: 'none',
      })
    },
  })
}

onShow(() => {
  getDetail()
})
onMounted(() => {
  let menuButtonInfo = uni.getMenuButtonBoundingClientRect()

  console.log('menuButtonInfo', menuButtonInfo)

  useOrderStore().upPlatformList()
})

const toast = useToast()

const toPay = () => {
  // 去支付
  uni.showLoading({
    title: '支付连接中...',
  })
  ContinuePay({ orderId: query?.orderId })
    .then((res) => {
      uni.requestPayment({
        ...res.data,
        package: res.data?.dataPackage,
        success: (res) => {
          toast.show({
            msg: '支付成功',
            opened: () => {
              // uni.navigateBack()
              refuseOrder()
              // emit('refuseOrder')
            },
          })
        },
        fail: () => {
          toast.show({
            msg: '支付失败',
            opened: () => {
              // uni.reLaunch({ url: '/pages/index/index' })
            },
          })
        },
        finally: () => {
          uni.hideLoading()
        },
      } as any)
    })
    .finally(() => {
      uni.hideLoading()
    })
}
const reasonRef = ref()

const submitCancelReason = () => {
  reasonRef.value?.handleSubmit()
}
const refuseOrder = () => {
  getDetail()
}

const callPhone = (phone: string) => {
  if (!phone) return
  uni.makePhoneCall({
    phoneNumber: phone,
  })
}

const openMap = (longitude: string, latitude: string, address?: string) => {
  if (!longitude || !latitude)
    return uni.showToast({
      // 提示
      title: '暂无经纬度信息，无法定位',
      icon: 'none',
    })
  openLocation(parseFloat(longitude), parseFloat(latitude), address)
}
// import { useHotelDetStore } from '@/store'

// const hotelDetStore = useHotelDetStore()
const goDetail = () => {
  // 检查离店日期是否在今天之前
  const today = dayjs().startOf('day')
  const departureDate = dayjs(useSearchStore().hotelDateRange.departureDate).startOf('day')

  if (departureDate.isBefore(today)) {
    toast.error('离店日期不能在今天之前，已自动更新')

    // 如果离店日期在今天之前，更新日期
    useSearchStore().hotelDateRange.arrivalDate = dayjs().format('YYYY-MM-DD')
    useSearchStore().hotelDateRange.departureDate = dayjs().add(1, 'day').format('YYYY-MM-DD')

    // 刷新当前页面数据
    getDetail()
    return
  }

  useSysStore().isRefreshRp = true
  if (query.isRetainCurrentPage) {
    navigateTo('/pages-sub/hotel/hotel-detail/index', {
      hotelId: orderDetail.value?.hotelId,
    })
  } else {
    uni.navigateBack()
  }
}

const handleCancelSubmit = useDebounce((value) => {
  //判断状态 退款还是取消
  if (orderDetail.value.status === Status.Paying) {
    OrderCancel({
      ...value,
      orderId: query.orderId,
    }).then((res) => {
      if (res.code === 200) {
        toast.show('取消成功')
        // emit('refuseOrder')
        getDetail()
      } else {
        toast.show(res.msg)
      }

      showReason.value = false
    })
  } else {
    // 申请退款
    OrderRefund({
      ...value,
      orderId: query.orderId,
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
      getDetail()
    })
  }
}, 1000)

const roomDetailLoading = ref(false) // 房间详情加载状态
const roomDetailLoaded = ref(false) // 房间详情是否已加载
const mustReadData = ref<any>(null) // 订房必读数据
const roomDetailTabsRef = ref() // 房间详情弹窗
const roomDetailData = ref<any>(null) // 房间详情数据
const roomSwiperList = ref<string[]>([]) // 房间图片列表
const roomCheckArr = ref<string[]>(['14:00', '12:00']) // 入离时间
const hotelDetailData = ref<any>(null) // 酒店详情数据（用于room-detail-tabs组件）

// 预加载房间详情数据（页面加载时调用）
const preloadRoomDetail = () => {
  const hotelId = orderDetail.value?.hotelId
  const roomId = orderDetail.value?.roomId

  if (!hotelId || !roomId || roomDetailLoaded.value) return

  roomDetailLoading.value = true

  GetInfoByHotelId({ hotelId, roomId })
    .then((res) => {
      if (res && res.data) {
        const hotelDTO = res.data.hotelDTO
        const roomDto = res.data.roomDto

        if (!hotelDTO || !roomDto) return

        // 准备订房必读数据
        mustReadData.value = {
          checkInTime: hotelDTO.checkInTime || '14:00',
          checkOutTime: hotelDTO.checkOutTime || '12:00',
          receptionPolicy: hotelDTO?.bookingNoticeFacilities?.map((item) => item.facilityName),
          importantNotice: hotelDTO.hotelPolicy || '-',
          depositPolicy: hotelDTO.depositPolicy || null,
          petPolicy: hotelDTO.petPolicy || '-',
          frontDeskService: hotelDTO?.frontDeskServiceDesc,
          cityInfoList: hotelDTO?.notices?.filter((item) => item.category === 'City') || [],
          hotelInfoList: hotelDTO?.notices?.filter((item) => item.category === 'Hotel') || [],
          checkinPolicies: hotelDTO?.checkinPolicies || null,
        }

        // 转换图片列表
        const imageUrlList: string[] = []
        if (roomDto.imageList && Array.isArray(roomDto.imageList)) {
          roomDto.imageList.forEach((img: any) => {
            if (img.locations && Array.isArray(img.locations)) {
              img.locations.forEach((loc: any) => {
                if (loc.url) imageUrlList.push(loc.url)
              })
            }
          })
        }

        // 构建 ratePlans 数据
        const ratePlan = {
          breakfastAmenities: [],
          breakfastCount: orderDetail.value?.breakfastCount || 0,
          bedGroupsList: roomDto.roomBed?.roomBedInfo || [],
          refundableList: orderDetail.value?.cancelPolicy?.hotelCancellation?.cancelRules || [],
          currentRefundability: orderDetail.value?.nowIsCancel,
          nightlyRates: orderDetail.value?.nightlyRates || [],
          amenities: roomDto.facilityV2 || [],
          promotions: [],
          prepayCancelRule: orderDetail.value?.cancelPolicy
            ? {
                cancelTag: orderDetail.value?.cancelPolicy?.cancelTag || '',
                cancelType: orderDetail.value?.cancelPolicy?.cancelType,
                shortDesc2:
                  orderDetail.value?.cancelPolicy?.shortDesc2 ||
                  orderDetail.value?.cancelPolicy?.shortDesc?.map(
                    (desc: string, index: number) => ({
                      time: index === 0 ? '预订后' : '',
                      desc: desc,
                      highlight: desc.includes('免费'),
                    }),
                  ) ||
                  [],
              }
            : null,
        }

        const formattedRoomData = {
          name: roomDto.name || orderDetail.value?.roomName,
          roomId: roomDto.roomId,
          roomName: roomDto.name,
          overview: roomDto.description,
          area: roomDto.area || '',
          floor: roomDto.floor || '',
          windowTypeId: roomDto.windowTypeId,
          broadnet: roomDto.broadnet,
          bedType: roomDto.bedType || roomDto.roomBed?.roomBedInfo?.[0]?.bedTypeName || '',
          addBed: roomDto.addBed,
          capacity: roomDto.capacity,
          facilityV2: roomDto.facilityV2 || [],
          childPolicy: roomDto.childPolicy,
          occupancy: roomDto.capacity ? { maxAllowed: { total: roomDto.capacity } } : null,
          amenityList: roomDto.facilityV2 || [],
          imageUrl: imageUrlList[0] || '',
          imageUrlList,
          imageList: roomDto.imageList,
          bedGroupsConfigList: roomDto.roomBed?.roomBedInfo || [],
          ratePlans: [ratePlan],
        } as any

        const { setSelHotelRoom, setRpIndex } = useHotelFillOrder()
        setSelHotelRoom(formattedRoomData)
        setRpIndex(0)

        roomDetailData.value = formattedRoomData
        roomSwiperList.value = imageUrlList
        roomCheckArr.value = [hotelDTO.checkInTime || '14:00', hotelDTO.checkOutTime || '12:00']
        hotelDetailData.value = hotelDTO

        if (roomDto.roomId && imageUrlList?.length > 0) {
          useSysStore().roomImageList = {
            ...useSysStore().roomImageList,
            [roomDto.roomId]: imageUrlList,
          }
        }

        roomDetailLoaded.value = true
      }
    })
    .catch((err) => {
      console.error('预加载房间详情失败:', err)
    })
    .finally(() => {
      roomDetailLoading.value = false
    })
}

// 打开房间详情弹窗
const openRoomDetailPopup = (openType: 'detail' | 'mustRead') => {
  if (!roomDetailLoaded.value) {
    toast.error('房间详情加载中，请稍后')
    return
  }
  setTimeout(() => {
    if (openType === 'mustRead') {
      roomDetailTabsRef.value?.openMustRead()
    } else {
      roomDetailTabsRef.value?.openPop()
    }
  }, 50)
}
// 打开房间详情
const openRoomDetail = () => {
  openRoomDetailPopup('detail')
}

const openCustomer = () => {
  if (!useSysStore().extUrl) return toast.show('暂无客服在线')
  openCustomerServiceChat(useSysStore().extUrl)
}
</script>

<style lang="scss" scoped>
.head-bg {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  z-index: -1;
  background: linear-gradient(180deg, #acf7ff 0%, #f8f8fa 100%);
}
.main-con {
  border: 2rpx solid #ffffff;
  border-radius: 30rpx 30rpx 0rpx 0rpx;
  box-shadow: 0rpx -4rpx 18rpx 0rpx rgba(0, 154, 164, 0.06);
  .scrip-bg {
    background: linear-gradient(
      237deg,
      rgba(130.19999831914902, 255, 21.000000648200512, 1),
      rgba(0, 215.0000023841858, 229.00000154972076, 1)
    );
    .scrip-con {
      background: linear-gradient(180deg, #e7feff 0%, #ffffff 43%);
    }
  }
  .prev-but-grey {
    box-shadow: 0rpx 6rpx 16rpx 0rpx rgba(187, 187, 187, 0.4);
  }
  .prev-but-blue {
    box-shadow: 0rpx 6rpx 16rpx 0rpx rgba(0, 215, 229, 0.4);
  }
}
:deep(.time-count-down) {
  display: inline-block !important;
  margin-left: 2px !important;
  font-size: 24rpx !important;
  color: #ffffff !important;
}
.borderCus {
  border: 2rpx solid #e5e5e5;
}

// :deep(.wd-button) {
//   flex: 1 !important;
// }
.footer-con {
  box-shadow: 0rpx -2rpx 20rpx 0rpx rgba(159, 159, 159, 0.1);
}

.dashed-line {
  width: 60rpx;
  height: 2rpx;
  border-top: 1px dashed #999a9f;
}
.dashed-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 96rpx;
  height: 36rpx;
  font-size: 22rpx;
  border: 2rpx solid #2f2f2f;
  border-radius: 167rpx 167rpx 167rpx 167rpx;
}

:deep(.custom-popup) {
  padding-top: 24rpx !important;
  background: #fff !important;
  border-top-left-radius: 24rpx !important;
  border-top-right-radius: 24rpx !important;
}

.custom-count-down {
  align-items: center;
  justify-content: center;

  width: 50rpx;
  height: 50rpx;
  padding: 2rpx 8rpx;
  font-size: 36rpx;
  color: #ff5d15;
  text-align: center;
  background: rgba(255, 93, 21, 0.1);
  border-radius: 4rpx;
}

.custom-count-down-colon {
  display: inline-block;
  margin: 0 4px;
  color: #ff5d15;
}
page {
  overflow: hidden;
}
.shadow-btn {
  box-shadow: 0rpx 18rpx 45rpx -13rpx rgba(0, 215, 229, 0.5);
}
:deep(.wd-message-box__content) {
  text-align: left !important;
}
</style>
