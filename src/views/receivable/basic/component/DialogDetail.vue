<template>
  <div>
    <ReceivableDetail
      ref="ReceivableDetail"
      :dialogData="dialogData"
      :columnsDetail="columnsDetailMulti"
      :listTypeInfo="listTypeInfo"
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
              const { chargeObjectId, chargeObjectType, projectId } = this.dialogData.data;
              const _productList = this.getSelectData({
                apiName: 'isRelationProductList',
                params: {
                  chargeObjects: [{ chargeObjectId, chargeObjectType }],
                  projectId,
                },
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
