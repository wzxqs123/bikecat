<template>
  <view
    class="kw-slider"
    :style="kwSliderStyle"
    @touchstart.prevent.stop="(event) => event.preventDefault()"
    @touchmove.prevent.stop@touchstart.prevent.stop="(event) => event.preventDefault()"
  >
    <view v-if="showLabel" class="kw-slider-label">{{ min }}{{ unit }}</view>
    <view class="kw-slider-bar" :style="bgBarStyle">
      <view class="kai-slider-bar-progress" :style="progressBarStyle"></view>
      <template v-if="range">
        <view
          class="kw-slider-block"
          :class="[{ 'block-box': !customBlock }]"
          :style="minBlockStyle"
          data-index="0"
          @touchstart.prevent.stop="_onBlockTouchStart"
          @touchmove.prevent.stop="_onBlockTouchMove"
          @touchend.prevent.stop="_onBlockTouchEnd"
        >
          <view v-if="showTip" class="relative">
            <view :style="tipStyle" class="kw-slider-tips">{{ bindValue[0] }}{{ unit }}</view>
          </view>
          <slot name="minBlock"></slot>
        </view>
        <view
          class="kw-slider-block"
          :class="[{ 'block-box': !customBlock }]"
          :style="maxBlockStyle"
          data-index="1"
          @touchstart="_onBlockTouchStart"
          @touchmove.prevent.stop="_onBlockTouchMove"
          @touchend="_onBlockTouchEnd"
        >
          <view v-if="showTip" class="relative">
            <view :style="tipStyle" class="kw-slider-tips">
              {{ bindValue[1] == max ? '1000以上' : bindValue[1] }}{{ unit }}
            </view>
          </view>
          <slot name="maxBlock"></slot>
        </view>
      </template>
      <template v-else>
        <view
          class="kw-slider-block"
          :class="[{ 'block-box': !customBlock }]"
          :style="blockStyle"
          data-index="1"
          @touchstart="_onBlockTouchStart"
          @touchmove.prevent.stop="_onBlockTouchMove"
          @touchend="_onBlockTouchEnd"
        >
          <view v-if="showTip" class="relative">
            <view :style="tipStyle" class="kw-slider-tips">{{ bindValue }}{{ unit }}</view>
          </view>
          <slot name="block"></slot>
        </view>
      </template>
    </view>
    <view v-if="showLabel" class="kw-slider-label">{{ max }}{{ unit }}</view>
  </view>
</template>
<script>
const min = 0
const max = 100
const step = 1
export default {
  // #ifdef VUE2
  // 双向绑定模型
  model: {
    prop: 'value',
    event: 'update:value',
  },
  // #endif
  props: {
    // #ifdef VUE2
    // 控制显示与否 双向绑定属性
    value: {
      type: [Array, Number],
      default: () => '',
    },
    // #endif

    // #ifdef VUE3
    // 控制显示与否 双向绑定属性
    modelValue: {
      type: [Array, Number],
      default: () => '',
    },
    // #endif
    //区间进度条高度
    barHeight: {
      type: [Number, String],
      default: 5,
    },
    // 单位
    unit: {
      type: String,
      default: '',
    },
    // 是否区间选择
    range: {
      type: Boolean,
      default: true,
    },
    // 自定义block
    customBlock: {
      type: Boolean,
      default: false,
    },
    //背景条颜色
    backgroundColor: {
      type: String,
      default: '#D3D3D3',
    },
    //已选择的颜色
    activeColor: {
      type: String,
      default: '#3141ff',
    },
    //label颜色
    labelColor: {
      type: String,
      default: '#999',
    },
    //滑块颜色
    blockColor: {
      type: String,
      default: '#fff',
    },
    //值颜色
    tipColor: {
      type: String,
      default: '#333',
    },
    //值背景颜色
    tipBackgroundColor: {
      type: String,
      default: '#fff',
    },
    //值显示位置  top inner bottom
    tipPosition: {
      type: String,
      default: 'top',
    },
    // 是否显示最大值最小值
    showLabel: {
      type: Boolean,
      default: true,
    },
    // 是否显示当前值
    // showTip: {
    //   type: Boolean,
    //   default: true,
    // },
    //最小值
    min: {
      type: Number,
      default: min,
    },
    //最大值
    max: {
      type: Number,
      default: max,
    },
    //步长值
    step: {
      type: Number,
      default: step,
    },
  },
  data() {
    return {
      bindValue: '',
      initWidth: 0,
      startX: 0,
      tempLeft: 0,
      tempRight: 0,
      showTip: false,
    }
  },
  created() {},
  computed: {
    rate() {
      return (this.initWidth || 1) / (this.max - this.min)
    },
    minBlockStyle() {
      const value = this.tempLeft || this.bindValue[0]
      const styArr = [this.initWidth ? `left: ${(value - this.min) * this.rate}px;` : 'left: 0;']
      return styArr.join('')
    },
    maxBlockStyle() {
      const value = this.tempRight || this.bindValue[1]
      const styArr = [this.initWidth ? `left: ${(value - this.min) * this.rate}px;` : 'left: 100%;']
      return styArr.join('')
    },
    blockStyle() {
      const styArr = [
        this.initWidth ? `left: ${(this.bindValue - this.min) * this.rate}px;` : 'left: 100%;',
      ]
      return styArr.join('')
    },
    bgBarStyle() {
      const styArr = [`height: ${this.barHeight}rpx;`]
      return styArr.join('')
    },
    progressBarStyle() {
      if (this.range) {
        let min = this.min
        let max = this.max
        const arr = [...this.bindValue]
        if (this.tempLeft) {
          arr.push(this.tempLeft)
        }
        if (this.tempRight) {
          arr.push(this.tempRight)
        }
        min = Math.min(...arr)
        max = Math.max(...arr)
        const styArr = [
          `left: ${(min - this.min) * this.rate}px;`,
          this.initWidth ? `width: ${(max - min) * this.rate}px;` : 'width: 100%;',
        ]
        return styArr.join('')
      } else {
        const styArr = [
          `left: 0px;`,
          this.initWidth ? `width: ${(this.bindValue - this.min) * this.rate}px;` : 'width: 100%;',
        ]
        return styArr.join('')
      }
    },
    tipStyle() {
      let position = 'top: 50%;'
      switch (this.tipPosition) {
        case 'top':
          position = 'top: -44rpx;'
          break
        case 'bottom':
          position = 'bottom: -44rpx;'
          break
      }
      const styArr = [
        position,
        this.tipPosition === 'inner' ? 'transform: translateY(-50%) translateX(-50%);' : '',
      ]
      return styArr.join('')
    },
    kwSliderStyle() {
      const styArr = [
        this.tipPosition === 'inner' ? '' : `padding-${this.tipPosition}: 40rpx;`,
        `--kw-slider-tip-arrow-top-show: ${this.tipPosition === 'bottom' ? 'block:' : 'none'};`,
        `--kw-slider-tip-arrow-bottom-show: ${this.tipPosition === 'top' ? 'block:' : 'none'};`,
        `--kw-slider-bar-height: ${this.barHeight}rpx;`,
        `--kw-slider-label-color: ${this.labelColor};`,
        `--kw-slider-block-color: ${this.blockColor};`,
        `--kw-slider-tip-background-color: ${this.tipPosition === 'inner' ? 'tranparent' : this.tipBackgroundColor};`,
        `--kw-slider-tip-color: ${this.tipColor};`,
        `--kw-slider-bar-background-color: ${this.backgroundColor};`,
        `--kw-slider-bar-active-color: ${this.activeColor};`,
      ]
      return styArr.join('')
    },
  },
  updated() {
    this.getInitWidth()
  },
  mounted() {
    this.getInitWidth()
  },
  watch: {
    // #ifdef VUE2
    value: {
      handler(newVal) {
        this.getInitValue(newVal)
      },
      deep: true,
      immediate: true,
    },
    // #endif
    // #ifdef VUE3
    modelValue: {
      handler(newVal) {
        this.getInitValue(newVal)
      },
      deep: true,
      immediate: true,
    },
    // #endif
  },
  methods: {
    updateValue() {
      const value = this.bindValue

      // 正常双向绑定
      // #ifdef VUE2
      this.$emit('update:value', value)
      // #endif
      // #ifdef VUE3
      this.$emit('update:modelValue', value)
      // #endif
      // input兼容小程序
      this.$emit('input', value)
      this.$emit('change', value)
    },
    getInitValue(newVal) {
      if (newVal && typeof newVal === 'object') {
        this.bindValue = JSON.parse(JSON.stringify(newVal))
        this.tempLeft = this.bindValue[0]
        this.tempRight = this.bindValue[1]
      } else {
        this.bindValue = newVal
      }
    },
    _onBlockTouchStart: function (e) {
      // 避免某些时候渲染后宽度为0而出错
      if (!this.initWidth) {
        this.getInitWidth()
      }
      let changedTouche = e.changedTouches[0]
      this.startX = changedTouche.clientX
      this.showTip = true
    },
    _onBlockTouchMove: function (e) {
      let changedTouche = e.changedTouches[0]
      const index = e.currentTarget.dataset.index
      const deltaX = changedTouche.clientX - this.startX || 0
      let deltaValue = parseInt(deltaX / this.rate)

      if (deltaValue >= this.step || deltaValue <= -this.step) {
        deltaValue = parseInt(deltaValue / this.step) * this.step

        this.updateValues(deltaValue, index)
        this.startX = changedTouche.clientX
      }
    },
    _onBlockTouchEnd: function (e) {
      this.startX = 0
      if (this.range) {
        if (this.bindValue[1] <= this.bindValue[0] || this.bindValue[0] >= this.bindValue[1]) {
          this.bindValue.sort((a, b) => a - b)
        }
      }
      this.showTip = false
      //   setTimeout(() => {
      this.updateValue()
      //   }, 0)
    },
    updateValues(value, index) {
      if (this.range) {
        this.bindValue[index] += value
        if (this.bindValue[index] >= this.max) {
          this.bindValue[index] = this.max
        }
        if (this.bindValue[index] <= this.min) {
          this.bindValue[index] = this.min
        }
        if (this.bindValue[0] == this.bindValue[1]) {
          if (index == 0) {
            this.tempLeft =
              this.bindValue[0] == this.max
                ? (this.bindValue[0] = this.max - this.step)
                : this.bindValue[0]
            this.tempRight = this.bindValue[1] =
              this.bindValue[1] + this.step > this.max ? this.max : this.bindValue[1] + this.step
          } else {
            this.tempLeft = this.bindValue[0] =
              this.bindValue[0] - this.step > 0 ? this.bindValue[0] - this.step : 0
            this.tempRight =
              this.bindValue[1] == 0 ? (this.bindValue[1] = this.step) : this.bindValue[1]
          }
        } else {
          this.tempLeft = this.bindValue[0]
          this.tempRight = this.bindValue[1]
        }
      } else {
        this.bindValue += value
        if (this.bindValue >= this.max) {
          this.bindValue = this.max
        }
        if (this.bindValue <= this.min) {
          this.bindValue = this.min
        }
      }

      this.$emit('changing', this.bindValue)
    },
    getInitWidth() {
      uni
        .createSelectorQuery()
        .in(this)
        .select('.kw-slider-bar')
        .fields(
          {
            size: true,
          },
          (data) => {
            if (data.width) {
              this.initWidth = data.width
            }
          },
        )
        .exec()
    },
  },
}
</script>

<style lang="scss" scoped>
$kw-slider-height: 80rpx !default;
$kw-slider-bar-height: var(--kw-slider-bar-height, 4rpx) !default;
$kw-color-dark-grey: var(--kw-slider-bar-background-color, #d3d3d3) !default;
$kw-color-active: var(--kw-slider-bar-active-color, #3141ff) !default;
$kw-slider-tip-background-color: var(--kw-slider-tip-background-color, #fff) !default;
$kw-slider-tip-color: var(--kw-slider-tip-color, #333) !default;
$kw-slider-block-color: var(--kw-slider-block-color, #fff) !default;
$kw-label-color: var(--kw-slider-label-color, #999) !default;

.kw-slider {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  width: 100%;
  height: $kw-slider-height;
}

.kw-slider-bar {
  position: relative;
  width: 100%;
  height: $kw-slider-bar-height;
  margin: 0 30rpx;
  background-color: $kw-color-dark-grey;
}

.kai-slider-bar-progress {
  position: absolute;
  height: 100%;
  background-color: $kw-color-active;
}

.kw-slider-label {
  font-size: 24rpx;
  color: $kw-label-color;
  text-align: center;
}

.kw-slider-block {
  position: absolute;
  top: 50%;
  left: 0;
  padding: 50rpx;
  // background: red;
  transform: translateY(-50%) translateX(-50%);
  &.block-box {
    width: 40rpx;
    height: 40rpx;
    background-color: $kw-slider-block-color;
    border-radius: 50%;
  }

  .kw-slider-tips {
    position: absolute;
    left: 50%;
    padding: 5rpx 20rpx;
    font-size: 22rpx;
    line-height: 1;
    color: $kw-slider-tip-color;
    white-space: nowrap;
    /* top: -40rpx; */
    background-color: $kw-slider-tip-background-color;
    border-radius: 10rpx;
    transform: translateX(-50%);
    // &::before {
    //   position: absolute;
    //   top: -4px;
    //   left: 50%;
    //   display: var(--kw-slider-tip-arrow-top-show);
    //   width: 0;
    //   height: 0;
    //   content: '';
    //   border-top: 0;
    //   border-right: 6px solid transparent;
    //   border-bottom: 5px solid $kw-slider-tip-background-color;
    //   border-left: 6px solid transparent;
    //   transform: translateX(-50%);
    // }

    &::after {
      position: absolute;
      bottom: -4px;
      left: 50%;
      display: var(--kw-slider-tip-arrow-bottom-show);
      //   width: 0;
      height: 0;
      //   padding: 0rpx 20rpx;
      content: '';
      border-top: 5px solid $kw-slider-tip-background-color;
      border-right: 6px solid transparent;
      border-bottom: 0;
      border-left: 6px solid transparent;
      transform: translateX(-50%);
    }
  }
}
</style>
