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
              label: '客户状态',
              value: 'customerStatus',
              type: 'select',
              list: 'customerStatusList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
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
