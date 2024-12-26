<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @init="init"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { RECEIPT_STATUS } from '../constant/index';
  import { useProject } from '@/hooks/event/useProject';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          receiptList: RECEIPT_STATUS,
          buildingsList: [],
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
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
              label: '收据号',
              value: 'no',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '生成时间',
              value: 'createTime',
              type: 'date',
              event: 'createTime',
              hidden: true,
              el: {
                type: 'daterange',
                clearable: true,
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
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
              label: '收据状态',
              value: 'isEnabled',
              type: 'select',
              list: 'receiptList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                filtable: true,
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
          case 'createTime':
            const [createStartTime, createEndTime] = val || [];
            this.$set(this.formData.data, 'createStartTime', createStartTime);
            this.$set(this.formData.data, 'createEndTime', createEndTime);
            break;
          case 'projectId':
            this.getSelect(val);
            break;
          default:
            break;
        }
      },
      async init() {
        this.getSelect(useProject().projectId);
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
    },
  };
</script>
