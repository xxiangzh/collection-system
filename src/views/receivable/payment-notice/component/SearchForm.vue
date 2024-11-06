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
  import { useProject } from '@/hooks/event/useProject';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    components: {},
    data() {
      return {
        listTypeInfo: {
          buildingsList: [],
          generateTypeList: [
            {
              label: '手动生成',
              value: 'MANUAL',
            },
            {
              label: '自动生成',
              value: 'AUTO',
            },
          ],
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            buildingIdList: [],
          },
          fieldList: [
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
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              el: {
                clearable: true,
                type: 'month',
                'value-format': 'yyyy-MM',
              },
            },
            {
              label: '楼栋单元',
              value: 'buildingIdList',
              type: 'select',
              list: 'buildingsList',
              hidden: true,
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
              label: '生成方式',
              value: 'generateMode',
              type: 'select',
              list: 'generateTypeList',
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
      async init() {
        this.getSelect(useProject().projectId);
      },
      async handleEvent(ev, value) {
        switch (ev) {
          case 'projectId':
            this.getSelect(value);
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
    },
  };
</script>
