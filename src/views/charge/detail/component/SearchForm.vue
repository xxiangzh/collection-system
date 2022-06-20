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
          payingChannelList: [],
          approveList: [],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '收款时间',
              value: 'chargeTime',
              type: 'date',
              hidden: true,
              event: 'chargeTime',
              el: {
                clearable: true,
                style: { width: '400px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
            {
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'month',
                valueFormat: 'yyyy-MM',
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入计费对象',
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
              el: {
                clearable: true,
              },
            },
            {
              label: '付款方式',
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
              label: '收款类型',
              value: 'businessCode',
              type: 'select',
              list: 'collectList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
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
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            // if (!val) {
            //   this.$set(this.formData.data, 'chargeTimeStart', undefined);
            //   this.$set(this.formData.data, 'chargeTimeEnd', undefined);
            //   return;
            // }
            // this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            // this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            if (!val) {
              this.$refs.search.formData.data.chargeTimeStart = undefined;
              this.$refs.search.formData.data.chargeTimeEnd = undefined;
            } else {
              // const [createStartTime, createEndTime] = val || [];
              this.$refs.search.formData.data.chargeTimeStart = val[0];
              this.$refs.search.formData.data.chargeTimeEnd = val[1];
            }
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.payingChannelList = await useDictionary('PAYCHL');
        this.listTypeInfo.collectList = await useDictionary('CHBZCD');
        this.listTypeInfo.approveList = await useDictionary('APPRST');
        // 要求将审核中和审核不通过的状态排除（未提供新的字典项）
        this.listTypeInfo.approveList?.APPROVING && Reflect.deleteProperty(this.listTypeInfo.approveList, 'APPROVING');
        this.listTypeInfo.approveList?.REJECTED && Reflect.deleteProperty(this.listTypeInfo.approveList, 'REJECTED');
      },
    },
  };
</script>
