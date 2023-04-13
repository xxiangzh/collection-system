<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { collectionTypes, customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          paywayList: [],
          approveList: [],
          collectList: collectionTypes,
          validStatusList: {
            VALID: {
              label: '未作废',
              value: 'VALID',
            },
            INVALID: {
              label: '已作废',
              value: 'INVALID',
            },
          },
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '收款时间',
              value: 'chargeTime',
              type: 'date',
              event: 'chargeTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
            {
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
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
              value: 'payWay',
              type: 'select',
              list: 'paywayList',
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
              value: 'businessType',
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
            {
              label: '作废状态',
              value: 'validStatus',
              type: 'select',
              list: 'validStatusList',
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
              label: '客户状态',
              value: 'customerStatus',
              type: 'select',
              list: 'customerStatusList',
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
              label: '客户名称',
              value: 'customerName',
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
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            if (!val) {
              this.$refs.search.formData.data.chargeTimeStart = undefined;
              this.$refs.search.formData.data.chargeTimeEnd = undefined;
            } else {
              this.$refs.search.formData.data.chargeTimeStart = val[0];
              this.$refs.search.formData.data.chargeTimeEnd = val[1];
            }
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.paywayList = await this.getSelectData({
          apiName: 'paywayList',
          alias: { label: 'name', value: 'code' },
        });
        this.listTypeInfo.approveList = await useDictionary('APPRST');
        // 要求将审核中和审核不通过的状态排除（未提供新的字典项）
        this.listTypeInfo.approveList?.APPROVING && Reflect.deleteProperty(this.listTypeInfo.approveList, 'APPROVING');
        this.listTypeInfo.approveList?.REJECTED && Reflect.deleteProperty(this.listTypeInfo.approveList, 'REJECTED');
      },
    },
  };
</script>
