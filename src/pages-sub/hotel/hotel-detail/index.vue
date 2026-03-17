<route lang="json5" type="page">
{
  layout: 'default',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '酒店详情',
    disableScroll: true,
  },
}
</route>

<template>
  <scroll-view
    :scroll-top="scrollTop"
    :scroll-y="true"
    class="h-[100vh] box-border"
    @scroll="onScroll"
    @scrolltoupper="onScrollToUpper"
    @scrolltolower="onScrollToLower"
    @touchmove.stop.prevent="() => {}"
  >
    <view class="min-h-[100vh] bg-[#F3F4F8] hotel-detail-con">
      <fly-navbar :immersiveTop="oldScrollTop">
        <view class="box-border flex flex-row justify-between items-center w-full h-full pl-[44px]">
          <view
            class="flex-1 w-[0rpx] ellipsis-2 text-[28rpx] font-500 text-[#2F2F2F] break-all"
            v-show="isShowTit"
          >
            {{ roomDetail?.hotelName || '-' }}
          </view>
          <view v-show="!isShowTit"></view>

          <view class="order-last flex items-center">
            <view class="w-[40rpx] h-[40rpx] ml-[20rpx]">
              <button class="share-button" open-type="share" v-if="isShowTit">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/hotel-share-icon.png"
                  class="w-[40rpx] h-[40rpx]"
                />
              </button>
              <button class="share-button" open-type="share" v-else>
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/hotel-share-icon-white.png"
                  class="w-[40rpx] h-[40rpx]"
                />
              </button>
            </view>
            <wd-popover use-content-slot v-model="showCollectToast">
              <template #content>
                <view class="collect-toast-content">
                  <view
                    class="flex items-center justify-between w-full h-full px-[24rpx] box-border"
                  >
                    <view class="text-[#2F2F2F] text-[26rpx]">{{ collectMessage }}</view>
                    <view class="flex items-center text-[#00D7E5] text-[26rpx]" @click="gColloct">
                      <text>查看收藏列表</text>
                      <wd-icon
                        name="arrow-right"
                        size="24rpx"
                        custom-class="text-[#00D7E5] ml-[6rpx]"
                      ></wd-icon>
                    </view>
                  </view>
                </view>
              </template>
              <view
                v-if="isLogined"
                class="w-[40rpx] h-[40rpx] ml-[20rpx] mb-[10rpx]"
                @tap.prevent.stop="handleCollect"
              >
                <image
                  :src="
                    isCollect
                      ? 'https://hx-mp-res.hitrips.cn/bikecat/colloct-select-icon.png'
                      : 'https://hx-mp-res.hitrips.cn/bikecat/colloct-icon.png'
                  "
                  class="w-[40rpx] h-[40rpx]"
                  v-if="isShowTit"
                />
                <image
                  :src="
                    isCollect
                      ? 'https://hx-mp-res.hitrips.cn/bikecat/colloct-select-icon.png'
                      : 'https://hx-mp-res.hitrips.cn/bikecat/colloct-icon-white.png'
                  "
                  class="w-[40rpx] h-[40rpx]"
                  v-else
                />
              </view>
            </wd-popover>
          </view>
        </view>
      </fly-navbar>
      <HotelDetailSkeleton v-if="overlayShow"></HotelDetailSkeleton>

      <view v-else>
        <view class="w-full h-[635rpx]" id="share-img1">
          <wd-swiper
            v-if="customSwiperList?.length"
            :list="customSwiperList"
            autoplay
            v-model:current="currentIndex"
            @click="goPhotoWall"
            @change="swiperChange"
            height="635rpx"
          >
            <template #indicator="{ current }">
              <view
                v-if="bannerListTotal"
                class="absolute left-[28rpx] bottom-[88rpx] flex items-center"
              >
                <view
                  v-for="(item, index) in customSwiperList"
                  :key="'banner' + index"
                  :class="{
                    'banner-no-current': current !== index,
                    'banner-current': current === index,
                  }"
                  class="mx-[8rpx] rounded-[16rpx]"
                  @tap.prevent.stop="tapBannerItem(index)"
                >
                  <image
                    :src="item"
                    mode="scaleToFill"
                    class="w-[66rpx] h-[66rpx] rounded-[16rpx]"
                  />
                </view>
              </view>
              <view
                v-if="bannerListTotal"
                class="absolute right-[30rpx] bottom-[90rpx] flex items-center h-[44rpx] px-[14rpx] bg-[rgba(0,0,0,0.5)] leading-[44rpx] text-[#fff] rounded-[54rpx]"
                @click.prevent.stop="goPhotoWall"
              >
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/img-icon.png"
                  mode="aspectFit"
                  class="w-[22rpx] h-[22rpx]"
                />
                <view class="ml-[6rpx] text-[#fff] text-[24rpx]">{{ bannerListTotal }}</view>
                <wd-icon
                  name="arrow-right"
                  size="14rpx"
                  custom-class="pt-[2rpx] ml-[6rpx] text-[#fff]"
                ></wd-icon>
              </view>
              <!-- 收藏 -->
              <!-- <view class="absolute right-[30rpx] bottom-[165rpx]" v-if="isLogined">
                <image
                  :src="
                    isCollect
                      ? 'https://hx-mp-res.hitrips.cn/bikecat/colloct-select-icon.png'
                      : 'https://hx-mp-res.hitrips.cn/bikecat/colloct-icon.png'
                  "
                  class="w-[56rpx] h-[56rpx]"
                  @click.prevent.stop="handleCollect"
                />
              </view> -->
            </template>
          </wd-swiper>
        </view>
        <view
          class="relative z-8 box-border w-full p-[30rpx] mt-[-65rpx] mb-[20rpx] bg-[#fff] rounded-t-[30rpx] rounded-b-[24rpx]"
        >
          <view
            class="flex justify-between mb-[28rpx]"
            @click.prevent.stop="goToDetailFacilities()"
            id="share-img2"
          >
            <view class="leading-[54rpx] text-[42rpx] hm-medium font-500 text-[#2F2F2F] break-all">
              {{ roomDetail?.hotelName || '-' }}
              <template v-if="showStarRateList?.includes(roomDetail?.starRate)" class="ml-[20rpx]">
                <image
                  v-if="roomDetail?.starRate === '5'"
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/five-star-tag.png"
                  mode="aspectFit"
                  class="w-[122rpx] h-[36rpx] mt-[-12rpx]"
                />
                <image
                  v-if="roomDetail?.starRate === '4'"
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/four-star-tag.png"
                  mode="aspectFit"
                  class="w-[122rpx] h-[36rpx] mt-[-12rpx]"
                />
                <image
                  v-if="roomDetail?.starRate === '3'"
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/three-star-tag.png"
                  mode="aspectFit"
                  class="w-[87rpx] h-[36rpx] mt-[-12rpx]"
                />
              </template>

              <template v-else-if="roomDetail?.category">
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star1-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[10rpx]"
                  v-if="roomDetail?.category == '3'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star3-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[10rpx]"
                  v-if="roomDetail?.category == '5'"
                />
                <image
                  src="https://hx-mp-res.hitrips.cn/museum-wechat/star2-tag.png"
                  mode="scaleToFill"
                  class="w-[62rpx] h-[32rpx] flex-shrink-0 ml-[10rpx]"
                  v-if="roomDetail?.category == '4'"
                />
              </template>
            </view>
          </view>
          <!-- <view class="flex flex-wrap pb-[18rpx] hotel-tag">
            <view
              v-for="(promotionsItem, index) in roomDetail.serviceFacilities?.slice(0, 4)"
              :key="'promotions' + index"
              class="flex items-center box-border h-[38rpx] px[8rpx] py-[5rpx] mr-[12rpx] mb-[12rpx] bg-[#fff] rounded-[6rpx] border border-solid border-[rgba(128,59,0,0.3)]"
            >
              <view class="leading-[28rpx] text-[#803B00] text-[20rpx]">
                {{ promotionsItem.facilityName }}
              </view>
            </view>
          </view> -->

          <FacilityList
            :roomDetail="roomDetail"
            :hotelId="query?.hotelId"
            id="share-img3"
          ></FacilityList>
          <view
            class="flex justify-between items-center box-border w-full h-[140rpx] px-[25rpx] map-bg mt-[22rpx]"
            @tap="openMap"
          >
            <view class="flex flex-col justify-center">
              <view
                v-if="roomDetail?.businessZoneName"
                class="max-w-[500rpx] leading-[40rpx] text-[26rpx] text-[#2F2F2F] hm-medium-500 truncate"
                :class="roomDetail?.address ? 'truncate' : 'ellipsis-2'"
              >
                {{ roomDetail?.businessZoneName }}
              </view>
              <view
                v-if="roomDetail?.address"
                class="max-w-[500rpx] mt-[6rpx] text-[#767675] text-[26rpx] leading-[34rpx] truncate"
                :class="roomDetail?.businessZoneName ? 'truncate' : 'ellipsis-2'"
              >
                {{ roomDetail?.address }}
              </view>
            </view>

            <view class="flex flex-col items-center ml-[10rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/loction-icon.png"
                mode="scaleToFill"
                class="w-[42rpx] h-[42rpx]"
              />
              <text class="text-[#595959] mt-[10rpx] text-[22rpx] leading-[26rpx]">地图</text>
            </view>
          </view>
        </view>

        <view
          :style="{
            top: `${(safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 44}px`,
          }"
          id="calendar-container"
          class="sticky z-[8]"
        >
          <view
            v-show="isCalendarSticky"
            class="bg-[#fff] flex items-center py-[20rpx] px-[24rpx]"
            id="fixed-tabs"
          >
            <view class="flex-1 text-center" v-for="item in stickyTabs" :key="item.id">
              <view class="relative inline-block" @tap.stop="scrollToSection(item.id)">
                <text
                  class="text-[32rpx] leading-[48rpx] z-1 relative"
                  :class="[activeTab === item.id ? 'font-bold text-[#2F2F2F]' : 'text-[#999A9F]']"
                >
                  {{ item.label }}
                </text>
                <view
                  class="absolute left-[15%] bottom-[-12rpx] right-[15%] h-[12rpx] bg-[#00D7E5] rounded-full z-0"
                  v-if="activeTab === item.id"
                ></view>
              </view>
            </view>
          </view>
          <view
            v-show="activeTab !== 'facility-policy' && activeTab !== 'nearby-hotels'"
            class="flex items-center justify-between p-[30rpx] bg-[#fff]"
          >
            <HotelCalendarCell
              ref="HotelCalendarCellRef"
              class="flex-1 z-999"
              @handleDateConfirm="
                () => {
                  goTop(dateScrollTopVal)
                  handleDateConfirm()
                }
              "
            >
              <view class="flex-1 flex items-center justify-between" @tap="openCalendar">
                <view class="flex items-center">
                  <view class="text-[32rpx] text-[#2F2F2F] hm-medium font-500 leading-[45rpx]">
                    {{ dayjs(useSearchStore().hotelDateRange.arrivalDate).format('MM-DD') }}
                  </view>
                  <view class="ml-[6rpx] text-[24rpx] text-[#767675] leading-[36rpx]">入住</view>
                </view>
                <view class="w-[40rpx] border-b border-b-solid border-b-[#C7C7C7]"></view>
                <view
                  class="px-[20rpx] bg-[#F3F4F8] text-[24rpx] text-[#2F2F2F] font-bold leading-[36rpx] rounded-[10rpx]"
                >
                  {{ `共${cacheDayNum}晚` }}
                </view>
                <view class="w-[40rpx] border-b border-b-solid border-b-[#C7C7C7]"></view>
                <view class="flex items-center">
                  <view class="text-[32rpx] text-[#2F2F2F] hm-medium font-500 leading-[45rpx]">
                    {{ dayjs(useSearchStore().hotelDateRange.departureDate).format('MM-DD') }}
                  </view>
                  <view class="ml-[6rpx] text-[24rpx] text-[#767675] leading-[36rpx]">离店</view>
                </view>
              </view>
            </HotelCalendarCell>
          </view>
          <view v-show="activeTab != 'hotel-reservation'" class="h-[105rpx]"></view>
        </view>
        <view
          class="relative z-1 h-[110rpx] bg-[linear-gradient(180deg,#FFFFFF_0%,#F2F3F7_100%)]"
        ></view>
        <view
          class="relative pt-[15rpx] px-[24rpx] pb-[20rpx] mt-[-110rpx]"
          :class="loading ? 'z-[2]' : ''"
          id="hotel-reservation"
        >
          <!-- <view class="absolute w-full h-[110rpx] top-0 left-0 z-[0] gradient-bg"></view> -->

          <template v-if="!loading">
            <!-- 改异步加载 -->
            <template v-if="roomsList?.length">
              <template v-for="(rPItem, rPIndex) in displayRooms" :key="'rp' + rPIndex">
                <view :id="'rp-' + rPItem.roomId" class="mb-[20rpx]">
                  <HotelRoomItem
                    :facilities="roomDetail?.facilities"
                    :roomItem="rPItem"
                    :checkArr="[roomDetail.checkInTime, roomDetail.checkOutTime]"
                    :roomDetail="roomDetail"
                    @check-fail="getRpDetail"
                    @check-loading="getCheckStatus"
                    @handleRoomTypePopClose="scrollToSection('rp-' + rPItem.roomId, true)"
                  ></HotelRoomItem>
                </view>
              </template>

              <!-- 显示已售罄房间按钮 -->
              <view
                v-if="soldOutRooms.length > 0 && !showSoldOutRooms"
                class="flex justify-center items-center mb-[0rpx] py-[24rpx] bg-[#fff] rounded-[20rpx]"
                @click="toggleSoldOutRooms"
              >
                <view class="text-[28rpx] text-[#767676] mr-[8rpx]">
                  酒店房源紧张！查看其他{{ soldOutRooms.length }}个已订完的房型
                </view>
                <wd-icon name="arrow-down" size="28rpx" custom-class="text-[#767676]"></wd-icon>
              </view>

              <!-- 渲染中提示 -->
              <view v-if="isRendering" class="flex justify-center items-center py-[20rpx]">
                <view class="text-[24rpx] text-[#999]">加载中...</view>
              </view>
            </template>

            <template v-if="hourlyRoomList?.length">
              <view class="text-[32rpx] mt-[30rpx] mb-[20rpx] hm-medium font-500">
                钟点房（{{ hourlyRoomList?.length }}）
              </view>
              <template v-for="(rPItem, rPIndex) in displayHourlyRooms" :key="'hourly' + rPIndex">
                <!-- <view>{{ rPItem }}</view> -->
                <view class="mb-[20rpx]">
                  <HotelHourlyRoomItem
                    :facilities="roomDetail?.facilities"
                    :roomItem="rPItem"
                    :checkArr="[
                      `${rPItem?.ratePlans[0]?.hourRule?.earliestLiveTime}:00`,
                      `${rPItem?.ratePlans[0]?.hourRule?.latestLiveTime}:00`,
                    ]"
                    :roomDetail="roomDetail"
                    @check-fail="getRpDetail"
                    @check-loading="getCheckStatus"
                  ></HotelHourlyRoomItem>
                </view>
              </template>

              <!-- 展开全部钟点房按钮 -->
              <view
                v-if="hourlyRoomList.length > 1"
                class="flex justify-center items-center mb-[0rpx] py-[24rpx] bg-[#fff] rounded-[20rpx]"
                @click="toggleAllHourlyRooms"
              >
                <view class="text-[24rpx] text-[#595959] mr-[8rpx]">
                  {{ showAllHourlyRooms ? '收起' : '展开全部房型' }}
                </view>
                <wd-icon
                  :name="showAllHourlyRooms ? 'arrow-up' : 'arrow-down'"
                  size="28rpx"
                  custom-class="text-[#595959]"
                ></wd-icon>
              </view>

              <!-- 钟点房渲染中提示 -->
              <view v-if="isHourlyRendering" class="flex justify-center items-center py-[20rpx]">
                <view class="text-[24rpx] text-[#999]">加载中...</view>
              </view>
            </template>

            <!-- 空数据 -->
            <view
              v-else-if="!roomsList?.length && !hourlyRoomList?.length"
              class="relative z-1 flex justify-start items-center pt-368rpx] pb-[38rpx]"
            >
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/no-rp-icon.png"
                mode="aspectFit"
                class="w-[200rpx] h-[200rpx]"
              />
              <view class="flex flex-col ml-[30rpx] justify-center items-start" v-if="noLogin">
                <view
                  class="text-[28rpx] leading-[44rpx] text-[#2F2F2F] text-left mt-[47rpx] font-500"
                >
                  为了获取最佳房型和报价信息，请先登录~
                </view>

                <view
                  class="w-[174rpx] rounded-[8rpx] h-[56rpx] text-[#00D7E5] text-[26rpx] flex items-center justify-center border-solid border-[#00D7E5] border-[2rpx] mt-[12rpx]"
                  @click="goLogin"
                >
                  立即登录
                </view>
              </view>

              <view class="flex flex-col ml-[30rpx]" v-else>
                <view
                  class="text-[28rpx] leading-[44rpx] text-[#2F2F2F] text-center mt-[47rpx] font-500"
                >
                  您选的日期暂无可预订房型
                </view>
                <view class="text-[#767675] text-[24rpx]">酒店不定时补充房源</view>

                <view
                  class="w-[174rpx] rounded-[8rpx] h-[56rpx] text-[#00D7E5] text-[26rpx] flex items-center justify-center border-solid border-[#00D7E5] border-[2rpx] mt-[12rpx]"
                  @click="getFirstRetry"
                  v-if="isFirstLoad"
                >
                  <image
                    src="https://hx-mp-res.hitrips.cn/bikecat/no-rp-btn.png"
                    mode="scaleToFill"
                    class="w-[24rpx] h-[24rpx] mr-[8rpx]"
                  />
                  重试一次
                </view>
              </view>
            </view>
          </template>
          <view v-else class="flex flex-col center">
            <loading-logo />
            <text class="text-[#595959] text-[26rpx] mt-[4rpx] pb-[100rpx]">
              正在全网搜索低价，请稍等...
            </text>
          </view>
        </view>

        <!-- 设施服务 -->
        <view
          id="facility-policy"
          class="mt-[10rpx] flex flex-col gap-[30rpx] text-[#222222] bg-[#fff] p-[30rpx] mb-[20rpx] rounded-[20rpx]"
          v-if="roomDetail.facilityV2"
        >
          <view class="text-[38rpx] hm-bold-2 leading-[42rpx]">设施服务</view>

          <view class="flex flex-col gap-[30rpx]">
            <view v-for="(facileItem, facIdx) in roomDetail.facilityV2.slice(0, 4)" :key="facIdx">
              <view class="flex items-center gap-[16rpx] mb-[24rpx]">
                <wd-img
                  width="40rpx"
                  height="40rpx"
                  :src="`https://hx-mp-res.hitrips.cn/bikecat/facilitieId-${facileItem?.facilityTypeId}.png`"
                  custom-class="shrink-0"
                >
                  <template #error>
                    <image
                      src="https://hx-mp-res.hitrips.cn/bikecat/facilitie-general.png"
                      mode="scaleToFill"
                      class="w-[40rpx] h-[40rpx]"
                    />
                  </template>
                </wd-img>

                <text class="text-[30rpx] hm-bold-2">{{ facileItem.facilityTypeName }}</text>
              </view>
              <view class="ml-[56rpx] grid grid-cols-2 gap-[24rpx]">
                <template
                  v-if="facileItem.facilityTypeId === 2 && roomDetail.parkInfos?.length > 0"
                >
                  <view
                    v-for="(parkInfo, parkInfoIndex) in roomDetail.parkInfos.slice(0, 4)"
                    :key="`${parkInfo.type}_${parkInfoIndex}`"
                  >
                    <view class="flex items-center gap-[4rpx]">
                      <text class="text-[26rpx] hm-medium-500">{{ parkInfo.title }}</text>
                      <view
                        v-if="parkInfo.title.includes('免费') || parkInfo.title.includes('收费')"
                        class="leading-[30rpx] text-[20rpx] px-[8rpx] rounded-[8rpx] shrink-0"
                        :class="
                          parkInfo.title.includes('免费')
                            ? 'bg-[rgba(0,103,144,0.12)] text-[#006790]'
                            : 'bg-[#F2F4F8] text-[#555555]'
                        "
                      >
                        {{ parkInfo.title.includes('免费') ? '免费' : '收费' }}
                      </view>
                    </view>
                  </view>
                </template>
                <view
                  v-for="(infoList, infoListIndex) in facileItem.facilityTypeId === 2 &&
                  roomDetail.parkInfos
                    ? facileItem.facilityInfoList.slice(
                        0,
                        4 - Math.min(roomDetail.parkInfos.length, 4),
                      )
                    : facileItem.facilityInfoList.slice(0, 4)"
                  :key="`${infoList.facilityId}_${infoListIndex}`"
                >
                  <view class="flex items-center gap-[4rpx]">
                    <text class="text-[26rpx]">{{ infoList.facilityName }}</text>
                    <view
                      v-if="infoList.feeInfo?.feeChargeType"
                      class="leading-[30rpx] text-[20rpx] px-[8rpx] rounded-[8rpx] shrink-0"
                      :class="
                        infoList.feeInfo.feeChargeType === 'None'
                          ? 'bg-[rgba(255,93,21,0.12)] text-[#FF5D15]'
                          : infoList.feeInfo.feeChargeType === 'Free'
                            ? 'bg-[rgba(0,103,144,0.12)] text-[#006790]'
                            : 'bg-[#F2F4F8] text-[#555555]'
                      "
                    >
                      {{ getFeeInfoName(infoList.feeInfo.feeChargeType) }}
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>

          <view
            class="mx-auto border-[#888888] border-solid text-[26rpx] rounded-[8rpx] border-[1px] px-[28rpx] py-[16rpx]"
            @click.prevent.stop="goToDetailFacilities('facility-services')"
          >
            查看全部设施
          </view>
        </view>

        <!-- 订房必读 -->

        <view class="bg-white text-[#222222] px-[24rpx] py-[30rpx] mb-[16rpx]">
          <view class="hm-bold-2 text-[38rpx] leading-[42rpx] mb-[30rpx]">订房必读</view>
          <view class="flex flex-col gap-[30rpx]">
            <!-- 接待政策 -->
            <view v-if="roomDetail.bookingNoticeFacilities?.length > 0 && displayBookingRules[0]">
              <view class="flex items-center gap-[16rpx] mb-[24rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/receptionCrowd.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">可接待人群</view>
              </view>
              <view
                class="pl-[56rpx] text-[26rpx]"
                v-for="(item, idx) in roomDetail.bookingNoticeFacilities"
                :key="idx"
              >
                {{ item?.facilityName }}
              </view>
            </view>
            <!-- 入离时间 -->
            <view v-if="roomDetail?.checkInTime && displayBookingRules[1]">
              <view class="flex items-center gap-[16rpx] mb-[24rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/time-notice.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">入离时间</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">
                {{
                  `入住时间：${roomDetail?.checkInTime}以后，离店时间：${roomDetail?.checkOutTime}前`
                }}
              </view>
            </view>
            <!-- 重要通知 -->
            <view v-if="roomDetail?.description && displayBookingRules[2]">
              <view class="flex items-center gap-[16rpx] mb-[24rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/main-info.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">重要通知</view>
              </view>
              <view
                class="pl-[56rpx] text-[26rpx] leading-[42rpx]"
                v-html="roomDetail?.description"
              ></view>
            </view>
            <!-- 城市通知 -->
            <view
              v-if="cityInfoList.length > 0 && displayBookingRules[3]"
              class="flex flex-col gap-[24rpx]"
            >
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/main-info.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">城市通知</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[20rpx] leading-[42rpx]">
                <view class="" v-for="cityInfo in cityInfoList" :key="cityInfo.text">
                  {{ cityInfo.text }}
                  <text v-if="cityInfo.start && cityInfo.end" class="font-500">
                    (提示有效期 {{ cityInfo.start }}至{{ cityInfo.end }})
                  </text>
                </view>
              </view>
            </view>

            <!-- 酒店通知 -->
            <view
              v-if="hotelInfoList.length > 0 && displayBookingRules[4]"
              class="flex flex-col gap-[24rpx]"
            >
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/main-info.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">酒店通知</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[20rpx]">
                <view
                  class="leading-[42rpx]"
                  v-for="cityInfo in hotelInfoList"
                  :key="cityInfo.text"
                >
                  {{ cityInfo.text }}
                  <text v-if="cityInfo.start && cityInfo.end" class="font-500">
                    (提示有效期 {{ cityInfo.start }}至{{ cityInfo.end }})
                  </text>
                </view>
              </view>
            </view>
          </view>

          <!--iew class=" -->
          <view
            v-if="bookingRulesCount > 2"
            class="flex justify-center items-center mt-[30rpx]"
            @click="toggleBookingRules"
          >
            <view class="text-[24rpx] text-[#595959] mr-[8rpx]">
              {{ showAllBookingRules ? '收起' : '查看全部订房必读' }}
            </view>
            <wd-icon
              :name="showAllBookingRules ? 'arrow-up' : 'arrow-down'"
              size="28rpx"
              custom-class="text-[#595959]"
            ></wd-icon>
          </view>
        </view>

        <!-- 酒店政策 -->
        <view class="bg-white text-[#222222] px-[24rpx] py-[30rpx] mb-[16rpx]">
          <view class="hm-bold-2 text-[38rpx] leading-[42rpx] mb-[30rpx]">酒店政策</view>
          <view class="flex flex-col gap-[30rpx]">
            <!-- 年龄限制 -->
            <view class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/age-limit.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">年龄限制</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">入住办理人需年满18岁</view>
            </view>
            <!-- 儿童及加床 -->
            <view v-if="roomDetail?.childPolicy" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/facilitieId-24.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">儿童及加床</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">
                {{
                  getChildLimit(
                    roomDetail.childPolicy.allowChildrenToStayV2,
                    roomDetail.childPolicy.allowChildrenToStaLimitOfChildAge,
                  )
                }}
              </view>
              <!-- 婴儿床及加床政策 -->
              <view
                v-if="
                  roomDetail?.childPolicy?.allowUseExistingBedV2 === 'true' ||
                  roomDetail?.childPolicy?.extraBedLimit === '1' ||
                  roomDetail?.childPolicy?.ExtraCribLimit === '1'
                "
                class="flex flex-col gap-[24rpx] pl-[56rpx]"
              >
                <view class="text-[26rpx] hm-medium-500">婴儿床及加床政策</view>
                <view class="text-[26rpx] flex flex-col gap-[20rpx]">
                  <view class="text-[26rpx] leading-[42rpx]">
                    每间客房的加床/加婴儿床政策根据您所选的房型有所不同，请具体查看预订房型政策
                  </view>
                  <view
                    class="flex flex-col border-t border-l border-[#EAEAEA] border-l-solid text-[24rpx]"
                    v-if="Object.keys(extraBed).length > 0"
                  >
                    <view class="flex items-center">
                      <view
                        class="flex-1 flex items-center justify-center h-[66rpx] bg-[#F4F6FC] border-y border-y-solid border-r border-r-solid border-[#EAEAEA]"
                      >
                        年龄
                      </view>
                      <view
                        class="flex-1 flex items-center justify-center h-[66rpx] bg-[#F4F6FC] border-y border-y-solid border-r border-r-solid border-[#EAEAEA]"
                      >
                        床铺
                      </view>
                      <view
                        class="flex-1 flex items-center justify-center h-[66rpx] bg-[#F4F6FC] border-y border-y-solid border-r border-r-solid border-[#EAEAEA]"
                      >
                        费用
                      </view>
                    </view>
                    <view v-for="(item, index) in extraBed" :key="index" class="flex flex-col">
                      <view class="grid grid-cols-3">
                        <view
                          class="min-h-[66rpx] p-[4rpx] flex items-center justify-center border-r border-b border-b-solid border-r-solid border-[#EAEAEA]"
                        >
                          {{ index }}
                        </view>
                        <view class="col-span-2">
                          <view
                            class="grid grid-cols-2"
                            v-for="itemFee in item"
                            :key="`${itemFee.type}-${itemFee.bedDesc}`"
                          >
                            <view
                              class="min-h-[66rpx] p-[4rpx] flex items-center justify-center text-center border-b border-b-solid border-[#EAEAEA] border-r border-r-solid"
                            >
                              {{ itemFee.bedDesc }}
                            </view>
                            <view
                              class="min-h-[66rpx] p-[4rpx] flex items-center justify-center text-center border-b border-b-solid border-[#EAEAEA] border-r border-r-solid"
                              :class="itemFee.feeDesc === '免费' ? 'text-[#006790]' : ''"
                            >
                              {{ itemFee.feeDesc }}
                            </view>
                          </view>
                        </view>
                      </view>
                    </view>
                  </view>
                </view>
              </view>
              <!-- 儿童早餐 -->
              <view
                class="pl-[56rpx]"
                v-if="roomDetail?.childPolicy?.childBreakfast?.setSeparately === 'T'"
              >
                <view class="pb-[24rpx] text-[30rpx] hm-bold-2">儿童早餐</view>
                <view class="pb-[24rpx] text-[26rpx] flex flex-col gap-[20rpx]">
                  <view
                    class="flex flex-col border-t border-l border-[#EAEAEA] border-l-solid text-[24rpx]"
                  >
                    <view class="flex items-center">
                      <view
                        class="flex-1 flex items-center justify-center h-[66rpx] bg-[#F4F6FC] border-y border-y-solid border-r border-r-solid border-[#EAEAEA]"
                      >
                        年龄
                      </view>
                      <view
                        class="flex-1 flex items-center justify-center h-[66rpx] bg-[#F4F6FC] border-y border-y-solid border-r border-r-solid border-[#EAEAEA]"
                      >
                        费用
                      </view>
                    </view>
                    <view
                      v-for="(item, index) in childBreakfast"
                      :key="item.name"
                      class="flex flex-col"
                    >
                      <view class="grid grid-cols-2">
                        <view
                          class="min-h-[66rpx] p-[4rpx] flex items-center justify-center border-r border-b border-b-solid border-r-solid border-[#EAEAEA]"
                        >
                          {{ item.name }}
                        </view>
                        <view
                          class="min-h-[66rpx] p-[4rpx] flex items-center justify-center border-r border-b border-b-solid border-r-solid border-[#EAEAEA]"
                          :class="item.fee === '免费' ? 'text-[#006790]' : ''"
                        >
                          {{ item.fee }}
                        </view>
                      </view>
                    </view>
                  </view>
                </view>
                <view class="text-[26rpx] leading-[42rpx]">
                  加床政策、儿童人数请参考您所选择的客房政策，若超过房型限定人数，可能需要收取额外费用。提出的任何请求均需要获得酒店的确认，所有服务详情以酒店告知为准。
                </view>
              </view>
            </view>
            <!-- 宠物 -->
            <view v-if="roomDetail?.petPolicy" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/pet.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">宠物</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] leading-[42rpx]">
                {{ roomDetail?.petPolicy }}
              </view>
            </view>
            <!-- 入住方式 -->
            <view class="flex flex-col gap-[24rpx]" v-if="checkinPolicies.length > 0">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/check-in.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">入住方式</view>
              </view>
              <view
                class="pl-[56rpx] text-[26rpx] flex flex-col gap-[24rpx] leading-[42rpx]"
                v-for="item in checkinPolicies"
                :key="item.checkInWay"
              >
                <view>{{ getCheckInWay(item.checkInWay) }}</view>
                <view v-if="item?.checkInAddress">{{ item?.checkInAddress }}</view>
                <view v-if="item?.checkInNote">{{ item?.checkInNote }}</view>
              </view>
            </view>
            <!-- 证件提示 -->
            <view class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/age-limit.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">证件提示</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[24rpx] leading-[42rpx]">
                需携带所有入住人的有效身份证件(例如身份证、护照)，一人一证办理入住
              </view>
            </view>
            <!-- 收费说明 -->
            <view
              class="flex flex-col gap-[24rpx]"
              v-if="roomDetail?.depositPolicy?.depositSwitch === 1"
            >
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/deposit.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">收费说明</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[24rpx]">
                <view>
                  押金收取方式：{{
                    roomDetail.depositPolicy?.frequency == 1
                      ? '固定'
                      : roomDetail.depositPolicy?.frequency == 2
                        ? '每间'
                        : '每晚'
                  }}收取费用￥{{ roomDetail.depositPolicy?.amount }}
                </view>
                <view>押金支付方式：{{ getPayType(roomDetail.depositPolicy?.payType) }}</view>
                <view>
                  押金退还方式：{{
                    !roomDetail.depositPolicy?.refundType ||
                    roomDetail.depositPolicy?.refundType?.includes(1)
                      ? '原路退还'
                      : '不原路退'
                  }}
                </view>
                <view>
                  押金退还时间：{{
                    roomDetail.depositPolicy?.refundTime === 0
                      ? '当日退还'
                      : roomDetail.depositPolicy?.refundTime === 1
                        ? '一周内退还'
                        : '两周内退还'
                  }}
                </view>
              </view>
            </view>
          </view>
        </view>

        <!-- 周边酒店 -->
        <view id="nearby-hotels" class="bg-[#fff] py-[30rpx] mb-[20rpx] rounded-[20rpx]">
          <view class="flex justify-between items-center pb-[24rpx] px-[24rpx]">
            <view class="text-[38rpx] text-[#2F2F2F] hm-bold-2 leading-[42rpx]">周边酒店</view>
          </view>

          <template v-for="(item, index) in peripheryDataList" :key="index">
            <HotelListItem
              v-if="item?.hotelId != query.hotelId"
              :hotelItem="item"
              :isFirst="Number(index) === 0"
              :isLast="Number(index) === peripheryDataList?.length - 1"
              :custom-style="{
                marginBottom: '-18rpx',
                borderRadius: '0rpx',
              }"
              :selectIdx="Number(index)"
              currentPageName="hotelDetail"
            ></HotelListItem>
          </template>

          <view
            class="mx-auto w-[268rpx] my-[30rpx] text-[24rpx] border-[#888888] border-solid text-center rounded-[8rpx] border-[1px] px-[33rpx] py-[16rpx]"
            @click.prevent.stop="goHotelList"
          >
            查看更多附近的酒店
          </view>
        </view>
        <view class="w-full text-center mt-[20rpx] pb-[120rpx]">
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/hotel-btm-logo.png"
            mode="scaleToFill"
            class="w-[620rpx] h-[160rpx]"
          />
        </view>

        <!-- 底部安全区 -->
        <view class="bg-[#fff] pb-[40rpx]">
          <wd-gap safe-area-bottom height="0"></wd-gap>
        </view>
        <ac-backtop
          :isCollect="isCollect"
          :hotelId="query.hotelId"
          :lowRate="query.lowRate"
          :hotelInfo="roomDetail"
          :activeTab="activeTab"
          @onScrollChange="onScrollChange"
          @onCollectChange="getCollectInfo"
        ></ac-backtop>

        <!-- <customer-fab /> -->
      </view>
    </view>
    <!-- <login-toolbar :isLogined="isLogined" /> -->
  </scroll-view>

  <wd-overlay :show="checkShow">
    <view class="wrapper">
      <loading-logo />
      <!-- <text class="text-[#595959] text-[26rpx] mt-[4rpx]">正在全网搜索低价，请稍等...</text> -->
    </view>
  </wd-overlay>

  <!-- 分享图生成组件 -->
  <wxml-to-canvas
    ref="posterRef"
    canvas-id="sharePosterCanvas"
    :width="375"
    :height="300"
    @bindimgOK="onPosterOK"
    @bindimgErr="onPosterErr"
  />
</template>
<script lang="ts" setup>
import { navigateTo } from '@/utils/navigateTo'
import HotelRoomItem from './components/hotel-room-item.vue'
import HotelHourlyRoomItem from './components/hotel-hourly-room-item.vue'
import WxmlToCanvas from '@/components/wxml-to-canvas/wxml-to-canvas.vue'

import { GetHotelDetail, GetRpDetail } from '@/service/hotel/hotel'
import { ELongHotelDetailDTO, ELongHotelImage, Room } from '@/service/hotel/hotel.d'
import { openLocation, useDebounce, useThrottle } from '@/utils/index'
import {
  useSysStore,
  useSearchStore,
  useOrderStore,
  useHotelFillOrder,
  useUserStore,
  useHotelPoiStore,
} from '@/store'
import { GetCollectInfo, hotelCollect } from '@/service/collect/collect'
import { useToast } from 'wot-design-uni'
import dayjs from 'dayjs'
import HotelCalendarCell from '@/components/hotel-calendar-cell/hotel-calendar-cell.vue'
import HotelDetailSkeleton from './components/hotel-detail-skeleton.vue'
// import { cancelRequest } from '@/utils/http'
import { GetHotelRecommend } from '@/service/hotel/hotel'
import FacilityList from './components/facility-list.vue'
import HotelListItem from '@/pages-sub/hotel/hotel-list/components/hotel-list-item.vue'
import { ELongHotelDTO } from '@/service/hotel/hotel.d'

const { safeAreaInsets, safeArea, statusBarHeight } = uni.getWindowInfo() // 获取手机安全区域
const HotelCalendarCellRef = ref()
const scrollTop = ref(0)
const oldScrollTop = ref(0)
const dateScrollTopVal = ref(370)
const isShowTit = ref(false)
const isCollect = ref<boolean>(false) // 是否收藏
const showCollectToast = ref(false) // 是否显示收藏气泡
const collectMessage = ref('') // 收藏提示信息
const bannerListTotal = ref(0) // 轮播图总数
const currentIndex = ref<number>(0) // 当前索引
const query = defineProps<{
  hotelId: string
  lowRate: string
  review: string
  parentPageName?: string
}>()
const roomDetail = ref<ELongHotelDetailDTO>({}) // 房间详情

const hourlyRoomList = ref<Room[]>([]) // 钟点房列表
const peripheryDataList = ref<ELongHotelDTO>([])

const { setHotelDetail, setIsClickRoomTypeBut } = useHotelFillOrder()
const isLogined = computed(() => useUserStore().isLogined ?? false)
const showStarRateList = ref(['3', '4', '5'])
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

// tabs 配置
const stickyTabs = ref([
  { id: 'hotel-reservation', label: '酒店预订' },
  { id: 'facility-policy', label: '设施政策' },
  { id: 'nearby-hotels', label: '周边酒店' },
])
const activeTab = ref('hotel-reservation')
const isClickingTab = ref(false) // 标记是否正在点击 tab 跳转
const isCalendarSticky = ref(false) // 标记日历是否吸顶
const loading = ref(true)
const showReBtn = ref(false) //重新加载按钮
// 轮播图图片
const customSwiperList = ref([])

const goToDetailFacilities = (tabId?: string) => {
  useSysStore().isRefreshRp = false
  navigateTo('/pages-sub/hotel/hotel-detail-facilities/index', {
    hotelId: query?.hotelId,
    lowRate: query?.lowRate,
    tabId,
  })
}
let timers = null
const handleCollect = () => {
  useUserStore().judgeLogin(() => {
    hotelCollect({
      id: query.hotelId,
      flag: !isCollect.value,
      collectionPrice: Number(query?.lowRate || 0),
      // collectionPrice: roomDetail.value.lowRate,
      hotelInfo: {
        score: roomDetail.value?.serviceRank?.summaryScore,
        facilities: roomDetail.value.facilities,
        thumbNailUrl: roomDetail.value.thumbNailUrl,
      },
    }).then((res) => {
      const message = isCollect.value ? '收藏取消' : '收藏成功'
      collectMessage.value = message
      // 清除之前的定时器（防止多个提示叠加）
      if (timers) clearTimeout(timers)
      showCollectToast.value = true
      // 3秒后自动关闭
      timers = setTimeout(() => {
        showCollectToast.value = false
      }, 3000)

      // 🔥 先更新本地收藏状态，再同步到 refreshObj
      getCollectInfo()
    })
  })
}

// 跳转到收藏列表
const gColloct = () => {
  showCollectToast.value = false
  useSysStore().isRefreshRp = false
  navigateTo('/pages-sub/collection/index')
}
const overlayShow = ref(true)
const getCollectInfo = (isHandle?: boolean) => {
  GetCollectInfo(query.hotelId).then((res) => {
    isCollect.value = res?.data?.isCollect ?? false

    // 🔥 收藏状态更新后，立即同步到 refreshObj（无论查价接口状态如何）
    const currentRefreshObj = useSysStore().refreshObj
    if (currentRefreshObj.hotelId === query.hotelId) {
      useSysStore().refreshObj.favorite = isCollect.value
      console.log('✅ 更新 refreshObj 收藏状态:', isCollect.value, '酒店ID:', query.hotelId)
    }

    if (isHandle) {
      getRpDetail()
    }
  })
}
const isFirstLoad = ref(true)
const getFirstRetry = () => {
  loading.value = true
  isFirstLoad.value = false

  getRpDetail()
}
//
const handleDateConfirm = () => {
  const arrivalDate = useSearchStore().hotelDateRange.arrivalDate
  const departureDate = useSearchStore().hotelDateRange.departureDate

  // 验证日期有效性
  if (!arrivalDate || !departureDate) {
    console.error('日期无效，取消搜索', { arrivalDate, departureDate })
    return
  }
  // cancelRequest(
  //   {
  //     method: 'post',
  //     url: '/query/bikecat/quote/room-detail/v2',
  //   },
  //   'noParams',
  // )

  loading.value = true
  roomsList.value = []
  showReBtn.value = false
  showSoldOutRooms.value = false // 重置显示状态
  showAllHourlyRooms.value = false // 重置钟点房显示状态
  hourlyRenderedCount.value = 1 // 重置钟点房渲染计数

  fetchHotelDetail()
  overlayShow.value = false
}
const filterImagesData = () => {
  const result = []
  // 如果 images 不存在或为 null，直接返回空数组
  if (!roomDetail.value?.images) {
    return result
  }
  // 提取 isCoverImage === 'true' 的项
  // 主图
  for (let item of roomDetail.value.images) {
    if (item.isCoverImage == true) {
      result.push(item)
      if (result.length >= 4) return result
    }
  }
  // 如果不足4个，接着提取 type === '5' && isCoverImage !== 'true' 的项
  // 外观
  for (let item of roomDetail.value.images) {
    if (item.type === '5' && item.isCoverImage != true) {
      result.push(item)
      if (result.length >= 4) return result
    }
  }
  // 如果还不足4个，最后提取 type === '2' && isCoverImage !== 'true' 的项
  // 休闲
  for (let item of roomDetail.value.images) {
    if (item.type === '2' && item.isCoverImage != true) {
      result.push(item)
      if (result.length >= 4) return result
    }
  }
  // 如果还不足4个，最后提取 type === '11' && isCoverImage !== 'true' 的项
  // 公共区域
  for (let item of roomDetail.value.images) {
    if (item.type === '11' && item.isCoverImage != true) {
      result.push(item)
      if (result.length >= 4) return result
    }
  }

  return result
}

// 城市通知
const cityInfoList = computed(() => {
  return roomDetail.value?.notices?.filter((item) => item.category === 'City') || []
})
// 酒店通知
const hotelInfoList = computed(() => {
  return roomDetail.value?.notices?.filter((item) => item.category === 'Hotel') || []
})

const noLogin = ref(true)
const fetchHotelDetail = () => {
  const hotelId = query?.hotelId

  if (hotelId) {
    GetHotelDetail({
      hotelIds: hotelId,
      arrivalDate: useSearchStore().hotelDateRange.arrivalDate,
      departureDate: useSearchStore().hotelDateRange.departureDate,
    })
      .then((res) => {
        if (res?.code == 666) {
          setTimeout(() => {
            uni.redirectTo({
              url: '/pages/hotel-empty/index',
            })
          }, 500)

          return
        }

        const facilityV2 = res?.data?.facilityV2?.map((item) => {
          // 停车
          if (item.facilityTypeId === 2) {
            item.facilityInfoList = item.facilityInfoList.filter(
              (infoItem) => infoItem.facilityId !== 2637 && infoItem.facilityId !== 2638,
            )
          }
          // 餐厅
          if (item.facilityTypeId === 12) {
            const restaurant =
              item.facilityInfoList.filter((infoItem) => infoItem.facilityId === 1311) || []
            const newRestaurant =
              restaurant.map((infoItem, index) => {
                return {
                  ...infoItem,
                  facilityName:
                    restaurant.length > 1
                      ? `${infoItem.facilityName}${index + 1}`
                      : infoItem.facilityName,
                }
              }) || []

            const noRestaurant =
              item.facilityInfoList.filter((infoItem) => infoItem.facilityId !== 1311) || []

            item.facilityInfoList = [...newRestaurant, ...noRestaurant]
          }
          return item
        })

        const totalCounts = {}
        res?.data?.parkInfos?.forEach((item) => {
          totalCounts[item.title] = (totalCounts[item.title] || 0) + 1
        })
        // 第二步：遍历原始数据并添加序号
        const currentCounts = {}
        const parkInfos = res?.data?.parkInfos?.map((item) => {
          const total = totalCounts[item.title]
          const current = (currentCounts[item.title] || 0) + 1
          currentCounts[item.title] = current

          return {
            ...item,
            title: total > 1 ? `${item.title}${current}` : item.title,
          }
        })

        if (res?.data) {
          res.data.parkInfos = parkInfos
          res.data.facilityV2 = facilityV2
          roomDetail.value = res.data
        } else {
          roomDetail.value = {}
        }

        // roomDetail.value.review = JSON.parse(query?.review)
        roomDetail.value.hourlyRoomList = res?.data?.rooms
        setHotelDetail(roomDetail.value)
        customSwiperList.value = filterImagesData()?.map((imagesItem) => {
          return imagesItem.locations[0].url
        })
        if (customSwiperList.value.length == 0) {
          customSwiperList.value.push(roomDetail.value?.thumbNailUrl)
        }

        bannerListTotal.value = res?.data.images?.length || 0

        useSysStore().photoWallList = categorizeImages(res?.data.images)
        useSysStore().roomImageList = groupImagesByRoomId(res?.data.images) //切换从房型直接拿

        if (isLogined.value) {
          loading.value = true
          noLogin.value = false
          getCollectInfo(true)
        } else {
          roomsList.value = roomDetail.value?.rooms
          hourlyRoomList.value = roomDetail.value.hourlyRoomList
          loading.value = false
          noLogin.value = true
        }

        getHotelListData()

        // 计算区域位置
        setTimeout(() => {
          calculateSectionPositions()
        }, 500)

        // 生成分享图
        initShareImage()
      })
      .finally(() => {
        overlayShow.value = false
        // setTimeout(() => {
        //   loading.value = false
        // }, 1000)
      })
  }
}
// 获取儿童限制
const getChildLimit = (
  allowChildrenToStayV2: string,
  allowChildrenToStaLimitOfChildAge: string,
) => {
  if (allowChildrenToStayV2 === 'false') {
    return '酒店不允许携带儿童入住'
  } else if (allowChildrenToStayV2 === 'true' && Number(allowChildrenToStaLimitOfChildAge) <= 0) {
    return '酒店欢迎携带儿童入住'
  } else if (allowChildrenToStayV2 === 'true' && Number(allowChildrenToStaLimitOfChildAge) > 0) {
    return `酒店欢迎携带${allowChildrenToStaLimitOfChildAge}岁以上儿童入住`
  }
  return '请联系酒店确认是否允许携带儿童入住'
}
function categorizeImages(images: ELongHotelImage[]) {
  const categories = {
    '1': '餐厅',
    '2': '休闲',
    '3': '会议室',
    '5': '外观',
    '6': '大堂/接待台',
    '8': '客房',
    '10': '其他',
    '11': '公共区域',
    '12': '周边景点',
  }

  const categorizedData = {}

  images?.forEach((item) => {
    const type = item.type
    const url = item.locations.length > 0 ? item.locations[0].url : null
    const category = categories[type]
    if (!category) {
      console.warn(`Unknown category type: ${type}`)
      return
    }
    if (!categorizedData[category]) {
      categorizedData[category] = { name: category, type, urls: [], count: 0 }
    }
    if (url) {
      categorizedData[category].urls.push(url)
    }
    categorizedData[category].count += 1
  })

  // 将对象转换为数组格式
  const resultArray = Object.values(categorizedData).map((data: any) => {
    return {
      name: data.name,
      count: data.count,
      urls: data.urls,
      type: data.type,
    }
  })

  return resultArray
}
const goPhotoWall = () => {
  if (bannerListTotal.value) {
    useSysStore().isRefreshRp = false
    navigateTo('/pages-sub/hotel/hotel-image/index')
  }
}

const goHotelList = () => {
  if (query?.parentPageName != 'hotelList') {
    // 跳转到酒店列表，携带商圈筛选参数
    useHotelPoiStore().updatePoiInfo({
      filterId: roomDetail.value?.businessZone,
      filterType: '5',
      filterName: roomDetail.value?.businessZoneName,
      keyword: '',
      type: '5',
    })

    navigateTo('/pages-sub/hotel/hotel-list/index')
  } else {
    uni.navigateBack()
  }
}

const getFeeInfoName = (val: string) => {
  switch (val) {
    case 'Paid':
      return '收费'
    case 'Free':
      return '免费'
    default:
      return '向前台确认'
  }
}
const checkShow = ref(false)
const getCheckStatus = (status: boolean) => {
  checkShow.value = status
}

const swiperChange = (val: { current: number; source: 'autoplay' | 'touch' | 'nav' }) => {
  if (
    val.source === 'touch' &&
    currentIndex.value === customSwiperList.value.length - 1 &&
    val.current === 0
  ) {
    goPhotoWall()
  }
}
const tapBannerItem = (index: number) => {
  currentIndex.value = index
}

function groupImagesByRoomId(images) {
  // 初始化一个空对象来存储按 roomId 分类的图片数组
  const groupedImages = {}

  // 如果 images 为空，直接返回空对象
  if (!images) {
    return groupedImages
  }

  // 遍历传入的图片数组
  images.forEach((image) => {
    // 获取当前图片的 roomId
    const { roomId } = image
    const url = image.locations.length > 0 ? image.locations[0].url : null

    // 检查 groupedImages 对象是否已经有这个 roomId
    if (!groupedImages[roomId]) {
      // 如果没有，初始化一个空数组
      groupedImages[roomId] = []
    }

    // 将当前图片的 url 添加到对应 roomId 的数组中
    groupedImages[roomId].push(url)
  })

  // 返回按 roomId 分类的图片数组对象
  return groupedImages
}

const goTop = (top?: number) => {
  scrollTop.value = oldScrollTop.value
  nextTick(() => {
    ;(scrollTop.value = top || 0), // 修改为 0，表示滚动到顶部
      setIsClickRoomTypeBut(false)
  })
}

onShow(() => {
  if (useHotelFillOrder().isClickRoomTypeBut) {
    goTop(dateScrollTopVal.value)
  }
  console.log('useSysStore().isRefreshRp', useSysStore().isRefreshRp)
  //重置操作
  if (useSysStore().isRefreshRp) {
    loading.value = true
    handleDateConfirm()
  } else {
    useSysStore().isRefreshRp = true
    if (isLogined.value) {
      getCollectInfo()
    }
  }

  // 重新启动页面高度监听（页面显示时）
  if (!heightCheckTimer) {
    heightCheckTimer = observePageHeight()
  }
})

// 页面隐藏时清理定时器，避免 __subPageFrameEndTime__ 错误
onHide(() => {
  if (heightCheckTimer) {
    clearInterval(heightCheckTimer)
    heightCheckTimer = null
  }
})

// 页面高度监听相关
const pageHeight = ref(0) // 存储页面高度
let resizeObserver: ResizeObserver | null = null // ResizeObserver实例

// 监听页面高度变化的方法
const observePageHeight = () => {
  // 在小程序环境中使用 uni.createSelectorQuery 来监听高度变化
  const query = uni.createSelectorQuery()

  // 定时检查页面高度
  const checkHeight = () => {
    query
      .select('.hotel-detail-con')
      .boundingClientRect((rect: any) => {
        if (rect && rect.height !== pageHeight.value) {
          pageHeight.value = rect.height
          calculateSectionPositions()
          // console.log('页面高度变化:', pageHeight.value, 'px')
        }
      })
      .exec()
  }

  // 使用定时器定期检查高度（每500ms检查一次）
  const heightCheckTimer = setInterval(checkHeight, 500)

  return heightCheckTimer
}

let heightCheckTimer: number | null = null // 高度检查定时器

onUnmounted(() => {
  // 🔥 取消未完成的请求
  // cancelRequest(
  //   {
  //     method: 'post',
  //     url: '/query/bikecat/quote/room-detail/v2',
  //   },
  //   'noParams',
  // )

  // 🔥 如果请求还在进行中，标记为失败
  const currentRefreshObj = useSysStore().refreshObj
  if (currentRefreshObj.requestStatus === 'pending') {
    useSysStore().refreshObj.requestStatus = 'failed'
  }

  useSysStore().isRefreshRp = true

  // 清理高度监听定时器
  if (heightCheckTimer) {
    clearInterval(heightCheckTimer)
    heightCheckTimer = null
  }
})

onMounted(() => {
  calendarScrollTop()
  if (!isLogined.value) {
    //跳登录页
    setTimeout(() => {
      uni.navigateTo({ url: '/pages/login/index' })
    }, 1000)
  }
  if (isLogined.value) {
    // TryActivateDefault()
    useOrderStore().upPlatformList()
  }

  // 页面高度监听改为在 onShow 中启动，onHide 中清理
})

const roomsList = ref<Room[]>([])
const showSoldOutRooms = ref(false) // 是否显示已售罄房间
const showAllHourlyRooms = ref(false) // 是否显示全部钟点房
const showAllBookingRules = ref(false) // 是否显示全部订房必读

// 分批渲染相关
const renderBatchSize = 5 // 每批渲染的数量
const renderedCount = ref(0) // 已渲染的数量
const isRendering = ref(false) // 是否正在渲染中

// 钟点房分批渲染相关
const hourlyRenderedCount = ref(1) // 钟点房已渲染数量，默认显示1条
const isHourlyRendering = ref(false) // 钟点房是否正在渲染中

// 计算可用房间列表（status 为 true）
const availableRooms = computed(() => {
  return roomsList.value?.filter((room) => room.status === true)
})

// 计算已售罄房间列表（status 为 false）
const soldOutRooms = computed(() => {
  return roomsList.value?.filter((room) => room.status === false)
})

// 计算显示的房间列表（支持分批渲染）
const displayRooms = computed(() => {
  const baseList = showSoldOutRooms.value ? roomsList.value : availableRooms.value
  // 分批渲染：只返回已渲染数量内的数据
  return baseList.slice(0, renderedCount.value)
})

// 计算显示的钟点房列表（支持分批渲染）
const displayHourlyRooms = computed(() => {
  if (!showAllHourlyRooms.value) {
    return hourlyRoomList.value.slice(0, 1) // 只显示第一条
  }
  // 分批渲染：只返回已渲染数量内的数据
  return hourlyRoomList.value?.slice(0, hourlyRenderedCount.value)
})

// 计算订房必读的总数量
const bookingRulesCount = computed(() => {
  let count = 0
  if (roomDetail.value.bookingNoticeFacilities?.[0]?.facilityName) count++ // 接待政策
  if (roomDetail.value?.checkInTime) count++ // 入离时间
  if (roomDetail.value?.description) count++ // 重要通知
  if (cityInfoList.value.length > 0) count++ // 城市通知
  if (hotelInfoList.value.length > 0) count++ // 酒店通知
  return count
})

// 计算显示哪些订房必读项（默认显示前2个）
// 顺序：接待政策[0]、入离时间[1]、重要通知[2]、城市通知[3]、酒店通知[4]
const displayBookingRules = computed(() => {
  if (showAllBookingRules.value) {
    return [true, true, true, true, true] // 全部显示
  }

  // 只显示前2个有数据的项
  const rules = [
    !!roomDetail.value.bookingNoticeFacilities?.[0]?.facilityName, // 接待政策
    !!roomDetail.value?.checkInTime, // 入离时间
    !!roomDetail.value?.description, // 重要通知
    cityInfoList.value.length > 0, // 城市通知
    hotelInfoList.value.length > 0, // 酒店通知
  ]

  let displayCount = 0
  return rules.map((hasData) => {
    if (!hasData) return false
    if (displayCount < 2) {
      displayCount++
      return true
    }
    return false
  })
})

// 切换显示全部订房必读
const toggleBookingRules = () => {
  showAllBookingRules.value = !showAllBookingRules.value
}

// 分批渲染函数
const renderNextBatch = () => {
  const targetList = showSoldOutRooms.value ? roomsList.value : availableRooms.value
  const totalCount = targetList.length

  if (renderedCount.value >= totalCount) {
    isRendering.value = false
    return
  }

  isRendering.value = true
  // 使用 setTimeout 分批渲染，避免阻塞主线程
  setTimeout(() => {
    renderedCount.value = Math.min(renderedCount.value + renderBatchSize, totalCount)
    if (renderedCount.value < totalCount) {
      renderNextBatch()
    } else {
      isRendering.value = false
    }
  }, 50) // 每50ms渲染一批
}

// 初始化渲染
const initRender = () => {
  renderedCount.value = Math.min(renderBatchSize, roomsList.value.length)
  renderNextBatch()
}

// 切换显示已售罄房间
const toggleSoldOutRooms = () => {
  showSoldOutRooms.value = !showSoldOutRooms.value
  // 重置渲染计数并重新分批渲染
  renderedCount.value = renderBatchSize
  renderNextBatch()
}

// 切换显示全部钟点房
const toggleAllHourlyRooms = () => {
  if (!showAllHourlyRooms.value) {
    // 展开：开始分批渲染
    showAllHourlyRooms.value = true
    hourlyRenderedCount.value = 1 // 重置为1
    renderNextHourlyBatch()
  } else {
    // 收起
    showAllHourlyRooms.value = false
    hourlyRenderedCount.value = 1
    isHourlyRendering.value = false
  }
}
const goLogin = () => {
  uni.navigateTo({ url: '/pages/login/index?isShowNav=true' })
}
// 钟点房分批渲染函数
const renderNextHourlyBatch = () => {
  const totalCount = hourlyRoomList.value.length

  if (hourlyRenderedCount.value >= totalCount) {
    isHourlyRendering.value = false
    return
  }

  isHourlyRendering.value = true
  setTimeout(() => {
    hourlyRenderedCount.value = Math.min(hourlyRenderedCount.value + renderBatchSize, totalCount)
    if (hourlyRenderedCount.value < totalCount) {
      renderNextHourlyBatch()
    } else {
      isHourlyRendering.value = false
    }
  }, 50)
}

const traceData = ref()
const getRpDetail = () => {
  roomsList.value = []
  hourlyRoomList.value = []
  loading.value = true
  const arrivalDate = useSearchStore().hotelDateRange.arrivalDate
  const departureDate = useSearchStore().hotelDateRange.departureDate
  const hotelId = query?.hotelId

  // 🔥 标记请求开始
  const currentRefreshObj = useSysStore().refreshObj
  if (currentRefreshObj.hotelId === hotelId) {
    useSysStore().refreshObj.requestStatus = 'pending'
  }
  traceData.value = dayjs().valueOf() + ''
  // 该接口请求慢，通过时间戳来匹配数据，不要在finally执行操作，需要在then和catch中分别执行
  GetRpDetail({
    hotelIds: hotelId,
    arrivalDate: arrivalDate,
    departureDate: departureDate,
    traceData: traceData.value,
  })
    .then((res) => {
      // console.log('resres', res)

      if (res?.code == 666) {
        loading.value = false
        showReBtn.value = false
      }

      if (traceData.value === res?.data?.traceData) {
        roomsList.value = res?.data?.rooms || []
        hourlyRoomList.value = res?.data?.hourlyRoomList || []

        // 更新 refreshObj，确保 hotelId 匹配
        const currentRefreshObj = useSysStore().refreshObj
        if (currentRefreshObj.hotelId === hotelId) {
          if (res?.data?.minPrice !== undefined) {
            useSysStore().refreshObj.lowRate = res?.data?.minPrice
            roomDetail.value.lowRate = res?.data?.minPrice
          }
          // 设置状态：有房间数据为 true，无房间为 false
          useSysStore().refreshObj.status = roomsList.value.length > 0
          // 🔥 标记请求完成
          useSysStore().refreshObj.requestStatus = 'completed'
        } else {
          console.log('⚠️ hotelId 不匹配，不更新 refreshObj', {
            expected: currentRefreshObj.hotelId,
            actual: hotelId,
          })
        }

        // 初始化分批渲染
        initRender()

        loading.value = false
        showReBtn.value = false
      }
    })
    .catch((err) => {
      console.error('GetRpDetail 请求失败:', err)
      // 请求失败时，如果 hotelId 匹配，标记为失败状态
      if (useSysStore().refreshObj.hotelId === hotelId) {
        useSysStore().refreshObj.status = undefined
        useSysStore().refreshObj.requestStatus = 'failed'
      }
      loading.value = false
      showReBtn.value = false
    })
}

watch(
  () => loading.value,
  (newval, oldval) => {
    if (!newval) {
      // loading 完成后，根据实际数据更新 status
      const hotelId = query?.hotelId
      const currentRefreshObj = useSysStore().refreshObj

      if (currentRefreshObj.hotelId === hotelId) {
        if (roomsList.value.length === 0) {
          console.log('获取数据成功，但无房间数据')
          useSysStore().refreshObj.status = false
        } else {
          console.log('获取数据成功，有房间数据')
          useSysStore().refreshObj.status = true
        }
      }

      // 数据加载完成后重新计算 section 位置
      setTimeout(() => {
        calculateSectionPositions()
      }, 300)
    }
  },
)

const openMap = () => {
  openLocation(
    parseFloat(roomDetail.value.longitude),
    parseFloat(roomDetail.value.latitude),
    roomDetail.value.address,
  )
}
// 打开日历
const openCalendar = () => {
  HotelCalendarCellRef.value.goToSelectDate()
}

// 获取屏幕宽度用于
const systemInfo = uni.getSystemInfoSync()

// 各 section 的位置信息
const sectionPositions = ref<{ id: string; top: number }[]>([])

// 计算各个区域的位置
const calculateSectionPositions = () => {
  const query = uni.createSelectorQuery()

  stickyTabs.value.forEach((tab) => {
    query.select(`#${tab.id}`).boundingClientRect()
  })

  query.exec((res) => {
    if (res && res.length > 0) {
      sectionPositions.value = res
        .map((rect: any, index) => {
          if (!rect) return null
          return {
            id: stickyTabs.value[index].id,
            top: rect.top + oldScrollTop.value,
          }
        })
        .filter(Boolean)
    }
  })
}

// 根据滚动位置更新 activeTab
const updateActiveTab = (scrollTop: number) => {
  if (isClickingTab.value) return
  if (sectionPositions.value.length === 0) return
  // 数据还在加载中时不更新 activeTab
  if (loading.value) return

  // 计算吸顶区域高度
  const rpxToPx = (rpx: number) => (systemInfo.windowWidth * rpx) / 750
  const navBarHeight = (safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 44
  const tabsHeight = rpxToPx(88)
  const calendarHeight = rpxToPx(130)
  const stickyHeaderHeight = navBarHeight + tabsHeight + calendarHeight

  // 当前滚动位置 + 吸顶区域高度 = 实际判断位置
  const checkPosition = scrollTop + stickyHeaderHeight

  // 从后往前找，找到第一个 top 小于等于 checkPosition 的 section
  for (let i = sectionPositions.value.length - 1; i >= 0; i--) {
    if (checkPosition >= sectionPositions.value[i].top) {
      if (activeTab.value !== sectionPositions.value[i].id) {
        activeTab.value = sectionPositions.value[i].id
      }
      return
    }
  }

  // 如果都没匹配到，默认第一个
  if (activeTab.value !== stickyTabs.value[0].id) {
    activeTab.value = stickyTabs.value[0].id
  }
}

const calendarStickyThreshold = ref(0) // 日历吸顶的阈值
const calendarScrollTop = () => {
  const query = uni.createSelectorQuery()
  query
    .select(`#calendar-container`)
    .boundingClientRect()
    .exec((res) => {
      const rect = res[0]
      if (rect) {
        const navBarHeight = (safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 44
        calendarStickyThreshold.value = rect.top - navBarHeight
      }
    })
}
// 防抖定时器
let scrollEndTimer = null
// const onScroll = useDebounce((e) => {
//   // 如果正在点击跳转，不处理滚动事件
//   if (isClickingTab.value) return

//   const currentScrollTop = e.detail.scrollTop
//   oldScrollTop.value = currentScrollTop

//   isShowTit.value = currentScrollTop > 100

//   // 判断日历是否吸顶（日历区域的高度大约在 370-400 之间）
//   // 当滚动超过日历区域时，认为日历已吸顶
//   const newStickyState = currentScrollTop > calendarStickyThreshold.value

//   // 只在状态真正改变时才更新，减少不必要的重渲染
//   if (isCalendarSticky.value !== newStickyState) {
//     isCalendarSticky.value = newStickyState
//   }

//   // 更新 activeTab
//   if (sectionPositions.value.length > 0) {
//     // 只对 updateActiveTab 做节流（比如 16ms ≈ 60fps）
//     updateActiveTab(currentScrollTop)
//   }
// }, 16)
const onScroll = useDebounce((e) => {
  // 如果正在点击跳转，不处理滚动事件
  if (isClickingTab.value) return

  const currentScrollTop = e.detail.scrollTop
  oldScrollTop.value = currentScrollTop

  isShowTit.value = currentScrollTop > 100

  // 判断日历是否吸顶
  const newStickyState = currentScrollTop > calendarStickyThreshold.value
  if (isCalendarSticky.value !== newStickyState) {
    isCalendarSticky.value = newStickyState
  }

  // 更新 activeTab
  updateActiveTab(currentScrollTop)
}, 16)
const onScrollToUpper = () => {
  if (scrollEndTimer) clearTimeout(scrollEndTimer)
  scrollEndTimer = setTimeout(() => {
    //   // 滚动到顶部（可能是用户拉回去了）
    oldScrollTop.value = 0
    isShowTit.value = false
  }, 30)
}
const onScrollToLower = () => {
  if (scrollEndTimer) clearTimeout(scrollEndTimer)
  scrollEndTimer = setTimeout(() => {
    //   // 滚动到底部
    isShowTit.value = true
  }, 30)
}

// 点击 tab 滚动到对应区域
const scrollToSection = (id: string, isNoTab?: boolean) => {
  // 如果正在滚动中，忽略本次点击
  if (isClickingTab.value) {
    return
  }

  isClickingTab.value = true
  if (!isNoTab) {
    activeTab.value = id
  }

  // 获取屏幕宽度用于 rpx 转 px
  const rpxToPx = (rpx: number) => (systemInfo.windowWidth * rpx) / 750

  // 计算吸顶区域总高度：导航栏 + 日历区域 + tabs栏
  const navBarHeight = (safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 44
  const calendarHeight = rpxToPx(105)
  const tabsHeight = rpxToPx(64)
  const extraPadding = 10
  const stickyHeaderHeight = navBarHeight + calendarHeight + tabsHeight + extraPadding

  const query = uni.createSelectorQuery()
  query
    .select(`#${id}`)
    .boundingClientRect()
    .exec((res) => {
      const rect = res[0]
      if (rect) {
        // 使用当前实际的滚动位置
        const currentScrollTop = oldScrollTop.value
        const targetScrollTop = Math.max(0, rect.top + currentScrollTop - stickyHeaderHeight)

        // 直接设置目标位置
        scrollTop.value = currentScrollTop // 先重置确保触发变化
        nextTick(() => {
          scrollTop.value = targetScrollTop

          if (scrollTop.value > 100) {
            isShowTit.value = true
          } else {
            isShowTit.value = false
          }
          // 判断日历是否吸顶（日历区域的高度大约在 370-400 之间）
          // 当滚动超过日历区域时，认为日历已吸顶
          const newStickyState = scrollTop.value > calendarStickyThreshold.value

          // 只在状态真正改变时才更新，减少不必要的重渲染
          if (isCalendarSticky.value !== newStickyState) {
            isCalendarSticky.value = newStickyState
          }
          // 滚动完成后恢复标志
          setTimeout(() => {
            isClickingTab.value = false
            // 滚动完成后更新 oldScrollTop
            oldScrollTop.value = targetScrollTop
          }, 300)
        })
      } else {
        isClickingTab.value = false
      }
    })
}
const onScrollChange = () => {
  goTop(dateScrollTopVal.value)
}

// 分享图相关
const shareImagePath = ref('')
const posterRef = ref<InstanceType<typeof WxmlToCanvas>>()

// 海报生成成功回调
const onPosterOK = (path: string) => {
  shareImagePath.value = path
  console.log('分享图生成成功:', path)
}

// 海报生成失败回调
const onPosterErr = (err: any) => {
  console.error('分享图生成失败:', err)
}

// 生成分享图
const generateShareImage = async () => {
  if (!posterRef.value) return

  const hotelImageUrl = customSwiperList.value?.[0] || roomDetail.value?.thumbNailUrl || ''
  const hotelName = roomDetail.value?.hotelName || '酒店详情'
  const starRate = roomDetail.value?.starRate
  const businessZoneName = roomDetail.value?.businessZoneName || ''

  if (!hotelImageUrl) return

  try {
    const elements: any[] = [
      // 酒店图片
      {
        type: 'image',
        src: hotelImageUrl,
        x: 0,
        y: 0,
        width: 375,
        height: 180,
      },
      // 白色卡片背景
      {
        type: 'rect',
        x: 0,
        y: 160,
        width: 375,
        height: 240,
        color: '#ffffff',
        radius: 16,
      },
      // 酒店名称
      {
        type: 'text',
        text: hotelName,
        x: 16,
        y: 185,
        maxWidth: 340,
        color: '#2F2F2F',
        fontSize: 18,
        fontWeight: 'bold',
        ellipsis: true,
      },
    ]

    let currentY = 210

    // 星级标签
    if (starRate && ['3', '4', '5'].includes(starRate)) {
      elements.push({
        type: 'rect',
        x: 16,
        y: currentY,
        width: 70,
        height: 20,
        color: 'rgba(255, 149, 0, 0.15)',
        radius: 4,
      })
      elements.push({
        type: 'text',
        text: starRate + '星级酒店',
        x: 22,
        y: currentY + 15,
        color: '#FF9500',
        fontSize: 11,
      })
      currentY += 30
    }

    // 商圈
    if (businessZoneName) {
      elements.push({
        type: 'text',
        text: businessZoneName,
        x: 16,
        y: currentY,
        maxWidth: 340,
        color: '#2F2F2F',
        fontSize: 13,
        ellipsis: true,
      })
      currentY += 30
    }

    // 获取设施信息（与 FacilityList 组件逻辑一致）
    const facilityShowAllList = [
      {
        facilityId: 768,
        facilityName: '接机服务',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-768.png',
      },
      {
        facilityId: 1447,
        facilityName: '送机服务',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1447.png',
      },
      {
        facilityId: 2637,
        facilityName: '公共停车场',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-2637.png',
      },
      {
        facilityId: 1449,
        facilityName: '机器人服务',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1449.png',
      },
      {
        facilityId: 201,
        facilityName: '电梯',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-201.png',
      },
      {
        facilityId: 1311,
        facilityName: '餐厅',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1311.png',
      },
      {
        facilityId: 1448,
        facilityName: '洗衣房',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1448.png',
      },
      {
        facilityId: 1048,
        facilityName: '吸烟区',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1048.png',
      },
      {
        facilityId: 2624,
        facilityName: '游泳池',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-2624.png',
      },
      {
        facilityId: 24,
        facilityName: '24小时前台',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-24.png',
      },
      {
        facilityId: 240,
        facilityName: '叫车服务',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-240.png',
      },
      {
        facilityId: 17,
        facilityName: '行李寄存',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-17.png',
      },
      {
        facilityId: 2521,
        facilityName: '自助入住',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-2521.png',
      },
      {
        facilityId: 1436,
        facilityName: '门禁系统',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-1436.png',
      },
      {
        facilityId: 522,
        facilityName: '免费WIFI',
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/facility-id-522.png',
      },
    ]

    const facilityAllList =
      roomDetail.value.facilityV2?.flatMap((item) => {
        return item?.facilityInfoList?.map((subItem) => subItem)
      }) || []

    const showIds = new Set(facilityShowAllList.map((item) => item.facilityId))
    let has_pickAirport = false
    let has_seeOffAirport = false

    let matchedFacilities = facilityAllList.filter((item) => {
      if (item.facilityId === 768) has_pickAirport = true
      if (item.facilityId === 1447) has_seeOffAirport = true
      return showIds.has(item.facilityId)
    })

    if (has_pickAirport && has_seeOffAirport) {
      matchedFacilities = matchedFacilities.filter((item) => item.facilityId !== 768)
    }

    // 去重
    const seen = new Set<number>()
    matchedFacilities = matchedFacilities.filter((item) => {
      if (seen.has(item.facilityId)) return false
      seen.add(item.facilityId)
      return true
    })

    // 设施区域标题
    // if (
    //   matchedFacilities.length > 0 ||
    //   roomDetail.value?.serviceRank?.summaryScore ||
    //   roomDetail.value?.establishmentDate
    // ) {
    //   elements.push({
    //     type: 'text',
    //     text: '设施服务',
    //     x: 16,
    //     y: currentY,
    //     color: '#999999',
    //     fontSize: 12,
    //   })
    //   currentY += 25
    // }

    // 绘制设施图标和文字（横向排列，最多显示4个）
    const facilitiesToShow = []

    // 添加评分
    if (roomDetail.value?.serviceRank?.summaryScore) {
      facilitiesToShow.push({
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/hotel-rating.png',
        name: `评分${roomDetail.value.serviceRank.summaryScore}分`,
      })
    }

    // 添加开业时间
    if (roomDetail.value?.establishmentDate) {
      const year = roomDetail.value.establishmentDate.slice(0, 4)
      facilitiesToShow.push({
        icon: 'https://hx-mp-res.hitrips.cn/bikecat/hotel-opening.png',
        name: `${year}开业`,
      })
    }

    // 添加匹配的设施（最多补充到5个）
    matchedFacilities.slice(0, 5 - facilitiesToShow.length).forEach((facility) => {
      const facilityConfig = facilityShowAllList.find((f) => f.facilityId === facility.facilityId)
      facilitiesToShow.push({
        icon:
          facilityConfig?.icon ||
          `https://hx-mp-res.hitrips.cn/bikecat/facility-id-${facility.facilityId}.png`,
        name: facility.facilityName,
      })
    })

    // 绘制设施（横向排列）
    let facilityX = 16
    const iconSize = 36
    const itemSpacing = 70

    for (let i = 0; i < Math.min(facilitiesToShow.length, 5); i++) {
      const facility = facilitiesToShow[i]

      // 设施图标
      elements.push({
        type: 'image',
        src: facility.icon,
        x: facilityX,
        y: currentY,
        width: iconSize,
        height: iconSize,
      })

      // 设施名称（居中对齐图标）
      const textWidth = facility.name.length * 10 // 估算文字宽度
      const textX = facilityX + (iconSize - textWidth) / 2 // 居中

      elements.push({
        type: 'text',
        text: facility.name,
        x: Math.max(facilityX - 10, textX), // 确保不超出左边界
        y: currentY + iconSize + 15,
        color: '#666666',
        fontSize: 10,
      })

      facilityX += itemSpacing
    }

    await posterRef.value.renderPoster({
      background: '#F3F4F8',
      elements,
    })
  } catch (err) {
    console.error('生成分享图失败:', err)
  }
}

// 页面加载完成后预生成分享图
const initShareImage = () => {
  setTimeout(() => {
    generateShareImage()
  }, 1500)
}

onShareAppMessage(() => {
  // 分享酒店详情
  // console.log('触发分享')
  useSysStore().isRefreshRp = false
  const hotelImage =
    shareImagePath.value ||
    roomDetail.value?.thumbNailUrl ||
    'https://hx-mp-res.hitrips.cn/crowdsource-wechat/logo.png'

  return {
    title: `这家酒店不错，点击查看神秘优惠价格！`,
    imageUrl: hotelImage,
    path: `/pages-sub/hotel/hotel-detail/index?hotelId=${query.hotelId}`,
  }
})

const getHotelListData = () => {
  GetHotelRecommend({
    pageNum: 1,
    pageSize: 6,
    cityId: useSearchStore().hotelCityInfo?.cityCode || '1401',
    arrivalDate: dayjs().format('YYYY-MM-DD'),
    departureDate: dayjs().add(1, 'day').format('YYYY-MM-DD'),
    sort: 'StarRankDesc',
    filterList: [
      {
        filterId: roomDetail.value?.businessZone,
        filterName: roomDetail.value?.businessZoneName,
        filterType: '5',
      },
    ],
  }).then((res) => {
    peripheryDataList.value = res.rows || []
  })
}

const getPayType = (way?: number[]) => {
  const nameObj = {
    1: '现金',
    2: '信用卡',
    3: '借记卡',
    4: '第三方平台',
  }
  if (way?.length === 0) {
    return '现金'
  }
  return (
    way
      ?.map((item) => {
        return nameObj[item]
      })
      .join('、') || '现金'
  )
}

// 入住方式
const checkinPolicies = computed(() => {
  return (
    roomDetail.value?.checkinPolicies?.filter((item) => {
      if (
        item.checkInWay === 'frontdesk' ||
        item.checkInWay === 'reception' ||
        item.checkInWay === 'password' ||
        item.checkInWay === 'keybox' ||
        item.checkInWay === 'keyhide' ||
        item.checkInWay === 'instruction' ||
        item.checkInWay === 'contactus'
      ) {
        return true
      } else {
        return false
      }
    }) || []
  )
})

const getCheckInWay = (way: string) => {
  switch (way) {
    case 'frontdesk':
      return '请到前台领取钥匙/门卡'
    case 'reception':
      return '住宿方会有专人等侯迎接'
    case 'password':
      return '住宿方会提供住宿的进门密码'
    case 'keybox':
      return '住宿方会将钥匙存放于隐蔽处，并会在你入住前提供详细说明'
    case 'keyhide':
      return '住宿方会将钥匙存在保管箱内，并会在你入住前提供详细说明'
    case 'instruction':
      return '住宿方会在你入住前提供详细说明'
    case 'contactus':
      return '【注】本酒店/民宿务必提前联系，确认入住事宜，否则可能影响入住'
  }
}

const formatHeight = (val: number | string) => {
  const height = (Number(val) / 100).toFixed(2)
  const str = String(height)
  return str.replace(/(\.\d*?)0+\b/, '$1').replace(/\.$/, '')
}
// 儿童早餐
const childBreakfast = computed(() => {
  return roomDetail.value?.childPolicy?.childBreakfast?.childBreakfastDetails?.map((item) => {
    let feeDesc
    if (item.amount === -1) {
      feeDesc = '请联系酒店核实'
    } else if (item.amount === 0) {
      feeDesc = '免费'
    } else {
      feeDesc = `每人￥${item.amount}`
    }

    let nameDesc
    if (roomDetail.value?.childPolicy?.childBreakfast?.rangeType === 'Height') {
      // 身高
      if (item.rangeTo === '-1') {
        nameDesc = `${formatHeight(item.rangeFrom)}米以上`
      } else if (item.rangeFrom === '-1' || item.rangeFrom === '0') {
        nameDesc = `${formatHeight(item.rangeTo)}米及以下`
      } else {
        nameDesc = `${item.rangeFrom === '0' ? '0' : formatHeight(item.rangeFrom)}至${formatHeight(item.rangeTo)}米`
      }
    }

    if (roomDetail.value?.childPolicy?.childBreakfast?.rangeType === 'Age') {
      // 年龄
      if (item.rangeTo === '-1') {
        nameDesc = `${item.rangeFrom}岁以上`
      } else if (item.rangeFrom === '0') {
        nameDesc = `${item.rangeTo}岁及以下`
      } else {
        nameDesc = `${item.rangeFrom}-${item.rangeTo}岁`
      }
    }

    return {
      fee: feeDesc,
      name: nameDesc,
    }
  })
})

// 格式化儿童加床策略
const extraBed = computed(() => {
  const bedObj = {}
  if (
    roomDetail.value?.childPolicy?.allowUseExistingBedV2 === 'true' &&
    roomDetail.value?.childPolicy?.existingBed?.fees
  ) {
    roomDetail.value?.childPolicy?.existingBed?.fees?.forEach((item) => {
      item.rangeLimit.forEach((ageItem) => {
        let ageKey = ''
        if (ageItem.end === '-1') {
          ageKey = `${ageItem.start}岁以上`
        } else if (ageItem.start === '0') {
          ageKey = `${ageItem.end}岁及以下`
        } else {
          ageKey = `${ageItem.start}-${ageItem.end}岁`
        }

        if (!bedObj[ageKey]) {
          bedObj[ageKey] = []
        }

        let feeDesc
        const newAmount = item.amount?.find(
          (amountItem) => !amountItem.currency || amountItem.currency === 'CNY',
        )
        if (newAmount?.amount === 0) {
          feeDesc = '免费'
        } else if (!item.amount || item.amount.length === 0) {
          feeDesc = '请联系酒店核实'
        } else {
          feeDesc = `每人${item.chargeFrequency === 'Daily' ? '每晚' : '每次入住'}￥${newAmount.amount}`
        }

        bedObj[ageKey].push({
          bedDesc: '使用现有床铺',
          feeDesc,
          type: '3', // 1-加床, 2-加婴儿床, 3-使用现有床铺
        })
      })
    })
  }

  if (
    roomDetail.value?.childPolicy?.extraBedPolicy &&
    (roomDetail.value?.childPolicy?.extraBedLimit === '1' ||
      roomDetail.value?.childPolicy?.extraCribLimit === '1')
  ) {
    roomDetail.value?.childPolicy?.extraBedPolicy
      ?.filter((item) => {
        if (
          roomDetail.value?.childPolicy?.extraBedLimit === '1' &&
          roomDetail.value?.childPolicy?.extraCribLimit === '1'
        ) {
          return true
        } else if (roomDetail.value?.childPolicy?.extraBedLimit === '1') {
          return item.BedType === '1'
        } else {
          return item.BedType === '2'
        }
      })
      ?.forEach((item) => {
        let ageKey = ''
        if (item.rangeTo === '-1') {
          ageKey = `${item.rangeFrom}岁以上`
        } else if (item.rangeFrom === '0') {
          ageKey = `${item.rangeTo}岁及以下`
        } else {
          ageKey = `${item.rangeFrom}-${item.rangeTo}岁`
        }

        if (!bedObj[ageKey]) {
          bedObj[ageKey] = []
        }

        let feeDesc
        if (item.fee === 0) {
          feeDesc = '免费'
        } else {
          feeDesc = `每人${item.chargeFrequency === '1' ? '每晚' : '每次入住'}${item.chargeType === '1' ? `￥${item.fee}` : `${item.fee}${!String(item.fee)?.includes('%') ? '%' : ''}房费`}`
        }

        bedObj[ageKey].push({
          bedDesc: item.bedType === '1' ? '加床' : '加婴儿床',
          feeDesc,
          type: item.bedType, // 1-加床, 2-加婴儿床, 3-使用现有床铺
        })
      })
  }

  // 创建排序函数
  const sortAgeKeys = (a, b) => {
    const getStartAge = (key) => {
      // 提取数字部分
      const match = key.match(/(\d+)/)
      return match ? parseInt(match[1]) : 0
    }

    const aStartAge = getStartAge(a)
    const bStartAge = getStartAge(b)

    return aStartAge - bStartAge
  }

  // 对键进行排序
  const sortedKeys = Object.keys(bedObj).sort(sortAgeKeys)

  // 创建排序后的对象
  const sortedBedObj = {}
  sortedKeys.forEach((key) => {
    sortedBedObj[key] = bedObj[key]
  })

  return sortedBedObj as Record<
    string,
    {
      bedDesc: string
      feeDesc: string
      type: string // 1-加床, 2-加婴儿床, 3-使用现有床铺
    }[]
  >
})
</script>

<style lang="scss" scoped>
.map-bg {
  background: url('https://hx-mp-res.hitrips.cn/bikecat/map-bg2.png') 0 0 no-repeat;
  background-size: contain;
}
.banner-current {
  border: 2px solid #fff;
}
.banner-no-current {
  border: 1px solid #fff;
}
.gradient-bg {
  background: linear-gradient(180deg, #ffffff 0%, #f2f3f7 100%);
}
.wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
}
/* 收藏气泡样式 */
.collect-toast {
  transform: translateX(-50%);
  animation: slideDown 0.3s ease-out;
}

.collect-toast-content {
  /* 必填 开始 */
  position: relative;
  z-index: 500;

  width: 368rpx;
  height: 74rpx;
  /* 必填 结束 */
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.15);
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(-20rpx);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
/* 分享按钮样式 */
.share-button {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40rpx;
  height: 40rpx;
  padding: 0;
  margin: 0;
  line-height: 1;
  background: transparent;
  border: none;
}

.share-button::after {
  border: none;
}

.pop-content {
  /* 必填 开始 */
  position: relative;
  z-index: 500;
  width: 150px;
  padding: 10px;
  font-weight: bolder;
  color: #8268de;
  /* 必填 结束 */
  background: #fff;
  border-radius: 4px;
}
.hotel-detail-con {
  :deep(.immersive-nav-bar) {
    box-shadow: none;
  }
}
</style>
