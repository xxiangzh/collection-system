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

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          feeList: [],
        },
        formData: {
          ref: null,
          data: {
            buildingId: '',
            roomNo: '',
            customerName: '',
            ownerName: '',
          },
          fieldList: [
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入客户名称或手机号',
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingId',
              type: 'select',
              list: 'buildingsList',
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
              label: '收费对象',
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
          ],
        },
      };
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.getBuildingsList(useProject().projectId);
        this.getFeeList(useProject().projectId);
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.getBuildingsList(val);
            this.getFeeList(val);
            break;
          default:
            break;
        }
      },
      async getBuildingsList(val) {
        this.listTypeInfo.buildingsList = await this.getSelectData({
          apiName: 'buildingsList',
          params: { projectId: val },
          alias: { label: ['name', 'unitName'], value: 'id' },
        });
        this.$refs.search.formData.data.buildingId = '';
      },
      async getFeeList(val) {
        this.listTypeInfo.feeList = await this.getSelectData({
          apiName: 'feeList',
          params: { projectId: val, queryIsRelation: true },
        }); // queryIsRelation 为true表示只查已关联的收费项
      },
    },
  };
</script>
