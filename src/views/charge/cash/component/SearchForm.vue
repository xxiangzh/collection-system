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
    props: {
      checkStatus: {
        type: String,
      },
    },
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
              label: '收款时间',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              event: 'closeMonth',
              el: {
                clearable: true,
                style: { width: '440px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
            // {
            //   label: '审核状态',
            //   value: 'checkStatus',
            //   type: 'select',
            //   list: 'approveList',
            //   hidden: true,
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            // },
          ],
        },
      };
    },
    created() {
      this.init();
    },

    watch: {
      checkStatus: {
        handler(val) {
          this.formData.data.checkStatus = val;
        },
        immediate: true,
      },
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
