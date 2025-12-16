<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
    @reset="
      () => {
        reset++;
      }
    "
  >
    <template v-slot:form-payWayList>
      <SelectWithAll
        :reset="reset"
        :label="formData.fieldList.find((i) => i.value === 'payWayList').label"
        :optionList="Object.values(listTypeInfo.paywayList)"
        @handleSelectChange="
          (val) => {
            formData.data.payWayList = val;
          }
        "
      />
    </template>

    <template v-slot:form-businessTypeList>
      <SelectWithAll
        :reset="reset"
        :label="formData.fieldList.find((i) => i.value === 'businessTypeList').label"
        :optionList="Object.values(listTypeInfo.collectList)"
        @handleSelectChange="
          (val) => {
            formData.data.businessTypeList = val;
          }
        "
      />
    </template>
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { collectionTypes, customerStatusList, validStatusList } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';
  import SelectWithAll from '@/components/SelectWithAll/index.vue';

  export default {
    name: 'SearchForm',
    components: { SelectWithAll },
    data() {
      return {
        reset: 0, // 用于监控重置操作
        listTypeInfo: {
          paywayList: [],
          approveList: [],
          collectList: collectionTypes,
          validStatusList,
          customerStatusList,
          buildingsList: [],
          chargeChannelTypeList: [],
        },
        formData: {
          ref: null,
          data: {
            payWayList: [],
            businessTypeList: [],
            buildingIdList: [],
            serialNo: this.$route.query.serialNo ?? '',
            chargeChannelList: [],
            isValid: true,
          },
          fieldList: [
            {
              label: '楼栋单元',
              value: 'buildingIdList',
              type: 'select',
              list: 'buildingsList',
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
              label: '支付单号',
              value: 'serialNo',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入支付单号',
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
            //   label: '月结月份',
            //   value: 'closeMonth',
            //   type: 'date',
            //   hidden: true,
            //   el: {
            //     clearable: true,
            //     type: 'month',
            //     valueFormat: 'yyyy-MM',
            //   },
            // },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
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
              value: 'payWayList',
              type: 'slot',
              slotName: 'form-payWayList',
              hidden: true,
            },
            {
              label: '业务类型',
              value: 'businessTypeList',
              type: 'slot',
              slotName: 'form-businessTypeList',
              hidden: true,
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
              label: '客户名称',
              value: 'customerName',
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
              label: '业主名称',
              value: 'ownerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业主状态',
              value: 'ownerStatus',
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
              label: '门牌号',
              value: 'streetNo',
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
          case 'projectId':
            this.getSelect(val);
            break;
          default:
            break;
        }
      },
      // 获取下拉框数据
      async getSelect(projectId) {
        const [buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          buildingIdList: [],
        };
      },
      async init() {
        const [paywayList, approveList, chargeChannelTypeList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
          useDictionary('APPRST'),
          useDictionary('CHRCHL'),
          this.getSelect(useProject().projectId),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, paywayList, approveList, chargeChannelTypeList };
        // 要求将审核中和审核不通过的状态排除（未提供新的字典项）
        this.listTypeInfo.approveList?.APPROVING && Reflect.deleteProperty(this.listTypeInfo.approveList, 'APPROVING');
        this.listTypeInfo.approveList?.REJECTED && Reflect.deleteProperty(this.listTypeInfo.approveList, 'REJECTED');
      },
      searchFun(val) {
        this.$refs.search.handleClick('search', val);
      },
    },
  };
</script>
