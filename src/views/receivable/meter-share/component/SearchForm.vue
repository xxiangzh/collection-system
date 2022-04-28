<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeList" :data="formData.data" />
</template>

<script>
  import dayjs from 'dayjs';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'SearchForm',
    props: {
      status: {
        type: String,
      },
    },
    data() {
      return {
        listTypeList: {
          meterTypeList: [],
          meterBusinessTypeList: [],
        },
        formData: {
          ref: null,
          data: {
            spaceName: '',
            meterType: '',
            meterNo: '',
            meterBusinessType: '',
            readingStatus: '',
            receivableMonth: '',
          },
          rules: {},
          btnList: [
            { label: '查询', type: 'primary', event: 'search' },
            { label: '重置', type: 'default', event: 'reset' },
          ],
          fieldList: [
            {
              label: '计费对象',
              value: 'spaceName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '仪表分类',
              value: 'meterType',
              type: 'select',
              list: 'meterTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
            {
              label: '仪表号',
              value: 'meterNo',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '应收月份',
              value: 'receivableMonth',
              type: 'date',
              el: {
                type: 'month',
                clearable: false,
                'value-format': 'yyyy-MM',
              },
            },
            {
              label: '业务分类',
              value: 'meterBusinessType',
              type: 'select',
              list: 'meterBusinessTypeList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                filterable: true,
              },
            },
          ],
        },
      };
    },
    async created() {
      this.formData.data.receivableMonth = dayjs().format('YYYY-MM');
      this.listTypeList.meterTypeList = await useDictionary('METTP');
      this.listTypeList.meterBusinessTypeList = await useDictionary('METBUS');
    },
    watch: {
      status: {
        handler(val) {
          this.formData.data.readingStatus = val;
        },
        immediate: true,
      },
    },
  };
</script>
