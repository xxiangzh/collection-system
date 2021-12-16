<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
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
              label: '月结月份',
              value: 'closeMonth',
              type: 'date',
              hidden: true,
              el: {
                clearable: true,
                style: { width: '440px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
            {
              label: '审核状态',
              value: 'shareRuleWay',
              type: 'select',
              list: 'shareWayList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
            },
          ],
        },
      };
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'collectionTime':
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
      // async init() {
      //   this.selectList.payingChannelList = await await useDictionary('PAYCHL');
      // },
    },
  };
</script>
