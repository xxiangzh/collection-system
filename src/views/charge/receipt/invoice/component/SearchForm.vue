<template>
  <search-form-prefix
    ref="search"
    :list-type-info="listTypeInfo"
    :field-list="formData.fieldList"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '业务单据号',
              value: 'serialNo',
              type: 'input',
              className: 'el-form-label-110',
              el: {
                clearable: true,
              },
            },
            {
              label: '发票号',
              value: 'invoiceNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入计费对象',
              },
            },
            {
              label: '开票日期',
              value: 'createTime',
              type: 'date',
              event: 'createTime',
              hidden: true,
              el: {
                type: 'daterange',
                clearable: true,
                valueFormat: 'yyyy-MM-dd',
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              className: 'el-form-label-110',
              type: 'input',
              hidden: true,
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
          ],
        },
      };
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'createTime':
            if (!val) {
              this.$refs.search.formData.data.issueDateStart = undefined;
              this.$refs.search.formData.data.issueDateEnd = undefined;
            } else {
              const [createStartTime, createEndTime] = val || [];
              this.$refs.search.formData.data.issueDateStart = createStartTime;
              this.$refs.search.formData.data.issueDateEnd = createEndTime;
            }
            break;
          default:
            break;
        }
      },
    },
  };
</script>
