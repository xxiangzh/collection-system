<!--
 * @Author: wyf
 * @Date: 2022-03-31 10:12:17
 * @LastEditTime: 2022-04-11 18:28:42
 * @LastEditors: Please set LastEditors
 * @Description: el-transfer 和 el-tree 组合的树形穿梭框
-->
<template>
  <div class="el-transfer">
    <transfer-panel
      v-bind="$props"
      ref="leftPanel"
      :data="sourceData"
      :title="titles[0]"
      :default-checked="leftDefaultChecked"
      :placeholder="filterPlaceholder"
      @checked-change="onSourceCheckedChange"
    >
      <slot name="left-footer"></slot>
    </transfer-panel>
    <div class="el-transfer__buttons">
      <el-button
        type="primary"
        :class="['el-transfer__button', hasButtonTexts ? 'is-with-texts' : '']"
        @click.native="addToRight"
        :disabled="leftChecked.length === 0"
      >
        <span v-if="buttonTexts[1] !== undefined">{{ buttonTexts[1] }}</span>
        <i class="el-icon-arrow-right"></i>
      </el-button>
      <el-button
        type="primary"
        :class="['el-transfer__button', hasButtonTexts ? 'is-with-texts' : '']"
        @click.native="addToLeft"
        :disabled="rightChecked.length === 0"
      >
        <i class="el-icon-arrow-left"></i>
        <span v-if="buttonTexts[0] !== undefined">{{ buttonTexts[0] }}</span>
      </el-button>
    </div>
    <transfer-panel
      v-bind="$props"
      ref="rightPanel"
      :data="targetData"
      :title="titles[1]"
      :default-checked="rightDefaultChecked"
      :placeholder="filterPlaceholder"
      @checked-change="onTargetCheckedChange"
    >
      <slot name="right-footer"></slot>
    </transfer-panel>
  </div>
</template>

<script>
  import Emitter from './mixins/emitter';
  import Migrating from './mixins/migrating';
  import TransferPanel from './transfer-panel.vue';
  import { deepClone } from '@/utils/util';

  export default {
    name: 'ElTransfer',

    mixins: [Emitter, Migrating],

    components: {
      TransferPanel,
      // ElButton,
    },

    props: {
      data: {
        type: Array,
        default() {
          return [];
        },
      },
      titles: {
        type: Array,
        default() {
          return [];
        },
      },
      buttonTexts: {
        type: Array,
        default() {
          return [];
        },
      },
      filterPlaceholder: {
        type: String,
        default: '',
      },
      filterMethod: Function,
      leftDefaultChecked: {
        type: Array,
        default() {
          return [];
        },
      },
      rightDefaultChecked: {
        type: Array,
        default() {
          return [];
        },
      },
      renderContent: Function,
      value: {
        type: Array,
        default() {
          return [];
        },
      },
      format: {
        type: Object,
        default() {
          return {};
        },
      },
      filterable: Boolean,
      props: {
        type: Object,
        default() {
          return {
            label: 'label',
            key: 'key',
            disabled: 'disabled',
          };
        },
      },
      targetOrder: {
        type: String,
        default: 'original',
      },
      transformData: Function,
    },

    data() {
      return {
        leftChecked: [],
        rightChecked: [],
        rightHalfChecked: [],
      };
    },

    computed: {
      dataObj() {
        const { key } = this.props;
        // eslint-disable-next-line no-return-assign
        return this.data.reduce((o, cur) => (o[cur[key]] = cur) && o, {});
      },

      sourceData() {
        const data = deepClone(this.data);

        const filterData = (list) => {
          const res = [];
          list.forEach((item) => {
            if (this.value.indexOf(item[this.props.key]) === -1) {
              res.push(item);
            }

            if (item[this.props.children] && item[this.props.children].length > 0) {
              const result = filterData(item[this.props.children]);
              if (result.length > 0) {
                item[this.props.children] = result;
                const find = res.find((i) => i[this.props.key] === item[this.props.key]);
                // const find = res.find((i) => i.key === item.key);

                // res 中没有找到 item，需将 item 加入 res。
                // 避免当选中子元素，父元素未选中的时候出现问题
                if (find === undefined) {
                  res.push(item);
                }
              }
            }
          });
          return res;
        };

        const result = filterData(data);
        this.transformData?.(result, 'source');
        return result;
      },

      targetData() {
        const data = deepClone(this.data);

        const filterData = (list) => {
          const res = [];
          list.forEach((item) => {
            if (this.value.indexOf(item[this.props.key]) > -1) {
              res.push(item);
            }

            if (item[this.props.children] && item[this.props.children].length > 0) {
              const result = filterData(item[this.props.children]);
              if (result.length > 0) {
                item[this.props.children] = result;
                const find = res.find((i) => i[this.props.key] === item[this.props.key]);
                // const find = res.find((i) => i.key === item.key);

                // res 中没有找到 item，需将 item 加入 res。
                // 避免当选中子元素，父元素未选中的时候出现问题
                if (find === undefined) {
                  res.push(item);
                }
              }
            }
          });
          return res;
        };

        const result = filterData(data);
        this.transformData?.(result, 'target');
        return result;
      },

      hasButtonTexts() {
        return this.buttonTexts.length === 2;
      },
    },

    watch: {
      value(val) {
        this.dispatch('ElFormItem', 'el.form.change', val);
      },
    },

    methods: {
      getMigratingConfig() {
        return {
          props: {
            'footer-format': 'footer-format is renamed to format.',
          },
        };
      },

      onSourceCheckedChange(val, movedKeys) {
        this.leftChecked = val;
        if (movedKeys === undefined) return;
        this.$emit('left-check-change', val, movedKeys);
      },

      onTargetCheckedChange(val, movedKeys, halfChecked) {
        this.rightChecked = val;
        this.rightHalfChecked = halfChecked;
        if (movedKeys === undefined) return;
        this.$emit('right-check-change', val, movedKeys);
      },

      addToLeft() {
        const currentValue = this.value.slice();
        const list = this.rightChecked.concat(this.rightHalfChecked);
        list.forEach((item) => {
          const index = currentValue.indexOf(item);
          if (index > -1) {
            currentValue.splice(index, 1);
          }
        });
        this.$emit('input', currentValue);
        this.$emit('change', currentValue, 'left', this.rightChecked);
      },

      addToRight() {
        let currentValue = this.value.slice();
        const itemsToBeMoved = [];
        const findSelectkey = (list) => {
          const { key } = this.props;
          // eslint-disable-next-line
          const itemsToBeMoved = [];

          list.forEach((item) => {
            const itemKey = item[key];
            if (this.leftChecked.indexOf(itemKey) > -1 && this.value.indexOf(itemKey) === -1) {
              itemsToBeMoved.push(itemKey);
            }

            if (item[this.props.children] && item[this.props.children].length > 0) {
              itemsToBeMoved.push(...findSelectkey(item[this.props.children]));
            }
          });
          return itemsToBeMoved;
        };

        itemsToBeMoved.push(...findSelectkey(this.data));

        currentValue = currentValue.concat(itemsToBeMoved);

        this.$emit('input', currentValue);
        this.$emit('change', currentValue, 'right', this.leftChecked);
      },

      clearQuery(which) {
        if (which === 'left') {
          this.$refs.leftPanel.query = '';
        } else if (which === 'right') {
          this.$refs.rightPanel.query = '';
        }
      },
    },
  };
</script>
