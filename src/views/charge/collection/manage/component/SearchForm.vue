<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { customerStatusList } from '@/enums/commonEnum';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          collectionStatusList: [],
          collectionOrgList: [],
          customerStatusList,
          buildingsList: [],
          payChannelList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
            collectionStatus: '',
            collectionOrg: '',
            collectionMonth: '',
            contractStatus: 'SIGNED',
            buildingIdList: [],
            payChannelList: [],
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
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '托收日期',
              value: 'chargeTimeArr',
              event: 'chargeTimeArr',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                'start-placeholder': '开始日期',
                'end-placeholder': '结束日期',
              },
            },
            {
              label: '托收状态',
              value: 'collectionStatus',
              type: 'select',
              list: 'collectionStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filterable: true,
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
            // {
            //   label: '托收机构',
            //   value: 'collectionOrg',
            //   type: 'select',
            //   list: 'collectionOrgList',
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
              label: '门牌号',
              value: 'streetNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '托收机构',
              value: 'payChannelList',
              type: 'select',
              list: 'payChannelList',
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
          ],
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const [collectionStatusList] = await Promise.all([useDictionary('CLLTST'), this.getSelect(useProject().projectId)]);
        const collectionOrgList = await useDictionary('COLORG');
        // 支付机构 = COL_ + 托收机构
        const payChannelList = Object.keys(collectionOrgList).reduce((res, key) => {
          res[`COL_${key}`] = {
            ...collectionOrgList[key],
            value: `COL_${key}`,
          };
          return res;
        }, {});
        this.listTypeInfo = { ...this.listTypeInfo, collectionStatusList, collectionOrgList, payChannelList };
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
      handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSelect(val);
            break;
          case 'chargeTimeArr':
            this.formData.data.chargeTimeStart = val?.[0];
            this.formData.data.chargeTimeEnd = val?.[1];
            break;
          default:
            break;
        }
      },
      getFormData() {
        return this.formData.data;
      },
    },
  };
</script>
