<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @handleResult="handleResult"
    @init="init"
    ref="search"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { fetch } from '../service/interactors';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          customerStatusList,
          buildingsList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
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
              value: 'chargeObjectName',
              type: 'input',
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
            // {
            //   label: '业主状态',
            //   value: 'ownerStatus',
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
          ],
        },
      };
    },
    methods: {
      async init() {
        await this.getSelect(useProject().projectId);
        this.handleResult();
      },
      ...mapActions('selects', ['getSelectData']),
      async handleResult() {
        const isBeforehandRec = await fetch({ projectId: this.$refs.search.formData.data.projectId }, 'isCurrentMonthClosed');
        this.$emit('update:isBeforehandRec', isBeforehandRec);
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
