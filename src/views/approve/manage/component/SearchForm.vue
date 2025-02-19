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
  import Api from '../service/api';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          approvalResultStatusList: [
            { value: 0, label: '待审核' },
            { value: 1, label: '审核通过' },
            { value: 2, label: '审核不通过' },
            { value: 3, label: '审核中' },
          ],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: FIELD_LIST,
        },
      };
    },
    async created() {
      const { data: mapping } = await Api.reviewApi({}, 'getConfigMapping');
      Object.keys(mapping).forEach((key) => {
        this.listTypeInfo = {
          ...this.listTypeInfo,
          [key]:
            mapping[key] instanceof Array
              ? mapping[key].reduce((res, value) => ({ ...res, [value]: { label: value, value } }), {})
              : Object.keys(mapping[key]).reduce(
                  (res, value) => ({ ...res, [value]: { label: mapping[key][value], value } }),
                  {}
                ),
        };
      });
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
