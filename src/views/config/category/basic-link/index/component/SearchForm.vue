<template>
  <search-form-prefix
    ref="search"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initSearch="false"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchFormPrefix from '@/components/SearchFormPrefix/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { customerStatusList, OR, customerTypeList } from '@/enums/commonEnum';
  import { relationTypes } from '../constant/enums';

  export default {
    name: 'SearchFormPrefix',
    components: {
      SearchFormPrefix,
    },
    data() {
      return {
        listTypeInfo: {
          linkObjectList: [],
          customerStatusList,
          orList: OR,
          relationTypes,
          customerTypeList,
        },
        formData: {
          ref: null,
          data: {
            chargeObjectType: '',
            customerName: '',
            chargeObjectNo: '',
          },
          fieldList: [
            {
              label: '计费对象类型',
              value: 'chargeObjectType',
              type: 'select',
              list: 'linkObjectList',
              className: 'el-form-label-110',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectNo',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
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
            {
              label: '客户类型',
              value: 'customerType',
              type: 'select',
              list: 'customerTypeList',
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
              label: '是否计费客户',
              value: 'isCustomer',
              type: 'select',
              list: 'orList',
              className: 'el-form-label-110',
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
              label: '关联类型',
              value: 'relationType',
              type: 'select',
              list: 'relationTypes',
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
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // TODO: 关联对象数据字段只要经营房屋/规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = chargeObjectList;
      },
      getFormData() {
        return this.formData.data;
      },
    },
  };
</script>
