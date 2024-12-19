<template>
  <el-dialog
    @close="$emit('input', false)"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1200px"
    top="50px"
  >
    <ChargeDetail
      v-if="dialogData.typeName === 'charge-detail'"
      :showType="'dialog'"
      :rowData="{
        projectId: dialogData.data.projectId,
        chargeObjectId: dialogData.data.chargeObjectId,
        chargeObjectType: dialogData.data.chargeObjectType,
        customerId: dialogData.data.customerId,
        customerType: dialogData.data.customerType,
      }"
      :typeName="dialogData.typeName"
    />
    <RecDetail
      v-if="dialogData.typeName === 'receivable-detail'"
      :showType="'dialog'"
      :rowData="dialogData.data"
      :typeName="dialogData.typeName"
    />
    <FalsifyDetail
      v-if="dialogData.typeName === 'falsify-detail'"
      :showType="'dialog'"
      :rowData="dialogData.data"
      :typeName="dialogData.typeName"
    />
    <AdjustDetail
      v-if="dialogData.typeName === 'receivable-adjust'"
      :showType="'dialog'"
      :rowData="dialogData.data"
      :typeName="dialogData.typeName"
    />

    <span slot="footer" class="dialog-footer">
      <el-button @click="$emit('input', false)">关闭</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import ChargeDetail from '@/views/charge/detail/index.vue';
  import RecDetail from '@/views/receivable/detail/index.vue';
  import FalsifyDetail from '@/views/receivable/falsify/detail/index.vue';
  import AdjustDetail from '@/views/receivable/adjust/detail/index.vue';

  export default {
    components: {
      ChargeDetail,
      RecDetail,
      FalsifyDetail,
      AdjustDetail,
    },
    name: 'DialogRecRecord',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
      };
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
      });
    },
  };
</script>
<style lang="scss" scoped>
  .normal-dialog::v-deep .table-content {
    border-top: none;
  }
</style>
