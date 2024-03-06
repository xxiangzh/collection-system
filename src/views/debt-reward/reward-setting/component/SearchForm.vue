<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    :initProjectId="true"
    :showCity="false"
  />
</template>

<script>
  import { OR } from '@/enums/commonEnum';
  import { bizTypeList } from '../constant/enums';
  import { getSystemId } from '@/utils/auth';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          isEnabledList: OR,
          bizTypeList,
        },
        formData: {
          ref: null,
          data: {
            bizType: getSystemId() === '8' ? 'CLEAR' : '', // 收费系统只能查看清欠奖励的
            bizTypeList: getSystemId() === '8' ? ['CLEAR'] : [],
          },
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
            {
              label: '分润业务',
              value: 'bizTypeList',
              type: 'select',
              list: 'bizTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
                multiple: true,
              },
            },
          ],
        },
      };
    },
    created() {
      const systemId = getSystemId();
      this.$findItem(this.formData.fieldList, 'bizTypeList').show = systemId === '8' ? false : true;
    },
  };
</script>
