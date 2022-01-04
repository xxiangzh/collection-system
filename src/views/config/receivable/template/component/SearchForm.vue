<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '启用状态',
              value: 'checkStatus',
              type: 'select',
              list: 'approveList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '模板类型',
              value: 'payChannel',
              type: 'select',
              list: 'payingChannelList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '模板名称',
              value: 'payChannel',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      handleEvent() {},
      async init() {
        this.listTypeInfo.payingChannelList = await useDictionary('PAYCHL');
        this.listTypeInfo.approveList = await useDictionary('APPRST');
      },
    },
  };
</script>
