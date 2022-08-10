<template>
  <div>
    <el-dialog
      v-show="!dialogProgress"
      :title="dialogTitle"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="65%"
      @close="handleClick('cancel')"
      top="20px"
    >
      <div class="pb-10 pl-30 pr-30" v-loading="isLoading">
        <elm-form
          :ref-obj.sync="formData.ref"
          :data="form"
          :field-list="formData.fieldList"
          :rules="formData.rules"
          :list-type-info="listTypeInfo"
          :btnList="formData.btnList"
          @handleClick="handleClick"
          label-width="140px"
          inline
          label-position="top"
        />
        <!-- @handleEvent="handleEvent" -->
        <div class="sub-descript">
          <svg-icon name="warning"></svg-icon>
          应收调整金额<span> {{ amount }}</span>
          元
        </div>
        <elm-table
          border
          @pageChange="getTableList"
          :columns="columns"
          :data="tableData"
          :total="total"
          :listQuery.sync="params"
          :queryParams="GLOBAL.queryField"
          :highlight-current-row="false"
          @handleClick="handleClick"
          row-key="receivableId"
          max-height="400px"
        />
      </div>
      <div>
        <el-form :model="formTwo" :rules="formTwoRules" ref="formTwo" class="formTwo_content" label-width="80px">
          <el-row :gutter="10">
            <el-col :span="10">
              <el-form-item label="调整方案" prop="adjustType">
                <el-select v-model="formTwo.adjustType" placeholder="请选择方案" @change="changeAdjustType">
                  <el-option label="按比例" value="0"></el-option>
                  <el-option label="按金额" value="1"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item label-width="auto" prop="increase">
                <el-select
                  v-model="formTwo.increase"
                  :disabled="!formTwo.adjustType"
                  placeholder="请选择范围"
                  @change="changeAdjustType"
                >
                  <el-option label="上调" value="true"></el-option>
                  <el-option label="下调" value="false"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item v-if="`${formTwo.adjustType}` === '0'" label-width="auto" prop="adjustRatio">
                <el-input
                  v-model="formTwo.adjustRatio"
                  type="number"
                  :disabled="!formTwo.adjustType || !formTwo.increase"
                  class="formTwo_item_select"
                >
                  <i slot="suffix">%</i>
                </el-input>
              </el-form-item>
              <el-form-item v-else label-width="auto" prop="adjustAmount">
                <el-input v-model="formTwo.adjustAmount" :disabled="!formTwo.adjustType || !formTwo.increase"> </el-input>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row>
            <el-form-item label="调整原因" prop="description">
              <el-input v-model="formTwo.description" placeholder="请输入调整原因"></el-input>
            </el-form-item>
          </el-row>
        </el-form>
      </div>
      <span slot="footer" class="flex-center">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>批量调整</el-button>
        <el-button @click="dialogVisible = false">取 消</el-button>
      </span>
    </el-dialog>
    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';
  import { QUERY_DATA } from '@/store/Enums';
  import DialogProgress from '@/components/Dialog-progress/index.vue';
  import { RULES, FORM_TWO_RULES, FIELD_LIST, COLUMNS } from '../constant/batchFields.js';
  import { batchTableList, batchSave, batchTotal, getDefaultMonth } from '../service/interactors.js';

  export default {
    name: 'DialogForm',
    components: { DialogProgress },
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return '批量应收调整';
      },
    },
    data() {
      return {
        dialogVisible: true,
        dialogProgress: false,
        isProgressComplete: false,
        listTypeInfo: {
          feeList: {},
        },
        form: {
          productId: '',
          projectId: '',
          chargeObjectName: '',
        },
        formTwo: {
          adjustType: '',
          increase: '',
          adjustAmount: undefined,
          adjustRatio: undefined,
          description: undefined,
        },
        formTwoRules: FORM_TWO_RULES,
        formData: {
          ref: null,
          rules: RULES,
          btnList: [{ label: '查询', type: 'primary', event: 'search' }],
          fieldList: FIELD_LIST,
        },
        columns: COLUMNS,
        tableData: [],
        total: 0,
        params: QUERY_DATA,
        amount: 0,
        isLoading: false,
      };
    },
    async created() {
      const { projectId, projectName } = await useProject();
      this.form.receivableMonth = getDefaultMonth();
      this.form = {
        ...this.form,
        projectId,
        projectName,
      };
      const pList = await this.getSelectData({
        apiName: 'productList',
        params: { projectId, queryIsRelation: true },
        keepRest: true,
      }); // queryIsRelation 为true表示只查已关联的收费项
      const store = this.$store.state.menu?.buttonData || [];
      const btnCode = store[this.$router.currentRoute.path]?.button || [];
      Object.keys(pList).forEach((item) => {
        if (!(!btnCode.includes('IS_ADJUST') && !pList[item].isAdjust)) {
          this.$set(this.listTypeInfo.feeList, item, pList[item]);
        }
      });
      this.form.productId = Object.values(this.listTypeInfo.feeList)[0]?.value || '';
      this.getTableList();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('table', ['getTableData']),
      async getTableList() {
        this.isLoading = true;
        const tablePromise = batchTableList({ ...this.form, ...this.params });
        const totalPromise = batchTotal({ ...this.form, ...this.params });
        this.amount = await totalPromise;
        const data = await tablePromise;
        this.total = data.total;
        this.tableData = data.records;
        this.isLoading = false;
      },

      //
      changeAdjustType() {
        this.formTwo.adjustAmount = undefined;
        this.formTwo.adjustRatio = undefined;
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            if (this.formTwo.increase) {
              if (this.formTwo.adjustAmount > 1000000000) {
                this.$message.warning('调整金额不能大于10亿');
                return;
              }
              if (this.formTwo.adjustRatio > 1000000) {
                this.$message.warning('调整比例不能大于1000000%');
                return;
              }
            }
            this.$refs.formTwo.validate(async (valid) => {
              if (valid) {
                try {
                  this.dialogProgress = true;
                  await batchSave(
                    { ...this.form, ...this.formTwo },
                    {
                      timeout: 180 * 1000,
                      retry: 0,
                    }
                  );
                  this.isProgressComplete = true;
                } catch (error) {
                  this.dialogProgress = false;
                  this.isProgressComplete = false;
                }
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'search':
            this.getTableList();
            break;
          default:
            break;
        }
      },
      afterProgressComplete() {
        this.dialogProgress = false;
        this.$message.success('调整成功');
        this.$emit('input', false);
        this.getTableData(); // 外部table列表
        this.isProgressComplete = false;
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .sub-descript {
    margin: 0 0 15px 0;
  }
  .formTwo_content {
    width: 500px;
  }
</style>
