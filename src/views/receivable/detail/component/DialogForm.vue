<template>
  <el-dialog :title="dialogTitle" lock-scroll class="normal-dialog" :visible.sync="dialogVisible" width="1150px">
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        label-width="140px"
        class="form-col-4"
        label-position="top"
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';
  import { feeProductDetail, relationAppend, feeRelationDetail, relationDelete } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
        form: {
          projectName: '',
          receivableObjectNameNo: '',
          chargeObjectNameNo: '',
          ownerName: '',
          productName: '',
          receivableDate: '',
          amount: undefined,
          newData: '',
          description: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '应收明细调整';
      },
      disabled() {
        return this.updateRow.detail;
      },
    },
    async created() {
      if (this.disabled) {
        this.columns = this.columns.map((i) => !i.hidden);
      }
      this.form = { ...this.form, ...this.updateRow };
      this.feeList = await this.getSelectData({ apiName: 'feeList' });
      this.feeRelationDetail();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      async feeRelationDetail() {
        const data = await feeRelationDetail(this.updateRow);
        this.tableData = data;
      },
      async handleChange(row) {
        const detail = await feeProductDetail(row.productId);
        this.$set(this.tableData, this.tableData.length - 1, { ...row, ...detail });
      },
      addRow() {
        if (this.tableData[this.tableData.length - 1]?.editStatus) return this.$message.error('请保存上一条');
        this.tableData.push({ ...this.rowForm });
      },
      async saveRow(row) {
        if (!row.productId) return this.$message.error('请选择收费类别');
        await relationAppend({
          chargeObjectId: this.form.chargeObjectId,
          chargeObjectType: this.form.chargeObjectType,
          productId: row.productId,
          projectId: this.form.projectId,
        });
        row.editStatus = false;
      },
      cancelRow(row) {
        this.tableData = this.tableData.filter((i) => i.productId !== row.productId);
      },
      async delRow(row) {
        await relationDelete(row.id);
        this.feeRelationDetail();
      },
    },
  };
</script>
