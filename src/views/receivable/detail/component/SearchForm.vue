<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @init="init"
    @handleEvent="handleEvent"
    ref="search"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { customerStatusList } from '@/enums/commonEnum';
  import { dataSourceTypeList } from '../constant/enums.js';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          feeList: [],
          customerStatusList,
          buildingsList: [],
          dataSourceTypeList,
        },
        formData: {
          ref: null,
          data: {
            roomNo: '',
            customerName: '',
            ownerName: '',
            customerStatus: '',
            buildingIdList: [],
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
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonthRange',
              type: 'date',
              hidden: true,
              event: 'receivableMonthRange',
              el: {
                clearable: true,
                type: 'monthrange',
                'value-format': 'yyyy-MM',
              },
            },
            {
              label: '收费项',
              value: 'productId',
              type: 'select',
              list: 'feeList',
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
                placeholder: '请输入客户名称',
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
              label: '来源',
              value: 'dataSource',
              type: 'select',
              list: 'dataSourceTypeList',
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

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getSelect(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getSelect(val);
            break;
          case 'receivableMonthRange':
            this.formData.data.receivableMonthBegin = val ? val[0] : '';
            this.formData.data.receivableMonthEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
      // 获取下拉框数据
      async getSelect(projectId) {
        const [feeList, buildingsList] = await Promise.all([
          this.getSelectData({
            apiName: 'productList',
            params: { projectId },
          }),
          this.getSelectData({
            apiName: 'buildingsList',
            params: { projectId },
          }),
        ]);
        this.listTypeInfo = { ...this.listTypeInfo, feeList, buildingsList };
        // 重置参数
        this.formData.data = {
          ...this.formData.data,
          productId: '',
          buildingIdList: [],
        };
      },
    },
  };
</script>
