<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProject } from '@/hooks/event/useProject';
  import { parkCollectionTypes, customerStatusList, validStatusList } from '@/enums/commonEnum';
  import { formatTime } from '@/utils/util.js';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          // parkingTypeList: [],
          paywayList: [],
          businessTypeList: parkCollectionTypes,
          approveList: [],
          customerStatusList,
          chargeChannelTypeList: [],
          validStatusList,
        },
        formData: {
          ref: null,
          data: { chargeTimeStart: '', chargeTimeEnd: '', buildingIdList: [], chargeChannelList: [], isValid: true },
          fieldList: [
            // {
            //   label: '收费项',
            //   value: 'productId',
            //   type: 'select',
            //   list: 'parkingTypeList',
            //   hidden: false,
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //   },
            // },
            {
              label: '审核状态',
              value: 'checkStatus',
              type: 'select',
              list: 'approveList',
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
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '业务类型',
              value: 'businessType',
              type: 'select',
              list: 'businessTypeList',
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
              label: '收款时间',
              value: 'chargeTime',
              type: 'date',
              hidden: true,
              event: 'chargeTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
            // {
            //   label: '关键字',
            //   value: 'keyword',
            //   type: 'input',
            //   hidden: true,
            //   el: {
            //     clearable: true,
            //   },
            // },
            {
              label: '车牌号',
              value: 'chargeObjectName', // chargeObjectName 计费对象名称（实际=车牌号）
              type: 'input',
              hidden: true,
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
            {
              label: '支付单号',
              value: 'serialNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            // {
            //   label: '客户状态',
            //   value: 'customerStatus',
            //   type: 'select',
            //   list: 'customerStatusList',
            //   hidden: true,
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //   },
            // },
            {
              label: '交易流水号',
              value: 'externalTradeNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '银行流水号',
              value: 'bankTranNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '缴费入口',
              value: 'chargeChannelList',
              type: 'select',
              list: 'chargeChannelTypeList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                multiple: true,
                'collapse-tags': true,
              },
            },
            {
              label: '作废状态',
              value: 'isValid',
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
              label: '活动编号',
              value: 'activityNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '活动名称',
              value: 'activityName',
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
        console.log(val);
        switch (ev) {
          case 'chargeTime':
            this.formData.data.chargeTimeStart = val ? `${formatTime(val[0], '{y}-{m}-{d}')} 00:00:00` : '';
            this.formData.data.chargeTimeEnd = val ? `${formatTime(val[1], '{y}-{m}-{d}')} 23:59:59` : '';
            break;
          case 'projectId':
            // this.getParkProduct();
            break;
          default:
            break;
        }
      },
      async getParkProduct() {
        this.listTypeInfo.parkingTypeList = await this.getSelectData({
          apiName: 'parkProduct',
          params: {
            projectId: useProject()?.projectId,
          },
          alias: { label: 'name', value: 'id' },
        });
      },
      async init() {
        // this.getParkProduct();
        const [paywayList, approveList, chargeChannelTypeList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('APPRST'),
          useDictionary('CHRCHL'),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, paywayList, approveList, chargeChannelTypeList };
        // 要求将审核中和审核不通过的状态排除（未提供新的字典项）
        this.listTypeInfo.approveList?.APPROVING && Reflect.deleteProperty(this.listTypeInfo.approveList, 'APPROVING');
        this.listTypeInfo.approveList?.REJECTED && Reflect.deleteProperty(this.listTypeInfo.approveList, 'REJECTED');
      },
    },
  };
</script>
