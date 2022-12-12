<template>
  <div>
    <ReceivableDetail
      ref="ReceivableDetail"
      :dialogData="dialogData"
      :columnsDetail="columnsDetailMulti"
      :listTypeInfo="listTypeInfo"
      :detailType="'MULTI'"
    />
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import ReceivableDetail from '@/components/ReceivableDetail/index.vue';
  import { columnsDetailMulti } from '@/components/CollectTable/columns.jsx';

  export default {
    name: 'DialogDetail',
    props: ['dialogData'],
    components: {
      ReceivableDetail,
    },
    data() {
      return {
        columnsDetailMulti,
        listTypeInfo: {
          productList: {},
        },
      };
    },
    watch: {
      'dialogData.show': {
        handler(val) {
          if (val) {
            this.$nextTick(async () => {
              const { projectId, contractId } = this.dialogData.data;
              const _productList = this.getSelectData({
                apiName: 'contractProductList',
                params: { projectId, contractId },
                alias: { label: 'name', value: 'productId' },
              });
              const _getTableList = this.$refs.ReceivableDetail.getTableList();

              this.listTypeInfo.productList = await _productList;
              await _getTableList;
            });
          }
        },
      },
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
    },
  };
</script>
