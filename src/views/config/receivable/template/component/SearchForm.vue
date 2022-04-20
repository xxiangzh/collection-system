<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initProjectId="true"
    :resetSearchFields="true"
    @handleEvent="handleEvent"
  >
  </search-form-prefix>
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { TEMPLATE_TYPE_LIST } from '../constant/fields.jsx';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          templateTypeList: TEMPLATE_TYPE_LIST,
          statusList: [
            {
              label: '启用',
              value: true,
            },
            {
              label: '未启用',
              value: false,
            },
          ],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '启用状态',
              value: 'status',
              type: 'select',
              list: 'statusList',
              // hidden: true,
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
              value: 'type',
              type: 'select',
              list: 'templateTypeList',
              // hidden: true,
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
              value: 'name',
              type: 'input',
              // hidden: true,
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
