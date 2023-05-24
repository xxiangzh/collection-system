<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" />
</template>

<script>
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          contractStatusList: [],
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
            contractStatus: '',
          },
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋单元/房间号',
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
              label: '签约状态',
              value: 'contractStatus',
              type: 'select',
              list: 'contractStatusList',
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
          ],
        },
      };
    },
    async created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        this.listTypeInfo.collectionOrgList = await useDictionary('COLORG');
        this.listTypeInfo.contractStatusList = await useDictionary('CCTRST');
      },
    },
  };
</script>
