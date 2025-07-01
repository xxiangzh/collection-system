<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    projectMultiKey="projectIdList"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';
  import { formatTime } from '@/utils/util.js';
  import { reconChannelList, reconResultList, reconStateList } from '../../result/constant/enums';

  export default {
    name: 'SearchForm',
    data() {
      const date = new Date();
      const tranTimeEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      date.setMonth(date.getMonth() - 1);
      // 提前30天
      const tranTimeStart = formatTime(date, '{y}-{m}-{d} 00:00:00');
      return {
        listTypeInfo: { reconChannelList, reconResultList, reconStateList },
        formData: {
          ref: null,
          data: {
            tranTime: [tranTimeStart, tranTimeEnd],
            tranTimeStart,
            tranTimeEnd,
          },
          fieldList: FIELD_LIST,
        },
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        const [paywayList] = await Promise.all([
          this.getSelectData({
            apiName: 'paywayList',
            alias: { label: 'name', value: 'code' },
          }),
        ]);
        this.listTypeInfo = {
          ...this.listTypeInfo,
          payWayList: paywayList,
        };
      },
      async handleEvent(ev, val) {
        switch (ev) {
          case 'tranTime':
            this.formData.data.tranTimeStart = val ? val[0] : '';
            this.formData.data.tranTimeEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
    },
  };
</script>
