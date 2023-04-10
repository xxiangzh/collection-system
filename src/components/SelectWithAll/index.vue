<template>
  <el-select v-model="selectValue" multiple collapse-tags :placeholder="`请选择${label}`" @change="handleSelectChange">
    <el-checkbox
      v-model="checkAll"
      style="padding-left: 20px; margin: 5px 0"
      :indeterminate="indeterminate"
      @change="handleCheckAllChange"
      >全选</el-checkbox
    >
    <el-option v-for="item in optionList" :key="item.value" :label="item.label" :value="item.value" />
  </el-select>
</template>

<script>
  export default {
    name: 'SelectWithAll',
    props: {
      reset: {
        /* 用于监控重置操作 */
      },
      label: {
        type: String,
        default: '',
      },
      optionList: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        selectValue: [],
        checkAll: false,
      };
    },
    computed: {
      // 半选状态
      indeterminate() {
        return this.selectValue?.length !== 0 && this.checkAll === false && this.selectValue?.length !== this.optionList.length;
      },
    },
    watch: {
      reset() {
        this.selectValue = [];
        this.checkAll = false;
      },
    },
    methods: {
      handleSelectChange(val) {
        this.checkAll = this.selectValue?.length === this.optionList.length;
        this.$emit('handleSelectChange', val);
      },
      handleCheckAllChange(val) {
        this.selectValue = val ? this.optionList.map((i) => i.value) : [];
        this.$emit('handleSelectChange', this.selectValue);
      },
    },
  };
</script>

<style></style>
