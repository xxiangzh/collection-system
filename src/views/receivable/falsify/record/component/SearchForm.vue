<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    ref="search"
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
              label: '调整时间',
              value: 'adjustTime',
              type: 'date',
              event: 'adjustTime',
              el: {
                type: 'daterange',
                'value-format': 'yyyy-MM-dd',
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
            // {
            //   label: '客户状态',
            //   value: 'customerStatus',
            //   type: 'select',
            //   list: 'customerStatusList',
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
              hidden: true,
              list: 'customerStatusList',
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
          case 'adjustTime':
            const [startDate, endDate] = val || [];
            this.$set(this.formData.data, 'startDate', startDate);
            this.$set(this.formData.data, 'endDate', endDate);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
