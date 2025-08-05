<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    resetSearchFields
    :initProjectList="false"
  />
</template>

<script>
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          batchStateList: [
            { label: '任务创建', value: 'INIT' },
            { label: '准备重试', value: 'RETRY' },
            { label: '对账中', value: 'ING' },
            { label: '成功', value: 'SUCCESS' },
            { label: '失败', value: 'FAIL' },
          ],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      init() {},
      async handleEvent(ev, val) {
        switch (ev) {
          case 'tranDate':
            this.formData.data.tranDateStart = val ? val[0] : '';
            this.formData.data.tranDateEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
    },
  };
</script>
