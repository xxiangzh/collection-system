<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" labelWidth="90px" />
</template>

<script>
  export default {
    name: 'SearchForm',
    data() {
      return {
        listTypeInfo: {
          pushTypeList: [
            {
              label: '缴费通知单',
              value: 'PAYMENT_NOTICE',
            },
            {
              label: '电子收据',
              value: 'RECEIPT',
            },
            {
              label: '催费通知单',
              value: 'COLLECTION_LETTER',
            },
            {
              label: '律师函',
              value: 'LAWYER_LETTER',
            },
            {
              label: '电子发票',
              value: 'ELECTRONIC_INVOICE',
            },
          ],
          pushWayList: [
            {
              label: '微信公众号',
              value: 'WECHAT_OFFICIAL_ACCOUNT',
            },
            {
              label: '微信小程序',
              value: 'WECHAT_APPLET',
            },
            {
              label: '短信',
              value: 'SMS',
            },
            {
              label: '邮件',
              value: 'EMAIL',
            },
          ],
          statusList: [
            {
              label: '启用',
              value: 1,
            },
            {
              label: '禁用',
              value: 0,
            },
          ],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '推送类型',
              value: 'type',
              type: 'select',
              list: 'pushTypeList',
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
              label: '推送方式',
              value: 'pushMode',
              type: 'select',
              list: 'pushWayList',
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
              label: '启用状态',
              value: 'status',
              type: 'select',
              list: 'statusList',
              hidden: true,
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
