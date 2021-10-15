<template>
  <el-dialog
    title="违约金减免"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="412px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-width="100px"
        @handleClick="handleClick"
      />
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  // import { mapActions } from 'vuex';
  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';
  // import { feeProductDetail, relationAppend, feeRelationDetail, relationDelete } from '../service/interactors.js';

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
        listTypeInfo: {
          // chargeObjectList: [],
        },
        form: {
          chargeObjectId: '',
          chargeObjectText: '',
          chargeObjectType: '',
          chargeObjectNameNo: '',
          projectName: '',
          projectId: '',
          customerName: '',
        },
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
          btnList: BTN_LIST,
        },
        // rowForm: {
        //   feeRuleId: '',
        //   feeRuleName: '',
        //   id: '',
        //   isCollection: '',
        //   isLadderPrice: '',
        //   ladderPrice: '',
        //   magnification: '',
        //   name: '',
        //   penaltyRatio: '',
        //   price: '',
        //   productId: '',
        //   editStatus: true,
        // },
        // feeList: [],
        // loading: false,
      };
    },
    computed: {},
    async created() {
      // if (this.disabled) {
      //   this.columns = this.columns.filter((i) => !i.hidden);
      // }
      this.form = { ...this.form, ...this.updateRow };
      // this.feeList = await this.getSelectData({ apiName: 'feeList', params: { id: this.form.projectId } });
      // this.feeRelationDetail();
    },
    methods: {
      // ...mapActions('selects', ['getSelectData']),
      // async feeRelationDetail() {
      //   this.loading = true;
      //   const data = await feeRelationDetail(this.updateRow);
      //   this.tableData = data;
      //   this.loading = false;
      // },
      // async handleChange(row) {
      //   const detail = await feeProductDetail({
      //     chargeObjectId: this.form.chargeObjectId,
      //     chargeObjectType: this.form.chargeObjectType,
      //     productId: row.productId,
      //     projectId: this.form.projectId,
      //   });
      //   this.$set(this.tableData, this.tableData.length - 1, { ...row, ...detail });
      // },
      // addRow() {
      //   if (this.tableData[this.tableData.length - 1]?.editStatus) return this.$message.error('请保存上一条');
      //   this.tableData.push({ ...this.rowForm });
      // },
      // async saveRow(row) {
      //   if (!row.productId) return this.$message.error('请选择收费类别');
      //   await relationAppend({
      //     chargeObjectId: this.form.chargeObjectId,
      //     chargeObjectType: this.form.chargeObjectType,
      //     productId: row.productId,
      //     projectId: this.form.projectId,
      //   });
      //   row.editStatus = false;
      //   this.feeRelationDetail();
      // },
      // cancelRow(row) {
      //   this.tableData = this.tableData.filter((i) => i.productId !== row.productId);
      // },
      // async delRow(row) {
      //   await relationDelete(row.id);
      //   this.feeRelationDetail();
      // },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style>
  .link-dialog {
    padding: 0px 30px 10px 30px;
  }
  .table-row-add {
    width: 100%;
    padding: 8px 0;
    background: rgba(45, 115, 218, 0.1);
    color: #2d73da;
    text-align: center;
    margin-top: 10px;
    cursor: pointer;
  }
</style>
