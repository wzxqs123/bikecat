<template>
  <wd-button block @tap="onAdd" size="large">新增报销凭证抬头</wd-button>

  <wd-popup v-model="showPop" custom-style="border-radius:32rpx" position="bottom">
    <view class="pop-bg rounded-[24rpx 24rpx 0 0] pt-[40rpx] px-[30rpx] min-h-[1100rpx] release">
      <view class="text-center text-[36rpx] leading-[50rpx] relative mb-[62rpx]">
        <text class="font-bold">{{ isEdit ? '编辑' : '新增' }}报销凭证抬头</text>
        <view class="absolute top-0 right-0" @tap="showPop = false">
          <wd-img
            width="36rpx"
            height="36rpx"
            src="https://hx-mp-res.hitrips.cn/museum-wechat/close-icon.png"
            mode="aspectFill"
          />
        </view>
      </view>
      <wd-form ref="formRef" :model="form" custom-class="ml-[-30rpx]">
        <wd-cell-group border custom-class="custom-cell-group">
          <wd-cell prop="type" required title-width="150rpx" custom-value-class="cell-left">
            <template #title>
              <view class="flex items-center">
                类型
                <wd-icon
                  name="info-circle"
                  size="18px"
                  custom-class="ml-[6rpx]"
                  color="#C7C7C7"
                  @tap="handleTypeClick"
                ></wd-icon>
              </view>
            </template>
            <view style="text-align: left">
              <view class="flex items-center justify-start gap-[30rpx]">
                <view
                  v-for="item in typeData"
                  :key="item.value"
                  class="border-[1px] text-[26rpx] bg-[transparent] border-[#C7C7C7] border-solid rounded-[10rpx] text-[28rpx] text-[#767675] px-[16rpx] leading-[48rpx] h-[48rpx] box-border"
                  :style="
                    item.value === form.type && {
                      backgroundColor: 'var(--wot-button-primary-bg-color)',
                      color: '#fff',
                      border: 'unset',
                    }
                  "
                  @tap="form.type = item.value"
                >
                  {{ item.name }}
                </view>
              </view>
            </view>
          </wd-cell>
          <view v-if="form.type === InvoiceType.PERSONAL">
            <wd-input
              label="姓名"
              label-width="150rpx"
              :maxlength="40"
              prop="name"
              clearable
              v-model="form.name"
              placeholder="必填 个人名称"
              :rules="[{ required: true, message: '请填写姓名' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
          </view>
          <view v-else>
            <wd-input
              label="抬头"
              label-width="150rpx"
              :maxlength="40"
              prop="name"
              clearable
              v-model="form.name"
              placeholder="必填 公司名称"
              :rules="[{ required: true, message: '请填写抬头' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
            <wd-input
              use-label-slot
              label-width="150rpx"
              :maxlength="40"
              prop="taxNo"
              clearable
              v-model="form.taxNo"
              :placeholder="
                form.type === InvoiceType.ENTERPRISE ? '必填 纳税人识别号' : '选填 单位有则必须填写'
              "
              :rules="
                form.type === InvoiceType.ENTERPRISE
                  ? [{ required: true, message: '请填写抬头' }]
                  : []
              "
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            >
              <template #label>
                <view class="flex items-center">
                  税号
                  <wd-icon
                    name="info-circle"
                    size="18px"
                    custom-class="ml-[6rpx]"
                    color="#C7C7C7"
                    @tap="handleTaxClick"
                  ></wd-icon>
                </view>
              </template>
            </wd-input>
            <wd-cell
              prop="needAddTaxInvoce"
              title="需要增值税专用发票"
              label="请先与公司财务确认是否需要增值税发票"
              custom-class="custom-cell"
            >
              <wd-switch
                v-model="form.needAddTaxInvoce"
                :active-value="1"
                :inactive-value="0"
                size="32rpx"
              />
            </wd-cell>
          </view>
          <view v-if="form.needAddTaxInvoce == 1 && form.type !== InvoiceType.PERSONAL">
            <wd-input
              label="公司地址"
              label-width="150rpx"
              :maxlength="40"
              prop="address"
              clearable
              v-model="form.address"
              placeholder="必填 公司地址"
              :rules="[{ required: true, message: '请填写公司地址' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
            <wd-input
              label="公司电话"
              label-width="150rpx"
              :maxlength="40"
              prop="phone"
              clearable
              v-model="form.phone"
              placeholder="必填 公司电话"
              :rules="[{ required: true, message: '请填写公司电话' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
            <wd-input
              label="银行名称"
              label-width="150rpx"
              :maxlength="40"
              prop="bankName"
              clearable
              v-model="form.bankName"
              placeholder="必填 “如中国银行”"
              :rules="[{ required: true, message: '请填写银行名称' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
            <wd-input
              label="银行账号"
              label-width="150rpx"
              :maxlength="40"
              prop="bankAccount"
              clearable
              v-model="form.bankAccount"
              placeholder="必填"
              :rules="[{ required: true, message: '请填写银行账号' }]"
              placeholderClass="!text-[#999A9F] text-[28rpx]"
            />
          </view>
        </wd-cell-group>
      </wd-form>

      <view class="absolute bottom-0 left-0 w-full px-[30rpx] box-border">
        <view class="flex items-center gap-[30rpx] py-[12rpx]">
          <view class="flex-1" v-if="isEdit">
            <wd-button
              block
              size="large"
              type="info"
              plain
              custom-class="!border-[#C7C7C7] !text-[#767675]"
              @tap="handleDelete"
            >
              <view class="flex items-center">删除</view>
            </wd-button>
          </view>
          <view class="flex-1">
            <wd-button block size="large" @tap="handleSave">
              <view class="flex items-center">保存</view>
            </wd-button>
          </view>
        </view>
        <wd-gap safe-area-bottom height="0"></wd-gap>
      </view>
    </view>

    <wd-message-box selector="wd-message-box-tax">
      <view class="text-[26rpx]">
        <view class="text-left mb-[20rpx]">
          ·纳税人识别号是税务登记证上唯一识别企业 的税号，由15-20位字符组成。
        </view>
        <view class="text-left">
          ·按照国家税务总局公告，资2017年7月1日 起，企业索取的增值税普通发票需填写纳税人
          识别号，不符合规定的发票，不得作为合法税 收凭证。
        </view>
      </view>
    </wd-message-box>
    <wd-message-box selector="wd-message-box-type">
      <view class="text-[26rpx]">
        <view class="text-left text-[#2F2F2F]">·企业</view>
        <view class="text-left mb-[20rpx]">
          在境内注册的企业，必须填写税号;若为境外 注册企业，无税号，请在“个人”中填写。
        </view>
        <view class="text-left text-[#2F2F2F]">·非企业性单位</view>
        <view class="text-left">如有税号，请务必填写。</view>
      </view>
    </wd-message-box>
    <wd-message-box></wd-message-box>
  </wd-popup>
</template>

<script lang="ts" setup>
import { useMessage } from 'wot-design-uni'
import { InvoiceListRes, InvoiceType, AddParams } from '@/service/invoice/invoice.d'
import { deleteInvoice, addInvoice, updateInvoice } from '@/service/invoice/invoice'

const message = useMessage()
const messageType = useMessage('wd-message-box-type')
const messageTax = useMessage('wd-message-box-tax')

const showPop = ref(false)
const isEdit = ref(false)
const formRef = ref()
const form = ref<AddParams>({
  type: InvoiceType.ENTERPRISE,
  name: '',
  taxNo: '',
  address: '',
  phone: '',
  bankName: '',
  bankAccount: '',
  needAddTaxInvoce: 0,
})
const grid = ref({})
const emit = defineEmits<{
  (e: 'refresh'): void
}>()

const handleSave = () => {
  formRef.value.validate().then(({ valid, errors }) => {
    if (valid) {
      if (isEdit.value) {
        updateInvoice(form.value).then((res) => {
          showPop.value = false
          emit('refresh')
        })
      } else {
        addInvoice(form.value).then((res) => {
          showPop.value = false
          emit('refresh')
        })
      }
    }
  })
}

const typeData = readonly([
  {
    name: '企业',
    value: InvoiceType.ENTERPRISE,
  },
  {
    name: '非企业性单位',
    value: InvoiceType.NO_ENTERPRISE,
  },
  {
    name: '个人',
    value: InvoiceType.PERSONAL,
  },
])

const handleTypeClick = () => {
  messageType.alert({
    title: '类型说明',
  })
}

const handleTaxClick = () => {
  messageTax.alert({
    title: '纳税人识别号',
  })
}

const onAdd = () => {
  // 新增
  isEdit.value = false
  showPop.value = true
  form.value = {
    type: InvoiceType.ENTERPRISE,
    name: '',
    taxNo: '',
    address: '',
    phone: '',
    bankName: '',
    bankAccount: '',
    needAddTaxInvoce: 0,
  }
}

const onEdit = (item: InvoiceListRes) => {
  // 编辑

  form.value = item
  // form.value.confirm = item.needAddTaxInvoce == 1
  isEdit.value = true
  showPop.value = true
}

const handleDelete = () => {
  message
    .confirm({
      title: '确定需要删除该报销凭证吗？',
    })
    .then(() => {
      deleteInvoice({ id: form.value.id }).then((res) => {
        showPop.value = false
        emit('refresh')
      })
    })
}

defineExpose({
  onEdit,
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
.pop-bg {
  background: linear-gradient(180deg, #e6fdff 0%, #ffffff 33%);
}
:deep(.custom-cell-group) {
  --wot-color-white: transparent !important;
}
:deep(.custom-cell) {
  .wd-cell__wrapper {
    align-items: center !important;
    .wd-cell__left {
      flex: 1 1 auto !important;
    }
    .wd-cell__right {
      flex: 0 0 100rpx !important;
    }
  }
}

:deep(.is-border:not(:first-child)) {
  // border: 2rpx solid red !important;
  // border-top: 2rpx solid red !important;
  // border-color: red !important;
  border-top: 1px solid #f3f4f8;
  // border-top-width: 2rpx !important;
}
:deep(.wd-cell__label) {
  margin-top: -10rpx;
  color: #999a9f !important;
}
</style>
