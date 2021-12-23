<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '收费对象',
              value: 'chargeObjectName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
                placeholder: '请输入收费对象',
              },
            },
            {
              label: '收款时间',
              value: 'chargeTime',
              type: 'date',
              event: 'chargeTime',
              hidden: true,
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
            {
              label: '付款方式',
              value: 'payChannel',
              type: 'select',
              hidden: true,
              list: 'payingChannelList',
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
      this.$set(this.listTypeInfo, 'payingChannelList', await useDictionary('PAYCHL'));
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            const [chargeTimeStart, chargeTimeEnd] = val || [];
            this.$set(this.formData.data, 'chargeTimeStart', chargeTimeStart);
            this.$set(this.formData.data, 'chargeTimeEnd', chargeTimeEnd);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
