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

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          feeList: [],
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            roomNo: '',
            customerName: '',
            ownerName: '',
            customerStatus: '',
          },
          fieldList: [
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入客户名称',
              },
            },
            {
              label: '计费对象',
              value: 'roomNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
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
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                type: 'month',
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
          ],
        },
      };
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getFeeList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getFeeList(val);
            break;
          default:
            break;
        }
      },
      async getFeeList(val) {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'productList',
          params: { projectId: val },
        });
      },
    },
  };
</script>
