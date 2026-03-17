<template>
  <wd-popup
    v-model="show"
    position="bottom"
    custom-style="height: 80vh; border-radius: 24rpx 24rpx 0 0;"
  >
    <view class="h-full flex flex-col">
      <!-- 头部关闭按钮 -->
      <view class="flex justify-end p-[30rpx] pb-0">
        <view
          class="w-[44rpx] h-[44rpx] flex items-center justify-center bg-[rgba(0,0,0,0.5)] rounded-full"
          @click="closePop"
        >
          <image
            src="https://hx-mp-res.hitrips.cn/bikecat/hotel-rp-close.png"
            mode="scaleToFill"
            class="!w-[44rpx] !h-[44rpx]"
          />
        </view>
      </view>

      <!-- Tab 切换 -->
      <view
        class="flex items-center px-[30rpx] w-[50%] mt-[-40rpx] pb-[10rpx] border-b border-[#F0F0F0]"
      >
        <view
          class="flex-1 text-center pb-[20rpx] text-[32rpx] relative"
          :class="currentTab === 'detail' ? 'font-bold text-[#2F2F2F]' : 'text-[#999]'"
          @click="currentTab = 'detail'"
        >
          房间详情
          <view
            v-if="currentTab === 'detail'"
            class="absolute bottom-[10rpx] left-[50%] tab-indicator w-[80rpx] h-[10rpx] bg-[#00D7E5] rounded-full"
          ></view>
        </view>
        <view
          class="flex-1 text-center pb-[20rpx] text-[32rpx] relative"
          :class="currentTab === 'mustRead' ? 'font-bold text-[#2F2F2F]' : 'text-[#999]'"
          @click="currentTab = 'mustRead'"
        >
          订房必读
          <view
            v-if="currentTab === 'mustRead'"
            class="absolute bottom-[10rpx] left-[50%] tab-indicator w-[80rpx] h-[10rpx] bg-[#00D7E5] rounded-full"
          ></view>
        </view>
      </view>

      <!-- 内容区域 -->
      <view class="flex-1 overflow-hidden">
        <scroll-view scroll-y class="h-full">
          <!-- 订房必读内容 -->
          <view
            v-if="currentTab === 'mustRead'"
            class="pt-[30rpx] pb-[56rpx] px-[24rpx] text-[#222222] flex flex-col gap-[30rpx]"
          >
            <!-- 重要通知 -->
            <view
              class="flex flex-col gap-[20rpx]"
              v-if="
                props.mustReadData?.importantNotice && props.mustReadData.importantNotice !== '-'
              "
            >
              <view class="hm-bold-2 text-[30rpx]">重要通知</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template>
                  <view v-html="transformRichText(props.mustReadData.importantNotice)"></view>
                </template>
              </view>
            </view>

            <!-- 人群接待政策 -->
            <view class="flex flex-col gap-[20rpx]">
              <view class="hm-bold-2 text-[30rpx]">人群接待政策</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template
                  v-if="
                    props.mustReadData?.receptionPolicy &&
                    props.mustReadData.receptionPolicy !== '-'
                  "
                >
                  <view v-for="item in props.mustReadData.receptionPolicy" :key="item">
                    {{ item }}
                  </view>
                </template>
                <template v-else>接待来自任何国家地区的客人(测试数据)</template>
              </view>
            </view>
            <!-- 入离时间 -->
            <view class="flex flex-col gap-[20rpx]">
              <view class="hm-bold-2 text-[30rpx]">入离时间</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template
                  v-if="props.mustReadData?.checkInTime && props.mustReadData?.checkOutTime"
                >
                  入住时间:{{ props.mustReadData.checkInTime }}以后，离店时间:{{
                    props.mustReadData.checkOutTime
                  }}以前
                </template>
                <template v-else>入住时间:14:00以后，离店时间:12:00以前(测试数据)</template>
              </view>
            </view>

            <!-- 城市通知 -->
            <view
              class="flex flex-col gap-[20rpx]"
              v-if="props.mustReadData.cityInfoList?.length > 0"
            >
              <view class="hm-bold-2 text-[30rpx]">城市通知</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <view
                  v-for="(item, idx) in props.mustReadData.cityInfoList"
                  :key="'cityInfoList' + idx"
                >
                  {{ item?.text }}
                </view>
              </view>
            </view>

            <!-- 酒店通知 -->
            <view
              class="flex flex-col gap-[20rpx]"
              v-if="props.mustReadData.hotelInfoList?.length > 0"
            >
              <view class="hm-bold-2 text-[30rpx]">酒店通知</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <view
                  v-for="(item, idx) in props.mustReadData.hotelInfoList"
                  :key="'hotelInfoList' + idx"
                >
                  {{ item?.text }}
                </view>
              </view>
            </view>

            <!-- 年龄限制 -->
            <view class="flex flex-col gap-[20rpx]">
              <view class="hm-bold-2 text-[30rpx]">年龄限制</view>
              <view class="text-[26rpx] leading-[40rpx]">入住办理人需年满18岁</view>
            </view>

            <!-- 宠物 -->
            <view class="flex flex-col gap-[20rpx]" v-if="props.mustReadData?.petPolicy">
              <view class="hm-bold-2 text-[30rpx]">宠物</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template v-if="props.mustReadData?.petPolicy">
                  <template v-if="Array.isArray(props.mustReadData.petPolicy)">
                    {{ props.mustReadData.petPolicy.join('，') }}
                  </template>
                  <template v-else>
                    {{ props.mustReadData.petPolicy }}
                  </template>
                </template>
                <template v-else>允许携带宠物(需提前联系酒店)(测试数据)</template>
              </view>
            </view>

            <!-- 入住方式 -->
            <view class="flex flex-col gap-[20rpx]" v-if="checkinPolicies.length > 0">
              <view class="hm-bold-2 text-[30rpx]">入住方式</view>

              <view
                class="text-[26rpx] flex flex-col gap-[24rpx]"
                v-for="item in checkinPolicies"
                :key="item.checkInWay"
              >
                <view>{{ getCheckInWay(item.checkInWay) }}</view>
                <view v-if="item?.checkInAddress">{{ item?.checkInAddress }}</view>
                <view v-if="item?.checkInNote">{{ item?.checkInNote }}</view>
              </view>
            </view>
            <!-- 证件提示 -->
            <view class="flex flex-col gap-[20rpx]">
              <view class="hm-bold-2 text-[30rpx]">证件提示</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template
                  v-if="props.mustReadData?.idCardTips && props.mustReadData.idCardTips !== '-'"
                >
                  <view v-html="transformRichText(props.mustReadData.idCardTips)"></view>
                </template>
                <template v-else>
                  需携带所有入住人的有效身份证件(例如身份证、护照)，一人一证办理入住。
                </template>
              </view>
            </view>

            <!-- 收费说明 -->

            <view
              class="flex flex-col gap-[20rpx]"
              v-if="props.mustReadData?.depositPolicy?.depositSwitch == 1"
            >
              <view class="hm-bold-2 text-[30rpx]">收费说明</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <view class="text-[26rpx] flex flex-col gap-[24rpx]">
                  <view>
                    押金收取方式：{{
                      props.mustReadData?.depositPolicy?.frequency == 1
                        ? '固定'
                        : props.mustReadData?.depositPolicy?.frequency == 2
                          ? '每间'
                          : '每晚'
                    }}收取费用￥{{ props.mustReadData?.depositPolicy?.amount }}
                  </view>
                  <view>
                    押金支付方式：{{ getPayType(props.mustReadData?.depositPolicy?.payType) }}
                  </view>
                  <view>
                    押金退还方式：{{
                      !props.mustReadData?.depositPolicy?.refundType ||
                      props.mustReadData?.depositPolicy?.refundType?.includes(1)
                        ? '原路退还'
                        : '不原路退'
                    }}
                  </view>
                  <view>
                    押金退还时间：{{
                      props.mustReadData?.depositPolicy?.refundTime === 0
                        ? '当日退还'
                        : props.mustReadData?.depositPolicy?.refundTime === 1
                          ? '一周内退还'
                          : '两周内退还'
                    }}
                  </view>
                </view>
              </view>
            </view>

            <!-- 订房须知 -->
            <view class="flex flex-col gap-[20rpx]">
              <view class="hm-bold-2 text-[30rpx]">订房须知</view>
              <view class="text-[26rpx] leading-[40rpx]">
                <template
                  v-if="
                    props.mustReadData?.bookingNotice && props.mustReadData.bookingNotice !== '-'
                  "
                >
                  <view v-html="transformRichText(props.mustReadData.bookingNotice)"></view>
                </template>
                <template v-else>
                  <text class="text-[#006790]">订单需等酒店或供应商等确认后生效，</text>
                  订单确认结果以短信/微信公众号通知/微信订阅消息通知为准,请在订单确认后再至酒店前台办理入住。
                </template>
              </view>
            </view>
          </view>
          <!-- 房间详情内容 - 与 room-rp-pop 一致 -->
          <view v-else class="pb-[30rpx] pt-[10rpx]">
            <view class="">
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
                  <view
                    class="custom-indicator"
                    style="position: absolute; right: 24rpx; bottom: 20rpx"
                  >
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
                    <text
                      class="w-full text-center text-[24rpx] leading-[34rpx] text-[#222222] ellipsis"
                    >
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
                      <text class="text-[26rpx] leading-[36rpx] color-[#222222] hm-medium-500">
                        {{ props.roomItem?.bedType || '-' }}
                      </text>
                      <view class="bg-[#AAAAAA] h-[26rpx] w-[1px] mx-[10rpx]"></view>
                      <text class="color-[#767675] text-[26rpx] leading-[36rpx]">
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
                    <text class="text-[26rpx] leading-[36rpx] color-[#222222] hm-medium-500">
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
                    <text class="text-[26rpx] leading-[36rpx] color-[#222222] hm-medium-500">
                      最多可入住{{ props.roomItem?.capacity || '-' }}人
                    </text>
                  </view>
                </view>
                <!-- 展开收起的设施 -->
                <view
                  class="mt-[30rpx] flex flex-col gap-[30rpx] text-[#222222]"
                  v-if="moreFacilities"
                >
                  <view
                    v-for="facileItem in props.roomItem?.facilityV2"
                    :key="facileItem.facilityTypeId"
                  >
                    <view class="flex items-center gap-[16rpx] pb-[24rpx]">
                      <image
                        :src="`https://hx-mp-res.hitrips.cn/bikecat/facilitieId-${facileItem?.facilityTypeId}.png`"
                        mode="scaleToFill"
                        class="w-[40rpx] h-[40rpx] shrink-0"
                      />
                      <view class="text-[30rpx] leading-[35rpx] hm-medium-500">
                        {{ facileItem.facilityTypeName }}
                      </view>
                    </view>
                    <view class="pl-[56rpx] grid grid-cols-2 text-[26rpx] gap-[20rpx]">
                      <view
                        v-for="facileInfoItem in facileItem.facilityInfoList"
                        :key="facileInfoItem.facilityId"
                        class="flex items-center gap-[4rpx]"
                      >
                        {{ facileInfoItem.facilityName }}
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
              <view class="bg-white px-[24rpx] mb-[16rpx] pb-[20rpx]">
                <view class="text-[38rpx] text-[#222222] leading-[42rpx] hm-bold-2 py-[30rpx]">
                  酒店政策
                </view>
                <view class="flex flex-col gap-[30rpx] text-[#222222]">
                  <!-- 取消政策 -->
                  <view class="flex flex-col gap-[24rpx]">
                    <view class="flex items-center gap-[16rpx]">
                      <image
                        :src="cancelIcon"
                        mode="scaleToFill"
                        class="w-[40rpx] h-[40rpx] shrink-0"
                      />
                      <view
                        class="text-[30rpx] hm-bold-2"
                        :class="
                          props.roomItem?.ratePlans?.[rpIndex]?.prepayCancelRule?.cancelType ===
                            1 ||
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
                          <view
                            class="box-border flex-1 leading-[66rpx] text-center text-[#222222]"
                          >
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
                      v-for="(bookingNoticeFacility, index) in props.roomDetail
                        ?.bookingNoticeFacilities"
                      :key="'bookingNoticeFacilities' + index"
                    >
                      {{ bookingNoticeFacility?.facilityName }}
                    </view>
                  </view>
                  <!-- 入离时间 -->
                  <view class="flex flex-col gap-[24rpx]">
                    <view class="flex items-center gap-[16rpx]">
                      <image
                        src="https://hx-mp-res.hitrips.cn/bikecat/time-notice.png"
                        mode="scaleToFill"
                        class="w-[40rpx] h-[40rpx] shrink-0"
                      />
                      <view class="text-[30rpx] hm-bold-2">入离时间</view>
                    </view>
                    <view class="pl-[56rpx] text-[26rpx]">
                      {{ `入住时间:${props.checkArr[0]}以后，离店时间:${props.checkArr[1]}以前` }}
                    </view>
                  </view>
                  <!-- 儿童及加床 -->
                  <view v-if="props.roomItem?.childPolicy">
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
                      <view class="flex flex-col gap-[24rpx]">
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
                              <view
                                v-for="(item, index) in extraBed"
                                :key="'extraBed' + index"
                                class="flex flex-col"
                              >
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
                          <view class="text-[30rpx] pb-[24rpx] hm-bold-2">儿童早餐</view>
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
                                :key="item.name + index"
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
                  </view>
                </view>
              </view>
            </view>
          </view>
        </scroll-view>
      </view>
    </view>
  </wd-popup>
</template>

<script lang="ts" setup>
import { ref, computed } from 'vue'
import { useHotelFillOrder, useUserStore, useSearchStore } from '@/store'
import { transformRichText } from '@/utils'
import dayjs from 'dayjs'
import type { Room, ELongHotelDetailDTO } from '@/service/hotel/hotel.d'

const props = defineProps<{
  mustReadData?: any
  noPrice?: boolean
  swiperList: string[]
  roomItem: Partial<Room>
  checkArr: string[]
  roomDetail: ELongHotelDetailDTO
}>()

const rpIndex = computed(() => useHotelFillOrder().rpIndex)
const isLogined = computed(() => useUserStore().isLogined ?? false)
const hotelDateRange = computed(() => useSearchStore().hotelDateRange)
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

const show = ref(false)
const currentTab = ref<'mustRead' | 'detail'>('detail')
const current = ref<number>(0)

// 是否可吸烟
const isSmoke = ref(true)

// 展开/收起 更多设施
const moreFacilities = ref(false)
const handleFacilities = () => {
  moreFacilities.value = !moreFacilities.value
}

// 计算晚数
const cacheDayNum = computed(() =>
  dayjs(useSearchStore().hotelDateRange.departureDate).diff(
    dayjs(useSearchStore().hotelDateRange.arrivalDate),
    'day',
  ),
)

// 入住方式
const checkinPolicies = computed(() => {
  return (
    props.mustReadData?.checkinPolicies?.filter((item) => {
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

// 计算晚数
const nightCount = computed(() => {
  return (
    dayjs(hotelDateRange.value.departureDate).diff(
      dayjs(hotelDateRange.value.arrivalDate),
      'day',
    ) || 0
  )
})

// 总房间数
const totalRooms = computed(() => {
  return 1
})

// 夜间价格数量
const nightlyRatesLength = computed(() => {
  return props.roomItem?.ratePlans?.[rpIndex.value]?.nightlyRates?.length || 0
})

// 总价文本
const totalRateText = computed(() => {
  if (!isLogined.value) return '?'
  return props.roomItem?.ratePlans?.[rpIndex.value]?.totalRate || 0
})

// 窗户类型名称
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

// 费用类型名称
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

// 宽带类型名称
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

// 打开弹窗 - 房型详情
const openPop = () => {
  // 检查是否可吸烟
  const { hotelDetail } = useHotelFillOrder()
  hotelDetail?.generalFacilities?.forEach((item) => {
    if (item.facilityId === 221) {
      isSmoke.value = false
    }
  })
  currentTab.value = 'detail'
  show.value = true
}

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

// 打开弹窗 - 订房必读
const openMustRead = () => {
  currentTab.value = 'mustRead'
  show.value = true
}

// 打开取消政策（直接跳到订房必读tab）
const openCancelPolicy = () => {
  currentTab.value = 'mustRead'
  show.value = true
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
// 关闭弹窗
const closePop = () => {
  show.value = false
}
const lookImgList = (imgItem: { index: number; item: string }) => {
  uni.previewImage({
    urls: props.swiperList,
    current: imgItem.index,
  })
}
defineExpose({
  openPop,
  openMustRead,
  openCancelPolicy,
  closePop,
})
</script>

<style lang="scss" scoped>
.custom-indicator {
  height: 48rpx;
  padding: 0 12rpx;
  font-size: 24rpx;
  line-height: 48rpx;
  color: #ffffff;
  background: rgba(0, 0, 0, 0.6);
  border-radius: 45%;
}

.tab-indicator {
  transform: translateX(-50%);
}
</style>
