<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :projectMultiKey="'projectIds'"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { chargeBusinessTypeList, customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          pickStateTypeList: [
            { label: '已领取', value: 'RECEIVED' },
            { label: '未领取', value: 'UN_RECEIVE' },
          ],
          chargeBusinessTypeList,
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            chargeTime: [],
            pickStateList: [],
            businessTypeList: [],
          },
          fieldList: [
            {
              label: '支付单号',
              value: 'serialNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '收款时间',
              value: 'chargeTime',
              type: 'date',
              event: 'chargeTime',
              hidden: true,
              el: {
                type: 'daterange',
                clearable: true,
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '手机号',
              value: 'mobile',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '领取状态',
              value: 'pickStateList',
              list: 'pickStateTypeList',
              type: 'select',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '业务类型',
              value: 'businessTypeList',
              list: 'chargeBusinessTypeList',
              type: 'select',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '业主名称',
              value: 'ownerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            // {
            //   label: '业主状态',
            //   value: 'ownerStatus',
            //   list: 'customerStatusList',
            //   type: 'select',
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //     filterable: true,
            //   },
            // },
            {
              label: '交易流水号',
              value: 'externalTradeNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '门牌号',
              value: 'streetNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            const [chargeTimeStart, chargeTimeEnd] = val || [];
            this.$set(this.formData.data, 'chargeTimeStart', chargeTimeStart);
            this.$set(this.formData.data, 'chargeTimeEnd', chargeTimeEnd);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
