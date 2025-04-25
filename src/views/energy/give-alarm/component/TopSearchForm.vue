<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="$emit('init')"
  >
  </search-form-prefix>
</template>

<script>
  import { TOP_FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    props: {
      data: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: this.data,
          fieldList: TOP_FIELD_LIST,
        },
      };
    },

    methods: {
      async handleEvent(ev, val) {
        this.$emit('handleEvent', ev, val);
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep {
    .search-form-button {
      .el-button:nth-child(1),
      .el-button:nth-child(2) {
        display: none;
      }
    }
  }
</style>
