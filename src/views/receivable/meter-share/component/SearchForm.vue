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
                clearable: true,
              },
            },
            {
              label: '仪表号',
              value: 'meterNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业务分类',
              value: 'meterBusinessType',
              type: 'select',
              list: 'meterBusinessTypeList',
              hidden: true,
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
              label: '分摊方案名称',
              value: 'shareRuleName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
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
    methods: {
      getFormData() {
        return this.formData.data;
      },
    },
  };
</script>
