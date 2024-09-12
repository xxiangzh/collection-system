<template>
  <el-cascader
    v-model="tempValue"
    :options="tempOptions"
    :props="props"
    v-bind="$attrs"
    @change="handleChange"
    :popper-class="`${popperClass} cascader-popper-select-all`"
    :class="{ 'selected-all': tempValue.includes('全选') }"
  ></el-cascader>
</template>

<script>
  export default {
    props: {
      value: Array,
      options: Array,
      props: Object,
      popperClass: String,
    },
    data() {
      return {
        oldValue: [],
        defaultProps: {
          label: 'label',
          value: 'value',
          children: 'children',
        },
      };
    },
    watch: {
      value: {
        handler(val) {
          this.oldValue = this.getTempValue(val);
        },
        immediate: true,
      },
    },
    computed: {
      tempValue: {
        get() {
          return this.getTempValue(this.value);
        },
        set(val) {
          const isOldSelectAll = this.oldValue.includes('全选');
          const isSelectAll = val.includes('全选');
          console.log(isOldSelectAll, isSelectAll);
          if (isOldSelectAll === isSelectAll) {
            this.$emit(
              'input',
              val.filter((item) => item !== '全选')
            );
          } else if (!isOldSelectAll) {
            this.$emit('input', this.allValue);
          } else {
            this.$emit('input', []);
          }
        },
      },
      tempOptions() {
        const { label, value } = this.props ?? this.defaultProps;
        return (
          this.options.length > 0
            ? [
                {
                  [label]: '全选',
                  [value]: '全选',
                },
              ]
            : []
        ).concat(this.options);
      },
      allValue() {
        const { value, children } = this.props ?? this.defaultProps;
        const res = [];
        function getValues(arr) {
          arr.forEach((obj) => {
            if (!obj[children]?.length) {
              return res.push(obj[value]);
            }
            getValues(obj[children]);
          });
        }
        getValues(this.options);
        return res;
      },
    },
    methods: {
      getTempValue(val) {
        return [...val].concat(val.length === this.allValue.length && val.length > 0 ? ['全选'] : []);
      },
      handleChange(val) {
        this.$emit('change', val);
      },
    },
  };
</script>

<style lang="scss">
  .cascader-popper-select-all {
    .el-cascader-menu:first-of-type .el-cascader-node:first-child {
      padding: 0 10px;
      justify-content: flex-end;
      .el-cascader-node__label {
        flex: unset;
      }
    }
  }
  .selected-all .el-cascader__tags .el-tag:first-child {
    display: none;
  }
</style>
