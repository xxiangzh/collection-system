<template>
  <el-cascader
    ref="cascader"
    :props="{
      label: 'name',
      value: 'code',
      lazy: true,
      lazyLoad: (node, resolve) => lazyLoad(node, resolve),
    }"
    :value="value"
    @change="handleChange"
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
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async lazyLoad(node, resolve) {
        const arr = ['710000', '810000', '820000', '441900', '442000']; // warning: 港澳台、东莞、中山目前接口没返回相关区数据
        // 通过调用resolve将子节点数据返回，通知组件数据加载完成
        setTimeout(async () => {
          const regionList = await this.getSelectData({
            apiName: 'regionList',
            format: false,
            params: { parentCode: node?.root ? '100000' : node.value },
          }); // 根行政编码传100000
          if (regionList?.length) {
            const list = deepClone(regionList).map((item) => ({
              ...item,
              leaf: item.level >= 4 || arr.includes(item.code),
            }));
            resolve(list);
          }
        }, 50);
      },
      handleChange(value) {
        this.$emit('change', {
          provinceCode: value[0],
          cityCode: value[1],
          areaCode: value[2],
        }).$emit('input', value);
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
