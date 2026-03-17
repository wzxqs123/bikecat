<template>
  <!-- <page-meta :page-style="'overflow:' + (popupShow ? 'hidden' : 'visible')"></page-meta> -->
  <wd-popup
    v-model="popupShow"
    position="bottom"
    safe-area-inset-bottom
    @close="handleClose"
    custom-class="rounded-t-[20rpx] !z-30"
    custom-style="height: 80vh"
    :z-index="30"
  >
    <view
      class="hm-bold-2 text-[#222222] text-[30rpx] py-[30rpx] flex items-start justify-between absolute top-0 right-0 left-0 !z-22 bg-white px-[24rpx] border-b border-b-solid border-b-[#EAEAEA]"
      v-if="scrollTop >= 245"
    >
      <text>{{ props.roomItem?.name || '-' }}</text>
      <wd-icon name="close" size="20px" color="#222222" @click="handleClose"></wd-icon>
    </view>
    <view
      class="flex justify-end sticky top-[24rpx] right-[0rpx] z-[1] h-[0] pr-[24rpx]"
      @click="handleClose"
      v-else
    >
      <image
        src="https://hx-mp-res.hitrips.cn/bikecat/hotel-rp-close.png"
        mode="scaleToFill"
        class="!w-[44rpx] !h-[44rpx]"
      />
    </view>
    <scroll-view
      scroll-y
      class="box-border h-[calc(80vh-128rpx)] pb-[20rpx]"
      @touchmove.stop
      @scroll="handleScroll"
    >
      <view>
        <wd-swiper
          v-if="props.swiperList.length > 0"
          :list="props.swiperList"
          autoplay
          v-model:current="current"
          indicatorPosition="right"
          height="400rpx"
          customClass="swiper-outer"
          @click="lookImgList"
        >
          <template #indicator="{ current, total }">
            <view class="custom-indicator" style="position: absolute; right: 24rpx; bottom: 20rpx">
              {{ current + 1 }}/{{ total }}
            </view>
          </template>
        </wd-swiper>
      </view>

      <view class="bg-[#F3F4F8]">
        <view class="bg-white mb-[16rpx] px-[24rpx]">
          <view class="hm-bold-2 text-[#222222] text-[36rpx] leading-[42rpx] py-[30rpx]">
            {{ props.roomItem?.name || '-' }}
          </view>

          <view
            class="flex flex-wrap items-center pb-[30rpx] mb-[30rpx] border-b border-b-solid border-b-[#EAEAEA]"
          >
            <!-- 窗户 -->
            <view
              v-if="props.roomItem?.windowTypeId"
              class="flex flex-col items-center gap-[14rpx] w-[20%]"
            >
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/window-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] ellipsis">
                {{ windowTypeIdName(props.roomItem?.windowTypeId) }}
              </text>
            </view>
            <!-- 平米 -->
            <view v-if="props.roomItem?.area" class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-area-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                {{ props.roomItem?.area || '-' }}㎡
              </text>
            </view>
            <!-- 楼层 -->
            <view v-if="props.roomItem?.floor" class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-floor-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                {{ props.roomItem?.floor || '-' }}
              </text>
            </view>
            <!-- 无线 -->
            <view v-if="props.roomItem?.broadnet" class="flex flex-col items-center w-[20%]">
              <image
                :src="
                  props.roomItem?.broadnet != '0'
                    ? 'https://hx-mp-res.hitrips.cn/bikecat/rp-wifi-icon.png'
                    : 'https://hx-mp-res.hitrips.cn/museum-wechat/facilitie-nowifi.png'
                "
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <view
                class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] mt-[14rpx] ellipsis"
              >
                <text>{{ broadnetName(props.roomItem?.broadnet) }}</text>
                <text
                  v-if="props.roomItem?.broadnet === '1' || props.roomItem?.broadnet === '3'"
                  class="text-[#FF5D15]"
                >
                  免费
                </text>
              </view>
            </view>
            <!-- 吸烟 -->
            <view class="flex flex-col items-center w-[20%]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-smoke-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text
                class="w-full text-center text-[24rpx] leading-[34rpx] mt-[14rpx] ellipsis"
                :class="isSmoke ? 'text-[#222222]' : 'text-[#ACACAC] line-through'"
              >
                {{ isSmoke ? '可吸烟' : '不可吸烟' }}
              </text>
            </view>
          </view>

          <view
            class="pb-[30rpx] border-b border-b-solid border-b-[#EAEAEA] flex flex-col gap-[22rpx]"
          >
            <!-- 床型、是否可加床 -->
            <view class="flex items-center gap-[16rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-bed-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <view class="flex items-center">
                <text class="text-[26rpx] leading-[36rpx] text-[#222222] hm-medium-500">
                  {{ props.roomItem?.bedType || '-' }}
                </text>
                <view class="bg-[#AAAAAA] h-[26rpx] w-[1px] mx-[10rpx]"></view>
                <text class="text-[#767675] text-[26rpx] leading-[36rpx]">
                  {{ props.roomItem?.addBed || '该房型不可加床' }}
                </text>
              </view>
            </view>
            <!-- 早餐 -->
            <view class="flex items-center gap-[16rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-break-icon.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text class="text-[26rpx] leading-[36rpx] text-[#222222] hm-medium-500">
                {{
                  props.roomItem?.ratePlans?.[rpIndex]?.breakfastCount === 0
                    ? '无早餐'
                    : `${props.roomItem?.ratePlans?.[rpIndex]?.breakfastCount}份早餐`
                }}
              </text>
            </view>
            <!-- 可几人入住 -->
            <view v-if="!!props.roomItem?.capacity" class="flex items-center gap-[16rpx]">
              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/rp-guests.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx]"
              />
              <text class="text-[26rpx] leading-[36rpx] text-[#222222] hm-medium-500">
                最多可入住{{ props.roomItem?.capacity || '-' }}人
              </text>
            </view>
          </view>
          <!-- 展开收起的设施 -->
          <view v-if="moreFacilities" class="mt-[30rpx] flex flex-col gap-[30rpx] text-[#222222]">
            <view v-for="facileItem in props.roomItem?.facilityV2" :key="facileItem.facilityTypeId">
              <view class="flex items-center gap-[16rpx] pb-[24rpx]">
                <image
                  :src="`https://hx-mp-res.hitrips.cn/bikecat/facilitieId-${facileItem?.facilityTypeId}.png`"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] leading-[36rpx] hm-medium-500">
                  {{ facileItem.facilityTypeName }}
                </view>
              </view>
              <view class="pl-[58rpx] grid grid-cols-2 text-[26rpx] gap-[20rpx]">
                <view
                  v-for="facileInfoItem in facileItem.facilityInfoList"
                  :key="facileInfoItem.facilityId"
                  class="flex items-center gap-[4rpx]"
                >
                  <text class="text-[26rpx]">{{ facileInfoItem.facilityName }}</text>
                  <view
                    v-if="facileInfoItem.feeInfo?.feeChargeType"
                    class="leading-[30rpx] text-[20rpx] px-[8rpx] rounded-[8rpx] shrink-0"
                    :class="
                      facileInfoItem.feeInfo.feeChargeType === 'None'
                        ? 'bg-[rgba(255,93,21,0.12)] text-[#FF5D15]'
                        : facileInfoItem.feeInfo.feeChargeType === 'Free'
                          ? 'bg-[rgba(0,103,144,0.12)] text-[#006790]'
                          : 'bg-[#F2F4F8] text-[#555555]'
                    "
                  >
                    {{ getFeeInfoName(facileInfoItem.feeInfo.feeChargeType) }}
                  </view>
                </view>
              </view>
            </view>
          </view>

          <!-- 展开收起 -->
          <view
            v-if="props.roomItem?.facilityV2?.length > 0"
            class="text-[26rpx] h-[70rpx] flex items-center justify-center gap-[12rpx] text-[#222222]"
            @click="handleFacilities"
          >
            {{ moreFacilities ? '收起' : '查看' }}全部设施
            <wd-icon
              name="arrow-down"
              size="16px"
              color="#222222"
              :custom-class="moreFacilities ? 'rotate-180' : ''"
            ></wd-icon>
          </view>
        </view>
        <view class="bg-white px-[24rpx] mb-[16rpx] pb-[20rpx] text-[#222222]">
          <view class="text-[38rpx] leading-[42rpx] hm-bold-2 py-[30rpx]">政策服务</view>
          <view class="flex flex-col gap-[30rpx] pb-[20rpx] text-[#222222]">
            <!-- 取消政策 -->
            <view class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image :src="cancelIcon" mode="scaleToFill" class="w-[40rpx] h-[40rpx] shrink-0" />
                <view
                  class="text-[30rpx] hm-bold-2"
                  :class="
                    props.roomItem?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelType === 1 ||
                    props.roomItem?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelType === 3
                      ? 'text-[#006790]'
                      : 'text-[#222222]'
                  "
                >
                  {{ props.roomItem?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelTag }}
                </view>
              </view>
              <view class="pl-[56rpx] text-[24rpx]">
                <!-- 取消规则表格 -->
                <view
                  class="overflow-hidden box-border w-full border border-solid border-[#EAEAEA] rounded-[12rpx]"
                >
                  <!-- 表头 -->
                  <view
                    class="flex items-center border-b border-b-solid border-b-[#EAEAEA] bg-[#F4F6FC]"
                  >
                    <view
                      class="box-border flex-1 leading-[66rpx] text-center text-[#222222] hm-medium"
                    >
                      北京时间
                    </view>
                    <view
                      class="box-border flex-1 leading-[66rpx] text-center text-[#222222] hm-medium border-l border-l-solid border-l-[#EAEAEA]"
                    >
                      取消规则
                    </view>
                  </view>
                  <!-- 表格数据 -->
                  <view
                    v-for="(cancelItem, cancelIndex) in props.roomItem?.ratePlans?.[rpIndex]
                      ?.prepayCancelRule?.shortDesc2"
                    :key="'cancel' + cancelIndex"
                    class="flex items-center border-b border-b-solid border-b-[#EAEAEA] last:border-none"
                  >
                    <view class="box-border flex-1 leading-[66rpx] text-center text-[#222222]">
                      {{ cancelItem.time }}
                    </view>
                    <view
                      class="box-border flex-1 leading-[66rpx] text-center border-l border-l-solid border-l-[#F3F4F8]"
                      :class="cancelItem.highlight ? 'text-[#006790]' : 'text-[#222222]'"
                    >
                      {{ cancelItem.desc }}
                    </view>
                  </view>
                </view>
              </view>
            </view>
            <!-- 接待政策 -->
            <view
              v-if="props.roomDetail?.bookingNoticeFacilities?.length > 0"
              class="flex flex-col gap-[24rpx]"
            >
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/receptionCrowd.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">可接待人群</view>
              </view>
              <view
                class="pl-[56rpx] text-[26rpx]"
                v-for="(bookingNoticeFacility, index) in props.roomDetail?.bookingNoticeFacilities"
                :key="index"
              >
                {{ bookingNoticeFacility?.facilityName }}
              </view>
            </view>
            <!-- 入离时间 -->
            <view class="flex flex-col gap-[24rpx]" v-if="!props.hourlyRoom">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/time-notice.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">入离时间</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">
                {{ `入住时间:${checkArr[0]}以后，离店时间:${checkArr[1]}以前` }}
              </view>
            </view>
            <!-- 儿童及加床 -->
            <view v-if="props.roomItem?.childPolicy && !props.hourlyRoom">
              <view class="flex flex-col gap-[24rpx]">
                <view class="flex items-center gap-[16rpx]">
                  <image
                    src="https://hx-mp-res.hitrips.cn/bikecat/facilitieId-24.png"
                    mode="scaleToFill"
                    class="w-[40rpx] h-[40rpx] shrink-0"
                  />
                  <view class="text-[30rpx] hm-bold-2">儿童及加床</view>
                </view>
                <!-- 展开、收起 -->
                <view class="flex flex-col gap-[24rpx]" v-if="moreChildPolicy">
                  <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[20rpx]">
                    <view>
                      {{
                        getChildLimit(
                          props.roomItem.childPolicy.allowChildrenToStayV2,
                          props.roomItem.childPolicy.allowChildrenToStaLimitOfChildAge,
                        )
                      }}
                    </view>
                  </view>
                  <!-- 婴儿床及加床政策 -->
                  <view
                    v-if="
                      props.roomItem?.childPolicy?.allowUseExistingBedV2 === 'true' ||
                      props.roomItem?.childPolicy?.extraBedLimit === '1' ||
                      props.roomItem?.childPolicy?.ExtraCribLimit === '1'
                    "
                    class="flex flex-col gap-[24rpx] pl-[56rpx]"
                  >
                    <view class="text-[26rpx] hm-medium-500">婴儿床及加床政策</view>

                    <view class="text-[26rpx] flex flex-col gap-[20rpx]">
                      <view class="text-[26rpx]">
                        <view>
                          {{
                            props.roomItem?.childPolicy?.extraBedLimit === '0'
                              ? '加床政策询问酒店确认'
                              : '该房型可提供加床'
                          }}、{{
                            props.roomItem?.childPolicy?.extraCribLimit === '0'
                              ? '加婴儿床政策询问酒店确认'
                              : '可提供加婴儿床'
                          }}
                        </view>
                      </view>
                      <view
                        class="text-[26rpx]"
                        v-if="
                          props.roomItem?.childPolicy?.extraBedLimit === '1' ||
                          props.roomItem?.childPolicy?.extraCribLimit === '1'
                        "
                      >
                        <view>超过入住人数时，可能涉及额外费用，收费规则如下：</view>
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
                    v-if="props.roomItem?.childPolicy?.childBreakfast?.setSeparately === 'T'"
                  >
                    <view class="pb-[24rpx] text-[30rpx] hm-bold-2">儿童早餐</view>
                    <view class="text-[26rpx] flex flex-col gap-[20rpx]">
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
                  </view>
                </view>
              </view>
              <!-- 儿童展开收起按钮 -->
              <view
                class="text-[26rpx] h-[50rpx] flex items-end justify-center gap-[12rpx] text-[#222222]"
                @click="handleChildPolicy"
              >
                {{ moreChildPolicy ? '收起' : '展开' }}
                <wd-icon
                  name="arrow-down"
                  size="16px"
                  color="#222222"
                  :custom-class="moreChildPolicy ? 'rotate-180' : ''"
                ></wd-icon>
              </view>
            </view>
          </view>
        </view>
        <!-- 价格、房费 --普通用户，已订完不展示该模块 -->
        <view
          v-if="
            props.roomItem.ratePlans?.[rpIndex]?.status || useUserStore()?.travelCatInfo?.betaTester
          "
          class="p-[24rpx] bg-white flex flex-col gap-[24rpx]"
        >
          <view class="text-[#222222] flex flex-col gap-[16rpx]">
            <view class="text-[38rpx] leading-[42rpx] hm-bold-2">房费明细</view>
            <view class="text-[26rpx] leading-[30rpx]">
              {{ dayjs(useSearchStore().hotelDateRange.arrivalDate).format('MM月DD日') }}-
              {{
                dayjs(
                  props.hourlyRoom
                    ? useSearchStore().hotelDateRange.arrivalDate
                    : useSearchStore().hotelDateRange.departureDate,
                ).format('MM月DD日')
              }}1间·{{
                props.hourlyRoom
                  ? `${props.roomItem.ratePlans?.[rpIndex]?.hourRule?.stayTime}小时`
                  : `${cacheDayNum}晚`
              }}
            </view>
          </view>
          <!-- 灰度用户，未售罄状态 显示价格 -->
          <view
            v-if="
              useUserStore()?.travelCatInfo?.betaTester ||
              props.roomItem.ratePlans?.[rpIndex]?.status === true
            "
          >
            <view class="bg-[#F8F8FA] p-[30rpx] rounded-[16rpx]">
              <view class="flex justify-between items-center">
                <view class="text-[32rpx] text-[#222222] leading-[42rpx] hm-medium font-500">
                  房费
                </view>
                <view
                  class="text-[#FA5151]"
                  v-if="
                    props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length === 1 ||
                    props.hourlyRoom
                  "
                >
                  <text class="text-[28rpx]">￥</text>
                  <text class="font-500 hm-medium text-[38rpx] leading-[45rpx]">
                    {{
                      isLogined
                        ? useUserStore()?.travelCatInfo?.betaTester
                          ? props.roomItem.ratePlans?.[rpIndex]?.totalBasePrice
                          : props.roomItem.ratePlans?.[rpIndex]?.totalShowPrice
                        : '?'
                    }}
                  </text>
                </view>
                <view
                  class="text-[#FA5151]"
                  v-if="
                    props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length > 1 &&
                    !props.hourlyRoom
                  "
                >
                  <text class="text-[24rpx] text-[#767675] text-[24rpx]">每间每晚</text>
                  <text class="text-[28rpx]">￥</text>
                  <text class="font-500 hm-medium text-[38rpx] leading-[45rpx]">
                    {{
                      isLogined
                        ? !useUserStore()?.travelCatInfo?.betaTester
                          ? props.roomItem.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.showPrice
                          : props.roomItem.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.basePrice
                        : '?'
                    }}
                  </text>
                </view>
              </view>
              <view
                class="flex items-center justify-end text-[#767675] text-[26rpx]"
                v-if="
                  props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length > 1 &&
                  !props.hourlyRoom
                "
              >
                {{ props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length }}晚￥{{
                  isLogined
                    ? !useUserStore()?.travelCatInfo?.betaTester
                      ? props.roomItem.ratePlans?.[rpIndex]?.totalShowPrice
                      : props.roomItem.ratePlans?.[rpIndex]?.totalBasePrice
                    : '?'
                }}
              </view>
            </view>
          </view>

          <!-- 新增优惠 - 适用灰度用户 -->
          <view
            class="bg-[rgba(255,93,21,0.06)] rounded-[16rpx] text-[28rpx] p-[30rpx]"
            v-if="
              useUserStore()?.travelCatInfo?.betaTester &&
              props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.promotions?.length > 0
            "
          >
            <view
              class="text-[#222222] text-[32rpx] border-b-[#EAEAEA] border-b-[1px] border-b-solid pb-[26rpx] leading-[42rpx] mb-[20rpx]"
            >
              优惠
            </view>
            <view class="flex flex-col gap-[12rpx] text-[#FF5D15] text-[28rpx]">
              <view
                class=""
                v-for="promotion in props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.[0]
                  ?.promotions || []"
                :key="promotion.promotionTypeName"
              >
                {{ promotion.promotionTypeName }}
              </view>
            </view>
          </view>

          <!-- 优惠后价格 - 适用灰度用户 -->
          <view
            v-if="
              useUserStore()?.travelCatInfo?.betaTester &&
              props.roomItem.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.showPrice !=
                props.roomItem.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.basePrice
            "
          >
            <view class="flex justify-between items-center">
              <view class="text-[32rpx] hm-medium-500">优惠后价格</view>
              <view
                class="text-[#FA5151]"
                v-if="props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length === 1"
              >
                <text class="text-[28rpx]">￥</text>
                <text class="font-500 hm-medium text-[38rpx] leading-[45rpx]">
                  {{ isLogined ? props.roomItem.ratePlans?.[rpIndex]?.totalShowPrice : '?' }}
                </text>
              </view>
              <view
                class="text-[#FA5151]"
                v-if="props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length > 1"
              >
                <text class="text-[24rpx] text-[#767675] text-[24rpx]">每间每晚</text>
                <text class="text-[28rpx]">￥</text>
                <text class="font-500 hm-medium text-[38rpx] leading-[45rpx]">
                  {{
                    isLogined
                      ? props.roomItem.ratePlans?.[rpIndex]?.nightlyRates?.[0]?.showPrice
                      : '?'
                  }}
                </text>
              </view>
            </view>
            <view
              class="flex items-center justify-end text-[#767675] text-[26rpx]"
              v-if="props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length > 1"
            >
              {{ props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length }}晚￥{{
                isLogined ? props.roomItem.ratePlans?.[rpIndex]?.totalShowPrice : '?'
              }}
            </view>
          </view>
        </view>
      </view>
    </scroll-view>

    <view
      class="fixed bottom-0 left-0 bg-white w-full"
      style="box-shadow: 0rpx -3rpx 20rpx 0rpx rgba(41, 41, 41, 0.1)"
    >
      <view v-if="!hideBtn" class="px-[30rpx] py-[20rpx] flex justify-between items-center">
        <view class="text-[#FA5151] flex items-baseline">
          <view
            class="flex items-baseline text-[#767675] text-[22rpx] mt-[-10rpx] line-through"
            v-if="
              useUserStore()?.travelCatInfo?.betaTester &&
              props.roomItem.ratePlans?.[rpIndex]?.averageBasePrice !=
                props.roomItem.ratePlans?.[rpIndex]?.averageShowPrice
            "
          >
            <view>￥</view>
            <view class="hm-medium">
              {{ isLogined ? props.roomItem.ratePlans?.[rpIndex]?.averageBasePrice : '?' }}
            </view>
          </view>

          <view
            class="text-[#767675] text-[20rpx]"
            v-if="
              props.roomItem?.ratePlans?.[rpIndex]?.nightlyRates?.length > 1 &&
              (useUserStore()?.travelCatInfo?.betaTester ||
                props.roomItem.ratePlans?.[rpIndex]?.status === true)
            "
          >
            均 每间
          </view>

          <view
            v-if="
              useUserStore()?.travelCatInfo?.betaTester ||
              props.roomItem.ratePlans?.[rpIndex]?.status === true
            "
            class="flex items-baseline"
          >
            <text class="text-[28rpx]">￥</text>
            <text class="hm-medium font-500 text-[38rpx]">
              {{ isLogined ? props.roomItem.ratePlans?.[rpIndex]?.averageShowPrice : '?' }}
            </text>
          </view>

          <text
            class="text-[26rpx] text-[#767675]"
            v-if="props.hourlyRoom && props.roomItem.ratePlans?.[rpIndex]?.status"
          >
            /{{ props.roomItem.ratePlans?.[rpIndex]?.hourRule?.stayTime }}小时
          </text>
        </view>

        <view class="!box-border !w-[400rpx] !h-[88rpx]">
          <wd-button
            @click="
              () => {
                props.roomItem.ratePlans?.[rpIndex]?.status === true && goToFillOrder()
              }
            "
            size="small"
            block
            custom-class="!h-[88rpx]  !text-[32rpx] !hm-medium !font-500"
            :custom-style="
              props.roomItem.ratePlans?.[rpIndex]?.status === false
                ? 'background:#EEEEEE;color:#999A9F'
                : 'background: linear-gradient( 90deg, #FF5D15 0%, #FF7E15 100%); border-radius: 101rpx 101rpx 101rpx 101rpx;'
            "
          >
            {{ props.roomItem.ratePlans?.[rpIndex]?.status === false ? '已订完' : '立即预订' }}
          </wd-button>
        </view>

        <!-- <view
            class="overflow-hidden w-[84rpx] ml-[16rpx] shadow-sm mr-[8rpx] flex flex-col items-center h-[80rpx] rounded-[12rpx] border-solid border-[#FF4222] border-[2rpx] bg-[#FF4222] color-[white]"
            @click="goToFillOrder"
          >
            <view class="text-[36rpx]">订</view>
            <view class="text-[#FF4222] text-center w-[84rpx] h-[34rpx] text-[18rpx] bg-[white]">
              在线付
            </view>
          </view> -->
      </view>
      <!-- 底部安全区 -->
      <wd-gap safe-area-bottom height="0"></wd-gap>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'
import { navigateTo } from '@/utils/navigateTo'
import { useHotelFillOrder, useUserStore, useSearchStore, useSysStore } from '@/store'
import { useToast } from 'wot-design-uni'
import dayjs from 'dayjs'

const isLogined = computed(() => useUserStore().isLogined ?? false)
const toast = useToast()
const emit = defineEmits(['check-fail'])

const props = defineProps<{
  swiperList: string[]
  roomItem: Partial<Room>
  facilities: string
  checkArr: string[]
  hideBtn?: boolean
  roomDetail: ELongHotelDetailDTO
  hourlyRoom?: boolean
}>()

const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

const isSmoke = ref(true)
const popupShow = ref(false)
const rpIndex = ref(0)

const { setSelHotelRoom, setRpIndex, hotelDetail } = useHotelFillOrder()

const current = ref<number>(0)
// 展开/收起 更多设施
const moreFacilities = ref(false)

// 取消规则表格数据（写死）
const cancelRuleList = ref([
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
const cancelIcon = computed(() => {
  if (
    props.roomItem?.ratePlans?.[rpIndex.value]?.prepayCancelRule?.cancelType === 1 ||
    props.roomItem?.ratePlans?.[rpIndex.value]?.prepayCancelRule?.cancelType === 3
  ) {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-fee.png'
  } else if (props.roomItem?.ratePlans?.[rpIndex.value]?.prepayCancelRule?.cancelType === 2) {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-money.png'
  } else {
    return 'https://hx-mp-res.hitrips.cn/bikecat/cancel-policy.png'
  }
})

// 格式化儿童加床策略
const extraBed = computed(() => {
  const bedObj = {}
  if (
    props.roomItem?.childPolicy?.allowUseExistingBedV2 === 'true' &&
    props.roomItem?.childPolicy?.existingBed?.fees
  ) {
    props.roomItem?.childPolicy?.existingBed?.fees?.forEach((item) => {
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
    props.roomItem?.childPolicy?.extraBedPolicy &&
    (props.roomItem?.childPolicy?.extraBedLimit === '1' ||
      props.roomItem?.childPolicy?.extraCribLimit === '1')
  ) {
    props.roomItem?.childPolicy?.extraBedPolicy
      ?.filter((item) => {
        if (
          props.roomItem?.childPolicy?.extraBedLimit === '1' &&
          props.roomItem?.childPolicy?.extraCribLimit === '1'
        ) {
          return true
        } else if (props.roomItem?.childPolicy?.extraBedLimit === '1') {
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
          feeDesc = `每人${item.chargeFrequency === '1' ? '每晚' : '每次入住'}${item.chargeType === '1' ? `￥${item.fee}` : `${item.fee}${!item.fee.includes('%') && '%'}房费`}`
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

const formatHeight = (val: number | string) => {
  const height = (Number(val) / 100).toFixed(2)
  const str = String(height)
  return str.replace(/(\.\d*?)0+\b/, '$1').replace(/\.$/, '')
}
// 儿童早餐
const childBreakfast = computed(() => {
  return props.roomItem?.childPolicy?.childBreakfast?.childBreakfastDetails?.map((item) => {
    let feeDesc
    if (item.amount === -1) {
      feeDesc = '请联系酒店核实'
    } else if (item.amount === 0) {
      feeDesc = '免费'
    } else {
      feeDesc = `每人￥${item.amount}`
    }

    let nameDesc
    if (props.roomItem?.childPolicy?.childBreakfast?.rangeType === 'Height') {
      // 身高
      if (item.rangeTo === '-1') {
        nameDesc = `${formatHeight(item.rangeFrom)}米以上`
      } else if (item.rangeFrom === '-1' || item.rangeFrom === '0') {
        nameDesc = `${formatHeight(item.rangeTo)}米及以下`
      } else {
        nameDesc = `${item.rangeFrom === '0' ? '0' : formatHeight(item.rangeFrom)}至${formatHeight(item.rangeTo)}米`
      }
    }

    if (props.roomItem?.childPolicy?.childBreakfast?.rangeType === 'Age') {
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

const openPop = (index: number) => {
  hotelDetail?.generalFacilities?.forEach((item) => {
    if (item.facilityId === 221) {
      isSmoke.value = false
    }
  })
  rpIndex.value = index
  moreFacilities.value = true
  popupShow.value = true
}

const handleClose = () => {
  popupShow.value = false
}

const windowTypeIdName = (val: number) => {
  switch (val) {
    case 84:
      return '无窗'
    case 85:
      return '部分窗'
    default:
      return '有窗'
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
const broadnetName = (val: string) => {
  switch (val) {
    case '0':
      return '无WIFI'
    case '1':
      return '宽带'
    case '2':
      return '收费宽带'
    case '3':
      return 'WIFI'
    case '4':
      return '收费WIFI'
    default:
      return '无'
  }
}
const goToFillOrder = () => {
  useUserStore().judgeLogin(async () => {
    // 先调用 CheckOrder 接口验证
    try {
      // 验证通过，跳转到填写订单页面
      uni.removeStorageSync('selectTravelers') // 清空选择旅客信息
      setSelHotelRoom(props.roomItem)
      setRpIndex(rpIndex.value)
      handleClose()
      if (props.hourlyRoom) {
        navigateTo('/pages-sub/hotel/hotel-fill-order/index?type=hourly')
      } else {
        navigateTo('/pages-sub/hotel/hotel-fill-order/index')
      }
    } catch (error) {
      toast.error('下单失败')
    }
  })
}

const handleFacilities = () => {
  moreFacilities.value = !moreFacilities.value
}

// 展开/收起 儿童政策
const moreChildPolicy = ref(false)
const handleChildPolicy = () => {
  moreChildPolicy.value = !moreChildPolicy.value
}

// 滚动监听
const scrollTop = ref(0)
const handleScroll = (e) => {
  scrollTop.value = e.detail.scrollTop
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
const lookImgList = (imgItem: { index: number; item: string }) => {
  useSysStore().isRefreshRp = false
  uni.previewImage({
    urls: props.swiperList,
    current: imgItem.index,
  })
}
defineExpose({
  openPop,
})
</script>

<script lang="ts">
export default {
  options: {
    styleIsolation: 'shared',
  },
}
</script>

<style lang="scss" scoped>
//
.custom-indicator {
  height: 38rpx;
  padding: 0 16rpx;
  font-size: 22rpx;
  line-height: 38rpx;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 19rpx;
}
// :deep(.wd-overlay) {
//   pointer-events: none !important;
//   background-color: red !important;
// }
:deep(.swiper-outer) {
  .wd-swiper__track {
    border-radius: 0;
  }
}
</style>
