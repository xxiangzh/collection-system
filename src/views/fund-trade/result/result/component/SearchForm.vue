<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    resetSearchFields
    :initProjectList="false"
  />
</template>

<script>
  import { FIELD_LIST } from '../constant/searchFields';
  import { formatTime } from '@/utils/util.js';
  import { reconChannelList } from '../constant/enums';

  export default {
    name: 'SearchForm',
    data() {
      const date = new Date();
      const tranDateEnd = formatTime(date, '{y}-{m}-{d} 23:59:59');
      date.setMonth(date.getMonth() - 1);
      // 提前30天
      const tranDateStart = formatTime(date, '{y}-{m}-{d} 00:00:00');
      return {
        listTypeInfo: { reconChannelList },
        formData: {
          ref: null,
          data: {
            tranDate: [tranDateStart, tranDateEnd],
            tranDateStart,
            tranDateEnd,
          },
          fieldList: FIELD_LIST,
        },
      };
    },
    mounted() {
      this.init();
    },
    methods: {
      init() {},
      async handleEvent(ev, val) {
        switch (ev) {
          case 'tranDate':
            this.formData.data.tranDateStart = val ? val[0] : '';
            this.formData.data.tranDateEnd = val ? val[1] : '';
            break;
          default:
            break;
        }
      },
    },
  };
</script>
