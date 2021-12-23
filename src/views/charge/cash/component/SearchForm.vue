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
        listTypeInfo: {
          approveList: [],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              event: 'closeMonth',
              el: {
                clearable: true,
                style: { width: '440px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
            {
              label: '审核状态',
              value: 'checkStatus',
              type: 'select',
              list: 'approveList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
          ],
        },
      };
    },
    created() {
      this.init();
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'closeMonth':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.approveList = await useDictionary('APPRST');
      },
    },
  };
</script>
