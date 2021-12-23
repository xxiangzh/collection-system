<template>
  <search-form-prefix
    labelWidth="90px"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { RECEIPT_STATUS } from '../constant/index';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          receiptList: RECEIPT_STATUS,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '收据号',
              value: 'no',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业务单据号',
              value: 'businessNo',
              type: 'input',
              hidden: true,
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
          ],
        },
      };
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'createTime':
            this.$set(this.formData.data, 'createdTimeStart', val[0]);
            this.$set(this.formData.data, 'createdTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
