<template>
  <el-cascader
    ref="cascader"
    :props="{
      label: 'name',
      value: 'code',
      lazy: true,
      lazyLoad: (node, resolve) => lazyLoad(node, resolve),
    }"
    v-model="cascaderVal"
    @change="handleChange"
    clearable
    popper-class="popper-class"
  ></el-cascader>
</template>

<script>
  import { mapActions } from 'vuex';
  import { deepClone } from '@/utils/util';

  export default {
    name: 'Elm-cascader',
    props: {
      value: {
        type: [Array, String],
        default: '',
      },
      level: {
        type: Number,
        default: 3,
      },
    },
    data() {
      return {
        cascaderVal: '',
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async lazyLoad(node, resolve) {
        const arr = ['710000', '810000', '820000', '441900', '442000']; // warning: 港澳台、东莞、中山目前接口没返回相关区数据
        // 通过调用resolve将子节点数据返回，通知组件数据加载完成
        const regionList = await this.getSelectData({
          apiName: 'regionList',
          params: { parentCode: node?.root ? '100000' : node.value },
          format: false,
        }); // 根行政编码传100000
        const list = deepClone(regionList).map((item) => ({
          ...item,
          leaf: item.level >= this.level + 1 || arr.includes(item.code),
        }));
        resolve(list);
      },
      handleChange(value) {
        this.$emit('change', {
          provinceCode: this.level >= 1 ? value[0] : '',
          cityCode: this.level >= 2 ? value[1] : '',
          areaCode: this.level >= 3 ? value[2] : '',
        }).$emit('input', value);
      },
    },
    watch: {
      value: {
        handler(val) {
          this.cascaderVal = [...val];
          this.handleChange([...val]);
        },
        immediate: true,
      },
    },
  };
</script>

<style>
  .popper-class .el-cascader-panel {
    max-height: 50vh !important;
    overflow: scroll;
  }
</style>
