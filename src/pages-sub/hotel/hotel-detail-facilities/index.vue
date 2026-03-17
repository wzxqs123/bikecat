<route lang="json5" type="page">
{
  style: {
    navigationBarTitleText: '酒店信息',
  },
}
</route>

<template>
  <view>
    <FacilitiesSkeleton v-if="overlayShow"></FacilitiesSkeleton>
    <view
      v-else
      :style="{
        paddingBottom: `calc(128rpx + env(safe-area-inset-bottom))`,
      }"
    >
      <view class="bg-img pb-[56rpx] px-[24rpx]">
        <view
          class="pt-[28rpx] pb-[24rpx] text-[36rpx] text-[#fff] break-all hm-bold-2 leading=[54rpx]"
        >
          {{ staticDetail.hotelName }}
        </view>
        <!-- 开业时间等 -->
        <view
          class="grid grid-cols-2 gap-[20rpx] text-[26rpx] text-[rgba(255,255,255,0.6)] bg-[rgba(0,0,0,0.2)] rounded-[12rpx] px-[20rpx] pt-[28rpx] pb-[26rpx]"
        >
          <view>
            开业时间
            <text class="ml-[30rpx] text-[#fff]">
              {{ staticDetail?.establishmentDate || '-' }}
            </text>
          </view>
          <view>
            装修时间
            <text class="ml-[30rpx] text-[#fff]">{{ staticDetail?.renovationDate || '-' }}</text>
          </view>
          <view>
            房间数量
            <text class="ml-[30rpx] text-[#fff]">{{ staticDetail?.roomTotalAmount || 0 }}</text>
          </view>

          <view
            class="flex items-center gap-[30rpx]"
            v-if="starRateFun(staticDetail.starRate, staticDetail.category)"
          >
            酒店星级
            <view class="flex items-center gap-[4rpx]">
              <text class="text-[#fff]">
                {{ starRateFun(staticDetail.starRate, staticDetail.category) }}
              </text>
              <StarDescribe>
                <wd-icon
                  name="help-circle-filled"
                  size="16px"
                  custom-class="text-[rgba(255,255,255,0.3)]"
                ></wd-icon>
              </StarDescribe>
            </view>
          </view>
          <view class="col-span-2 flex items-center gap-[30rpx]">
            <view class="shrink-0">酒店电话</view>

            <view
              class="flex items-center gap-[4rpx] text-[#fff]"
              v-if="staticDetail?.phone"
              @click="toPhone"
            >
              <view class="break-all">{{ staticDetail?.phone }}</view>

              <image
                src="https://hx-mp-res.hitrips.cn/bikecat/telephone-1.png"
                mode="scaleToFill"
                class="w-[40rpx] h-[40rpx] shrink-0"
              />
            </view>
            <view v-else>-</view>
          </view>
          <view class="col-span-2 flex items-center gap-[30rpx]" v-if="staticDetail?.email">
            <view class="shrink-0">酒店邮箱</view>
            <text class="text-[#fff] break-all">{{ staticDetail?.email }}</text>
          </view>
        </view>
      </view>

      <view class="rounded-t-[24rpx] -mt-[26rpx] bg-[#F3F4F8] overflow-clip">
        <!-- tab栏 -->
        <view class="bg-white h-[88rpx] flex items-center sticky top-0 z-1">
          <view
            class="flex-1 flex items-center justify-center relative"
            v-for="item in tableTitle"
            :key="item.id"
            @tap="scrollToSection(item.id)"
          >
            <view
              class="text-[32rpx] leading-[42rpx]"
              :class="[tabKey === item.id ? 'font-bold text-[#2F2F2F]' : 'text-[#999A9F]']"
            >
              {{ item.label }}
            </view>
            <view
              class="absolute -bottom-[12rpx] left-1/2 -translate-1/2 h-[8rpx] w-[86rpx] rounded-full bg-gradient-to-l from-[rgba(0,215,229,0.6)] to-[#00D7E5]"
              v-if="tabKey === item.id"
            ></view>
          </view>
        </view>
        <!-- 酒店介绍 -->
        <view class="bg-white mb-[16rpx]" id="hotel-lights">
          <view class="fixed -right-[9999px]">
            <view id="introduce" class="text-[26rpx] leading-[42rpx]">单行高度</view>
          </view>
          <view
            class="text-[#2F2F2F] bg-white px-[24rpx] py-[30rpx]"
            v-if="staticDetail?.introEditor || staticDetail?.features || staticDetail?.traffic"
          >
            <view class="font-bold text-[38rpx] leading-[42rpx] mb-[20rpx] hm-bold-2">
              酒店介绍
            </view>
            <view
              class="text-[26rpx] leading-[42rpx] relative text-[#222222]"
              :class="showExpand && !isExpandAll ? 'shadow-class' : ''"
            >
              <!-- <view class="p-[24rpx] inner-bg text-[26rpx]"> -->
              <view
                id="introduce-content"
                class="leading-[42rpx] overflow-hidden relative"
                style="white-space: pre-wrap"
                :style="{ height: showExpand && (isExpandAll ? 'auto' : introduceHeight) }"
              >
                <view
                  style="white-space: pre-wrap"
                  v-if="staticDetail?.introEditor"
                  v-html="staticDetail?.introEditor"
                ></view>
                <template v-else>
                  <view v-if="staticDetail?.features">{{ staticDetail?.features }}</view>
                  <view v-if="staticDetail?.traffic">
                    {{ staticDetail?.traffic }}
                  </view>
                </template>
              </view>
              <!-- </view> -->
            </view>

            <view
              v-if="showExpand"
              class="flex items-center justify-center mt-[20rpx]"
              @click="onExpandAll"
            >
              <view class="text-[#767675] text-[24rpx] leading-[34rpx] mr-[8rpx]">
                {{ isExpandAll ? '收起' : `展开` }}
              </view>
              <wd-icon
                v-if="!isExpandAll"
                name="arrow-down"
                size="28rpx"
                custom-class="text-[#999A9F]"
              ></wd-icon>
              <wd-icon
                v-if="isExpandAll"
                name="arrow-up"
                size="28rpx"
                custom-class="text-[#999A9F]"
              ></wd-icon>
            </view>
          </view>
        </view>
        <!-- 设施服务 -->
        <view
          v-show="staticDetail.facilityV2"
          id="facility-services"
          class="bg-white px-[24rpx] pb-[30rpx] pt-[40rpx] mb-[16rpx]"
        >
          <view class="hm-bold-2 text-[38rpx] leading-[42rpx] mb-[30rpx]">设施服务</view>
          <view class="flex flex-col gap-[30rpx]">
            <view
              v-for="(tag, idx) in staticDetail.facilityV2"
              :key="tag.facilityTypeId"
              class="text-[#222222] flex flex-col gap-[24rpx]"
            >
              <view class="flex items-center gap-[16rpx]">
                <wd-img
                  width="40rpx"
                  height="40rpx"
                  :src="`https://hx-mp-res.hitrips.cn/bikecat/facilitieId-${tag?.facilityTypeId}.png`"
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

                <text class="hm-bold-2 text-[30rpx]">{{ tag.facilityTypeName }}</text>
              </view>
              <view class="ml-[56rpx] grid grid-cols-2 gap-[24rpx]">
                <template v-if="tag.facilityTypeId === 2 && staticDetail.parkInfos?.length > 0">
                  <view
                    v-for="(parkInfo, parkInfoIndex) in staticDetail.parkInfos"
                    :key="`${parkInfo.type}_${parkInfoIndex}`"
                    class="col-span-2"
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
                    <view
                      class="pt-[20rpx] text-[#555555] text-[24rpx] flex flex-col gap-[20rpx]"
                      v-if="parkInfo.desc || parkInfo.desc.length > 0"
                    >
                      <view v-for="(parkInfoItem, index) in parkInfo.desc" :key="index">
                        {{ parkInfoItem }}
                      </view>
                    </view>
                  </view>
                </template>
                <view
                  v-for="(infoList, infoListIndex) in tag.facilityInfoList"
                  :key="`${infoList.facilityId}_${infoListIndex}`"
                  :class="
                    infoList.reservationInfo ||
                    infoList.ageLimitInfo ||
                    infoList.feeInfo?.feeDetail ||
                    infoList.businessHourInfos
                      ? 'col-span-2'
                      : ''
                  "
                >
                  <view class="flex items-center gap-[4rpx]">
                    <text class="text-[26rpx] hm-medium-500">{{ infoList.facilityName }}</text>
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
                  <view
                    class="pt-[20rpx] text-[#555555] text-[24rpx] flex flex-col gap-[20rpx]"
                    v-if="
                      infoList.reservationInfo ||
                      infoList.ageLimitInfo ||
                      infoList.feeInfo?.feeDetail ||
                      infoList.businessHourInfos
                    "
                  >
                    <view v-if="infoList.businessHourInfos" class="">
                      <text>营业时间：</text>
                      <text
                        v-for="(businessHour, index) in infoList.businessHourInfos"
                        :key="index"
                      >
                        <text>
                          {{ getWeekDetail(businessHour.validWeeklyIndexDescList || []) }}
                        </text>
                        <text>{{ businessHour.startTime }}-{{ businessHour.endTime }}</text>
                        <text>
                          {{ businessHour.openDayType === 'OpenDay' ? '开放' : '关闭' }}
                        </text>
                        <text v-if="Number(index) < infoList.businessHourInfos?.length - 1">
                          ，
                        </text>
                      </text>
                    </view>
                    <view v-if="infoList.reservationInfo?.reserve === 'T'">
                      <text>
                        预约信息：{{
                          `需提前至少${infoList.reservationInfo.time}${infoList.reservationInfo.timeUnit === 'Dia' ? '天' : infoList.reservationInfo.timeUnit === 'Hora' ? '小时' : '分钟'}联系酒店预约，可拨打酒店电话预约`
                        }}
                      </text>
                    </view>
                    <view v-if="infoList.ageLimitInfo">
                      <text>年龄限制：</text>
                      <text v-if="infoList.ageLimitInfo.minAge">
                        最小年龄：{{ infoList.ageLimitInfo.minAge }}、
                      </text>
                      <text v-if="infoList.ageLimitInfo.maxAge">
                        最大年龄：{{ infoList.ageLimitInfo.maxAge }}
                      </text>
                    </view>
                    <view
                      v-if="
                        infoList.feeInfo?.feeChargeType === 'Paid' && infoList.feeInfo?.feeDetail
                      "
                      class="flex items-start"
                    >
                      <text class="shrink-0">收费信息：</text>
                      <view class="flex flex-col gap-[20rpx]">
                        <view
                          v-for="(feeDetailItem, index) in infoList.feeInfo?.feeDetail"
                          :key="index"
                        >
                          {{
                            `￥${feeDetailItem.amount}/${getFeeTimeType(feeDetailItem.feeTimeType)}`
                          }}
                        </view>
                      </view>
                    </view>
                  </view>
                </view>
              </view>
            </view>
          </view>
        </view>
        <!-- 订房必读 -->
        <view
          v-show="
            staticDetail?.description ||
            staticDetail.bookingNoticeFacilities?.length > 0 ||
            staticDetail?.checkInTime ||
            cityInfoList.length > 0 ||
            hotelInfoList.length > 0
          "
          class="bg-white text-[#222222] px-[24rpx] pb-[30rpx] pt-[40rpx] mb-[16rpx]"
        >
          <view class="hm-bold-2 text-[38rpx] leading-[42rpx] mb-[30rpx]">订房必读</view>
          <view class="flex flex-col gap-[30rpx]">
            <!-- 重要通知 -->
            <view v-if="staticDetail?.description" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/main-info.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">重要通知</view>
              </view>
              <view
                class="pl-[56rpx] text-[26rpx] leading-[42rpx]"
                v-html="staticDetail?.description"
              ></view>
            </view>
            <!-- 接待政策 -->
            <view
              v-if="staticDetail.bookingNoticeFacilities?.length > 0"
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
                v-for="(bookingNoticeFacility, index) in staticDetail.bookingNoticeFacilities"
                :key="index"
              >
                {{ bookingNoticeFacility?.facilityName }}
              </view>
            </view>
            <!-- 入离时间 -->
            <view v-if="staticDetail?.checkInTime" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/time-notice.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">入离时间</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">
                {{
                  `入住时间:${staticDetail?.checkInTime}以后，离店时间:${staticDetail?.checkOutTime}以前`
                }}
              </view>
            </view>
            <!-- 城市通知 -->
            <view v-if="cityInfoList.length > 0" class="flex flex-col gap-[24rpx]">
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
            <view v-if="hotelInfoList.length > 0" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/main-info.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">酒店通知</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[20rpx]">
                <view class="" v-for="cityInfo in hotelInfoList" :key="cityInfo.text">
                  {{ cityInfo.text }}
                  <text v-if="cityInfo.start && cityInfo.end" class="font-500">
                    (提示有效期 {{ cityInfo.start }}至{{ cityInfo.end }})
                  </text>
                </view>
              </view>
            </view>
          </view>
        </view>
        <!-- 酒店政策 -->
        <view
          class="bg-white text-[#222222] px-[24rpx] pb-[30rpx] pt-[40rpx] mb-[16rpx]"
          id="hotel-policy"
        >
          <view class="text-[38rpx] hm-bold-2 leading-[42rpx] mb-[30rpx]">酒店政策</view>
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
            <view v-if="staticDetail?.childPolicy" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/facilitieId-24.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">儿童及加床</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] leading-[42rpx]">
                {{
                  getChildLimit(
                    staticDetail.childPolicy.allowChildrenToStayV2,
                    staticDetail.childPolicy.allowChildrenToStaLimitOfChildAge,
                  )
                }}
              </view>
              <!-- 婴儿床及加床政策 -->
              <view
                v-if="
                  staticDetail?.childPolicy?.allowUseExistingBedV2 === 'true' ||
                  staticDetail?.childPolicy?.extraBedLimit === '1' ||
                  staticDetail?.childPolicy?.ExtraCribLimit === '1'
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
                v-if="staticDetail?.childPolicy?.childBreakfast?.setSeparately === 'T'"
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
            <view v-if="staticDetail?.petPolicy" class="flex flex-col gap-[24rpx]">
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/pet.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">宠物</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx]">{{ staticDetail?.petPolicy }}</view>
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
                class="pl-[56rpx] text-[26rpx] flex flex-col gap-[24rpx]"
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
              v-if="staticDetail?.depositPolicy?.depositSwitch === 1"
            >
              <view class="flex items-center gap-[16rpx]">
                <image
                  src="https://hx-mp-res.hitrips.cn/bikecat/deposit.png"
                  mode="scaleToFill"
                  class="w-[40rpx] h-[40rpx] shrink-0"
                />
                <view class="text-[30rpx] hm-bold-2">收费说明</view>
              </view>
              <view class="pl-[56rpx] text-[26rpx] flex flex-col gap-[24rpx] leading-[42rpx]">
                <view>
                  押金收取方式：{{
                    staticDetail.depositPolicy?.frequency == 1
                      ? '固定'
                      : staticDetail.depositPolicy?.frequency == 2
                        ? '每间'
                        : '每晚'
                  }}收取费用￥{{ staticDetail.depositPolicy?.amount }}
                </view>
                <view>押金支付方式：{{ getPayType(staticDetail.depositPolicy?.payType) }}</view>
                <view>
                  押金退还方式：{{
                    !staticDetail.depositPolicy?.refundType ||
                    staticDetail.depositPolicy?.refundType?.includes(1)
                      ? '原路退还'
                      : '不原路退'
                  }}
                </view>
                <view>
                  押金退还时间：{{
                    staticDetail.depositPolicy?.refundTime === 0
                      ? '当日退还'
                      : staticDetail.depositPolicy?.refundTime === 1
                        ? '一周内退还'
                        : '两周内退还'
                  }}
                </view>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>

  <view
    class="fixed bottom-0 left-0 w-[686rpx] px-[32rpx] pt-[20rpx] bg-[#fff]"
    :style="{
      paddingBottom: `calc(20rpx + env(safe-area-inset-bottom))`,
      boxShadow: `0rpx -2rpx 20rpx 0rpx rgba(159,159,159,0.1)`,
    }"
  >
    <!-- <wd-button class="h-[88rpx] leading-[88rpx]" block size="large" type="primary" @click="goBlack">
      查看房型
    </wd-button> -->
    <view class="flex items-center justify-between">
      <wd-popover
        use-content-slot
        v-model="showCollectToast"
        placement="top-end"
        :offset="-150"
        :visible-arrow="false"
      >
        <template #content>
          <view class="collect-toast-content h-[80rpx]">
            <view class="flex items-center justify-between w-full h-full px-[24rpx] box-border">
              <view class="text-[#2F2F2F] text-[26rpx]">{{ collectMessage }}</view>
              <view class="flex items-center text-[#00D7E5] text-[26rpx]" @tap="gColloct">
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

        <view class="text-center" @tap.stop.prevent="handleCollect">
          <image
            :src="
              isCollect
                ? 'https://hx-mp-res.hitrips.cn/bikecat/colloct-select-icon.png'
                : 'https://hx-mp-res.hitrips.cn/bikecat/colloct-icon.png'
            "
            mode="scaleToFill"
            class="w-[40rpx] h-[40rpx]"
          />
          <view class="text-[22rpx] pt-[10rpx]">收藏</view>
        </view>
      </wd-popover>

      <view
        class="flex items-center justify-center w-[460rpx] h-[88rpx] text-[30rpx] text-[#fff] bg-gradient-to-r from-[#FF5D15] to-[#FF7E15] rounded-full"
        @click="goBlack"
      >
        查看房型
      </view>
    </view>
  </view>
  <!-- </view> -->
</template>

<script lang="ts" setup>
import { getCurrentInstance } from 'vue'
import { GetHotelDetail } from '@/service/hotel/hotel'
import { openLocation, getFieldsByCode } from '@/utils'
import { useSearchStore, useHotelFillOrder, useUserStore } from '@/store'
import { getRect, isArray } from 'wot-design-uni/components/common/util'
import FacilitiesSkeleton from './components/facilities-skeleton.vue'
import StarDescribe from '@/components/star-describe/star-describe.vue'
import { GetCollectInfo, hotelCollect } from '@/service/collect/collect'
import { navigateTo } from '@/utils/navigateTo'
const overlayShow = ref(true)
const starDescribeShow = ref(false) // 星级说明弹窗显示状态
const instance = getCurrentInstance()
const { safeAreaInsets, safeArea, statusBarHeight } = uni.getWindowInfo() // 获取手机安全区域
const scrollTop = ref(0)
const toggleOpen = ref(false)
const staticDetail = ref<any>({}) // 房间详情
const tabKey = ref<string>('hotel-lights') // 房间详情
const { hotelDateRange } = useSearchStore()
const { setIsClickRoomTypeBut } = useHotelFillOrder()
const isExpandAll = ref(false)
const showExpand = ref(false)
const introduceHeight = ref('0px')
const showStarRateList = ref(['1', '2', '3', '4', '5'])
const isCollect = ref<boolean>(false) // 是否收藏
const sectionPositions = ref<{ id: string; top: number; bottom: number }[]>([])
// 收藏
const collectMessage = ref('收藏成功') // 收藏提示信息
const showCollectToast = ref(false) // 是否显示收藏气泡

// 城市通知
const cityInfoList = computed(() => {
  return staticDetail.value?.notices?.filter((item) => item.category === 'City') || []
})
// 酒店通知
const hotelInfoList = computed(() => {
  return staticDetail.value?.notices?.filter((item) => item.category === 'Hotel') || []
})
// 格式化儿童加床策略
const extraBed = computed(() => {
  const bedObj = {}
  if (
    staticDetail.value?.childPolicy?.allowUseExistingBedV2 === 'true' &&
    staticDetail.value?.childPolicy?.existingBed?.fees
  ) {
    staticDetail.value?.childPolicy?.existingBed?.fees?.forEach((item) => {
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
    staticDetail.value?.childPolicy?.extraBedPolicy &&
    (staticDetail.value?.childPolicy?.extraBedLimit === '1' ||
      staticDetail.value?.childPolicy?.extraCribLimit === '1')
  ) {
    staticDetail.value?.childPolicy?.extraBedPolicy
      ?.filter((item) => {
        if (
          staticDetail.value?.childPolicy?.extraBedLimit === '1' &&
          staticDetail.value?.childPolicy?.extraCribLimit === '1'
        ) {
          return true
        } else if (staticDetail.value?.childPolicy?.extraBedLimit === '1') {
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
  return staticDetail.value?.childPolicy?.childBreakfast?.childBreakfastDetails?.map((item) => {
    let feeDesc
    if (item.amount === -1) {
      feeDesc = '请联系酒店核实'
    } else if (item.amount === 0) {
      feeDesc = '免费'
    } else {
      feeDesc = `每人￥${item.amount}`
    }

    let nameDesc
    if (staticDetail.value?.childPolicy?.childBreakfast?.rangeType === 'Height') {
      // 身高
      if (item.rangeTo === '-1') {
        nameDesc = `${formatHeight(item.rangeFrom)}米以上`
      } else if (item.rangeFrom === '-1' || item.rangeFrom === '0') {
        nameDesc = `${formatHeight(item.rangeTo)}米及以下`
      } else {
        nameDesc = `${item.rangeFrom === '0' ? '0' : formatHeight(item.rangeFrom)}至${formatHeight(item.rangeTo)}米`
      }
    }

    if (staticDetail.value?.childPolicy?.childBreakfast?.rangeType === 'Age') {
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
// 入住方式
const checkinPolicies = computed(() => {
  return (
    staticDetail.value?.checkinPolicies?.filter((item) => {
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

const getCollectInfo = () => {
  GetCollectInfo(query.hotelId).then((res) => {
    isCollect.value = res?.data?.isCollect ?? false
  })
}

const tableTitle = ref([
  {
    id: 'hotel-lights',
    label: '酒店亮点',
  },
  {
    id: 'facility-services',
    label: '设施服务',
  },
  {
    id: 'hotel-policy',
    label: '酒店政策',
  },
])

const query = defineProps<{
  hotelId?: string
  lowRate?: string
  tabId?: string
}>()

const fetchHotelDetail = () => {
  const hotelId = query?.hotelId
  const { arrivalDate, departureDate } = hotelDateRange || {}
  if (hotelId) {
    GetHotelDetail({
      hotelIds: hotelId,
      arrivalDate,
      departureDate,
    })
      .then((res) => {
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
          staticDetail.value = res.data
        } else {
          staticDetail.value = {}
        }

        // 计算区域位置
        setTimeout(() => {
          calculateSectionPositions()
          if (query.tabId) {
            nextTick(() => {
              tabKey.value = query.tabId
              // uni.pageScrollTo({
              //   selector: `#${tabKey.value}`,
              // })
              scrollToSection(tabKey.value)
            })
          }
        }, 500)
      })
      .finally(() => {
        overlayShow.value = false
        nextTick(() => {
          getElementRect()
        })
      })
  }
}

const starRateFun = (starRate: string, category: string) => {
  if (!showStarRateList.value.includes(starRate) && !category) return ''
  switch (category) {
    case '1':
      return '一星级'
    case '2':
      return '二星级'
    case '3':
      return '三星级'
    case '4':
      return '四星级'
    case '5':
      return '五星级'
  }
  switch (starRate) {
    case '1':
      return '一星级'
    case '2':
      return '二星级'
    case '3':
      return '三星级'
    case '4':
      return '四星级'
    case '5':
      return '五星级'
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
    return '酒店欢迎携带儿童入住，请具体查看预订房型政策'
  } else if (allowChildrenToStayV2 === 'true' && Number(allowChildrenToStaLimitOfChildAge) > 0) {
    return `酒店欢迎携带${allowChildrenToStaLimitOfChildAge}岁以上儿童入住，请具体查看预订房型政策`
  }
  return '请联系酒店确认是否允许携带儿童入住'
}

const getScrollHeight = () => {
  return new Promise((resolve, reject) => {
    uni
      .createSelectorQuery()
      .selectViewport()
      .scrollOffset((res: UniApp.NodeInfo) => {
        resolve(res.scrollTop || 0)
      })
      .exec()
  })
}

const scrollToSection = (id: string) => {
  const domQuery = uni.createSelectorQuery().in(instance.proxy)
  getScrollHeight().then((scrollHeight) => {
    domQuery
      .select(`#${id}`)
      ?.boundingClientRect((rect: UniApp.NodeInfo) => {
        if (rect) {
          tabKey.value = id
          uni.pageScrollTo({
            scrollTop: Number(scrollHeight) + rect.top - 36,
          })
        }
      })
      .exec()
  })
}
// 计算各个区域的位置
const calculateSectionPositions = () => {
  const query = uni.createSelectorQuery()

  tableTitle.value.forEach((tab) => {
    query.select(`#${tab.id}`).boundingClientRect()
  })

  query.exec((res) => {
    if (res && res.length > 0) {
      sectionPositions.value = res
        .map((rect: any, index) => {
          if (!rect) return null
          return {
            id: tableTitle.value[index].id,
            top: rect.top,
            bottom: rect.top + rect.height,
          }
        })
        .filter(Boolean)
    }
  })
}
// 计算固定 tabs 的位置
// 根据滚动位置更新 activeTab
const updateActiveTab = (scrollTop: number) => {
  // const offset = (safeAreaInsets?.top || safeArea?.top || statusBarHeight || 47) + 44 + 150
  const currentScrollTop = scrollTop + 50 // 加一点偏移量，让切换更自然

  for (let i = sectionPositions.value.length - 1; i >= 0; i--) {
    const section = sectionPositions.value[i]
    if (currentScrollTop >= section.top) {
      if (tabKey.value !== section.id) {
        tabKey.value = section.id
      }
      break
    }
  }
}

const getElementRect = () => {
  getRect('#introduce', false, instance.proxy).then((res) => {
    // 单行高度
    const singleLineHeight = res.height
    // 最多占5行
    const maxHeight = singleLineHeight * 5
    // 获取实际元素高度
    getRect('#introduce-content', false, instance.proxy).then((content) => {
      if (content.height > maxHeight) {
        showExpand.value = true
        introduceHeight.value = `${maxHeight}px`
      } else {
        showExpand.value = false
        introduceHeight.value = `${content.height}px`
      }
    })
  })
}

onMounted(() => {
  fetchHotelDetail()
  getCollectInfo()
})

const goBlack = () => {
  setIsClickRoomTypeBut(true)
  uni.navigateBack()
}
const toPhone = () => {
  // 拨打电话
  const phoneNumber = staticDetail.value.phone.split(';')[0]
  if (!phoneNumber)
    return uni.showToast({
      icon: 'none',
      title: '暂无电话',
    })
  uni.makePhoneCall({
    phoneNumber,
  })
}
const onExpandAll = () => {
  isExpandAll.value = !isExpandAll.value
}
onPageScroll((e) => {
  scrollTop.value = e.scrollTop
  // 更新 activeTab
  if (sectionPositions.value.length > 0) {
    updateActiveTab(scrollTop.value)
  }
})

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
const getWeekDetail = (val: string[]) => {
  return val.join('、')
}
const getFeeTimeType = (val: string) => {
  switch (val) {
    case 'Time':
      return '次'
    case 'Minute':
      return '分钟'
    case 'Quarter':
      return '15 分钟'
    case 'HalfHour':
      return '半小时'
    case 'Hour':
      return '小时'
    case 'Day':
      return '天'
    case 'Week':
      return '周'
    case 'Person':
      return '人'
    case 'Bed':
      return '床'
    case 'Car':
      return '车'
    case 'Bottle':
      return '瓶'
    default:
      return '未知'
  }
}

const timer = ref()
const handleCollect = () => {
  // 收藏
  useUserStore().judgeLogin(() => {
    if (!query?.hotelId) {
      console.error('缺少 hotelId')
      return
    }
    hotelCollect({
      id: query.hotelId!,
      flag: !isCollect.value,
      collectionPrice: Number(query?.lowRate || 0),
      // collectionPrice: staticDetail.value?.lowRate,
      hotelInfo: {
        score: staticDetail.value?.serviceRank?.summaryScore,
        facilities: staticDetail.value?.facilities,
        thumbNailUrl: staticDetail.value?.thumbNailUrl,
      },
    }).then((res) => {
      const message = isCollect.value ? '收藏取消' : '收藏成功'
      collectMessage.value = message

      showCollectToast.value = true
      // 3秒后自动关闭
      if (timer.value) {
        clearTimeout(timer.value)
        timer.value = null
      }
      timer.value = setTimeout(() => {
        showCollectToast.value = false
      }, 3000)

      getCollectInfo()
    })
  })
}
// 跳转到收藏列表
const gColloct = () => {
  showCollectToast.value = false
  navigateTo('/pages-sub/collection/index')
}
</script>

<style lang="scss" scoped>
/* 收藏气泡样式 */
.collect-toast-content {
  position: relative;
  top: 0rpx;
  z-index: 500 !important;
  width: 368rpx;
  height: 74rpx;
  background: #fff;
  border-radius: 16rpx;
  box-shadow: 0 10rpx 40rpx rgba(0, 0, 0, 0.15);
}

.show-dot {
  position: relative;
  // display: inline-block;
  padding-left: 24rpx;
  font-size: 26rpx;
  line-height: 42rpx;
  &::after {
    position: absolute;
    top: 12rpx;
    left: 0;
    width: 8rpx;
    height: 8rpx;
    content: '';
    background: #333333;
    border-radius: 8rpx;
  }
}
.show-dot.strikethrough {
  color: #acacac;
  text-decoration: line-through;
  &::after {
    background: #acacac;
  }
}

.right-sheshi-wrap {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  grid-row-gap: 28rpx;
}
.tabs-con {
  border-bottom: 16rpx solid #f8f8f8;
}

:deep(.wd-tabs) {
  .wd-tabs__nav-item {
    font-size: 28rpx !important;
    color: #666666 !important;
  }
  .is-active {
    font-size: 30rpx !important;
    font-weight: bold !important;
    color: #00d7e5 !important;
  }
}
.bg-img {
  background: url('https://hx-mp-res.hitrips.cn/bikecat/facility-bg-img2.png') 0 0 no-repeat;
  background-size: 100% 100%;
}
.shadow-class {
  &::after {
    position: absolute;
    right: 0;
    bottom: 0;
    left: 0;
    display: block;
    height: 126rpx;
    content: '';
    background: linear-gradient(180deg, rgba(255, 255, 255, 0) 0%, #ffffff 100%);
  }
}
</style>
