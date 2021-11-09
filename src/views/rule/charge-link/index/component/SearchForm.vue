<template>
  <search-form-prefix :field-list="formData.fieldList" :list-type-info="listTypeInfo" :data="formData.data" labelWidth="90px" />
</template>

<script>
  import { mapActions } from 'vuex';
  import SearchFormPrefix from '@/components/SearchFormPrefix/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'SearchFormPrefix',
    components: {
      SearchFormPrefix,
    },
    data() {
      return {
        listTypeInfo: {
          linkObjectList: [],
        },
        formData: {
          ref: null,
          data: {
            chargeObjectNameNo: '',
            chargeObjectType: '',
            customerName: '',
          },
          fieldList: [
            {
              label: '关联对象',
              value: 'chargeObjectType',
              type: 'select',
              list: 'linkObjectList',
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
              label: '关联对象号',
              value: 'chargeObjectNameNo',
              type: 'input',
              hidden: true,
              el: {
                clearable: true,
              },
            },
            {
              label: '客户名称',
              value: 'customerName',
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
    created() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async init() {
        // TODO: 关联对象数据字段只要规划房间/专有产权车位数据
        const chargeObjectList = await useDictionary('SPTPE');
        this.listTypeInfo.linkObjectList = {
          PLANHOUSE: chargeObjectList.PLANHOUSE,
          EXCLUSIVELOT: chargeObjectList.EXCLUSIVELOT,
        };
      },
    },
  };
</script>
