<template>
  <search-form-prefix
    :resetSearchFields="true"
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
  />
</template>

<script>
  import { OR_0_1 } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          isEnabledList: OR_0_1,
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '分润方案名称',
              value: 'clearName',
              type: 'input',
              className: 'el-form-label-110',
              el: {
                clearable: true,
              },
            },
            {
              label: '启用状态',
              value: 'isEnabled',
              type: 'select',
              list: 'isEnabledList',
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
  };
</script>
