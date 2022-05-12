<template>
  <search-form-prefix
    :field-list="formData.fieldList"
    :list-type-info="listTypeInfo"
    :data="formData.data"
    @handleEvent="handleEvent"
  />
</template>

<script>
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { QUERY_DATA } from '@/store/Enums';
  import { useProject } from '@/hooks/event/useProject';
  import { SET_QUERY } from '@/store/mutation-types/common';

  export default {
    name: 'SearchForm',
    props: {
      checkStatus: {
        type: String,
      },
    },
    data() {
      return {
        listTypeInfo: {
          approveList: [],
        },
        formData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '收款时间',
              value: 'closeMonth',
              type: 'date',
              // hidden: true,
              event: 'closeMonth',
              el: {
                clearable: true,
                style: { width: '440px' },
                type: 'daterange',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': ['00:00:00', '23:59:59'],
                rangeSeparator: '至',
                startPlaceholder: '开始日期',
                endPlaceholder: '结束日期',
              },
            },
          ],
        },
      };
    },
    async created() {
      this.init();
      const { projectId } = await useProject();
      this.params = { ...QUERY_DATA, checkStatus: this.checkStatus, projectId };
    },

    watch: {
      checkStatus: {
        handler(val) {
          this.params = { ...this.params, checkStatus: val };
        },
        immediate: true,
      },
    },
    computed: {
      params: {
        get() {
          return this.$store.state.common.tableQuery;
        },
        set(value) {
          this.$store.commit(`common/${SET_QUERY}`, value);
        },
      },
    },
    methods: {
      handleEvent(ev, val) {
        switch (ev) {
          case 'closeMonth':
            if (!val) {
              this.$set(this.formData.data, 'chargeTimeStart', undefined);
              this.$set(this.formData.data, 'chargeTimeEnd', undefined);
              return;
            }
            this.$set(this.formData.data, 'chargeTimeStart', val[0]);
            this.$set(this.formData.data, 'chargeTimeEnd', val[1]);
            break;
          default:
            break;
        }
      },
      async init() {
        this.listTypeInfo.approveList = await useDictionary('APPRST');
      },
    },
  };
</script>
