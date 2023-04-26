<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
    @handleResult="handleResult"
    @init="handleResult"
    ref="search"
  />
</template>

<script>
  import { fetch } from '../service/interactors';
  import { customerStatusList } from '@/enums/commonEnum';

  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          customerStatusList,
        },
        formData: {
          ref: null,
          data: {
            chargeObjectName: '',
            customerName: '',
          },
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              el: {
                clearable: true,
              },
            },
            {
              label: '客户状态',
              value: 'customerStatus',
              type: 'select',
              list: 'customerStatusList',
              hidden: true,
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              el: {
                clearable: true,
              },
            },
            // {
            //   label: '业主状态',
            //   value: 'ownerStatus',
            //   type: 'select',
            //   list: 'customerStatusList',
            //   hidden: true,
            //   defaultProps: {
            //     label: 'label',
            //     value: 'value',
            //   },
            //   el: {
            //     clearable: true,
            //   },
            // },
          ],
        },
      };
    },
    mounted() {
      this.$emit('update:searchFormData', this.$refs.search.formData.data);
    },
    methods: {
      async handleResult() {
        const isBeforehandRec = await fetch({ projectId: this.$refs.search.formData.data.projectId }, 'isCurrentMonthClosed');
        this.$emit('update:isBeforehandRec', isBeforehandRec);
      },
      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
            this.formData.data.customerName = '';
            break;
          default:
            break;
        }
        this.$emit('update:searchFormData', this.$refs.search.formData.data);
      },
    },
  };
</script>
