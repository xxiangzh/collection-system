<template>
  <search-form-prefix
    :data="formData.data"
    :field-list="formData.fieldList"
    :rules="formData.rules"
    :list-type-info="listTypeList"
    @handleEvent="handleEvent"
    :initSearch="false"
    ref="search"
  />
</template>

<script>
  import { mapActions } from 'vuex';
  // import dayjs from 'dayjs';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeList: {},
        formData: {
          data: {
            cityCode: '',
            projectId: '',
            receivableMonth: '',
          },
          rules: {},
          fieldList: [
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              event: 'receivableMonth',
              el: {
                clearable: true,
                type: 'month',
                'value-format': 'yyyy-MM',
              },
            },
          ],
        },
      };
    },
    created() {
      // this.formData.data.receivableMonth = dayjs().format('YYYY-MM');
    },

    methods: {
      ...mapActions('selects', ['getSelectData']),
      async handleEvent() {
        this.$emit('check', this.formData.data);
      },
    },
  };
</script>
<style lang="scss" scoped>
  ::v-deep .form-item--btns {
    display: none !important;
  }
</style>
