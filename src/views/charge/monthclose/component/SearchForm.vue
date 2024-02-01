<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    :projectMultiKey="'projectIdList'"
  />
</template>

<script>
  import { YearList, MonthList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          YearList,
          MonthList: MonthList.map((i) => ({ ...i, value: `${new Date().getFullYear()}-${i.value}-01` })),
          isEnabledList: [
            { label: '已月结', value: 1 },
            { label: '未月结', value: 0 },
          ],
          isManualList: [
            { label: '全部', value: null },
            { label: '手动月结', value: 1 },
            { label: '自动月结', value: 0 },
          ],
          projectIsEnabledList: [
            { label: '全部', value: null },
            { label: '是', value: 1 },
            { label: '否', value: 0 },
          ],
        },
        formData: {
          ref: null,
          data: {
            closeYearList: [new Date().getFullYear()],
            closeMonthListDisplay: [],
            closeMonthList: [],
            projectIsEnabled: 1,
          },
          fieldList: [
            {
              label: '月结年份',
              value: 'closeYearList',
              list: 'YearList',
              type: 'select',
              hidden: false,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                filterable: true,
                clearable: true,
                'collapse-tags': true,
              },
            },
            {
              label: '月结月份',
              value: 'closeMonthListDisplay',
              event: 'closeMonthListDisplay',
              list: 'MonthList',
              type: 'select',
              hidden: false,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                multiple: true,
                filterable: true,
                clearable: true,
                'collapse-tags': true,
              },
            },
            {
              label: '月结状态',
              value: 'isEnabled',
              type: 'select',
              hidden: true,
              list: 'isEnabledList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '月结类型',
              value: 'isManual',
              type: 'select',
              hidden: true,
              list: 'isManualList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
            {
              label: '是否启用',
              value: 'projectIsEnabled',
              type: 'select',
              hidden: true,
              list: 'projectIsEnabledList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
                clearable: true,
              },
            },
          ],
        },
      };
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'closeMonthListDisplay':
            this.formData.data.closeMonthList = val.map((closeMonth) => ({ closeMonth }));
            break;
          default:
            break;
        }
      },
    },
  };
</script>
