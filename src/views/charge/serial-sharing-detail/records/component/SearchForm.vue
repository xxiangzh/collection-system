<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  >
  </search-form-prefix>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/searchFields';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {},
        formData: {
          ref: null,
          data: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      handleEvent(ev, val) {
        switch (ev) {
          case 'createTime':
            const [createTimeStart, createTimeEnd] = val || [];
            this.$set(this.formData.data, 'createTimeStart', createTimeStart);
            this.$set(this.formData.data, 'createTimeEnd', createTimeEnd);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
<style lang="scss" scoped></style>
