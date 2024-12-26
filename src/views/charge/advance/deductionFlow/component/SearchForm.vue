<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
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
          data: {},
          fieldList: [
            {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              el: {
                clearable: true,
                placeholder: '请输入楼栋/房号/公区',
              },
            },
            {
              label: '抵扣时间',
              value: 'chargeTime',
              type: 'date',
              event: 'chargeTime',
              el: {
                clearable: true,
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
              },
            },
            // {
            //   label: '月结月份',
            //   value: 'closeMonth',
            //   type: 'date',
            //   hidden: true,
            //   el: {
            //     clearable: true,
            //     type: 'month',
            //     valueFormat: 'yyyy-MM',
            //   },
            // },
            {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            // {
            //   label: '客户状态',
            //   value: 'customerStatus',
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
            {
              label: '业主名称',
              value: 'ownerName',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '业主状态',
              value: 'ownerStatus',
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
            {
              label: '门牌号',
              value: 'streetNo',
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
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'chargeTime':
            const [chargeTimeStart, chargeTimeEnd] = val || [];
            this.$set(this.formData.data, 'chargeTimeStart', chargeTimeStart);
            this.$set(this.formData.data, 'chargeTimeEnd', chargeTimeEnd);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
