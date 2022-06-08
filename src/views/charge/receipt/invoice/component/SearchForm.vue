<template>
  <search-form-prefix labelWidth="90px" :field-list="formData.fieldList" :data="formData.data" @handleEvent="handleEvent" />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '业务单据号',
              value: 'serialNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '发票号',
              value: 'invoiceNo ',
              type: 'input',
              hidden: true,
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
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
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
            const [createStartTime, createEndTime] = val || [];
            this.$set(this.formData.data, 'issueDateStart', createStartTime);
            this.$set(this.formData.data, 'issueDateEnd', createEndTime);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
