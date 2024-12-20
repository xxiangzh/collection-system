<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog page"
    :visible.sync="dialogVisible"
    width="450px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="130px"
      @handleEvent="handleEvent"
    >
      <template slot="form-usage">
        <div style="width: 240px; position: relative">
          <el-input :value="usage" disabled></el-input>
          <div
            v-if="usage > parseFloat(form.costWarnThreshold)"
            style="position: absolute; font-size: 12px; color: #f55023; line-height: 12px; left: 0; top: 34px"
            >本期用量超过预警值{{ form.costWarnThreshold }}</div
          >
        </div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :loading="submitLoading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST_EDIT_READING } from '../constant/fields.jsx';
  import Api from '../service/api';

  export default {
    name: 'DialogEditReading',
    components: {},
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {
        dialogVisible: true,
        form: {},
        listTypeInfo: {},
        formData: {
          ref: null,
          rules: {},
          btnList: [],
          fieldList: [],
        },
        submitLoading: false,
      };
    },
    computed: {
      dialogTitle() {
        return this.form.type === 'updatePriorPeriodReading' ? '修改上期读数' : '修改本期读数';
      },
      usage() {
        return this.calcUsage();
      },
      lastTimeReading() {
        return this.form[this.form.type === 'updatePriorPeriodReading' ? 'editReading' : 'lastTimeReading'];
      },
      currentMonthReading() {
        return this.form[this.form.type === 'updatePriorPeriodReading' ? 'currentMonthReading' : 'editReading'];
      },
    },
    created() {
      this.formData.fieldList = FIELD_LIST_EDIT_READING;
      const form = { ...this.form, ...this.dialogData };
      Object.keys(form).forEach((key) => {
        if (form[key] == null) {
          form[key] = '-';
        }
      });
      this.form = form;
      this.$findItem(this.formData.fieldList, 'editReading').label =
        this.form.type === 'updatePriorPeriodReading' ? '修改后上期读数' : '修改后本期读数';
      console.log({ ...this.form });
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('table', ['getTableData']),
      calcUsage() {
        const { lastTimeReading, currentMonthReading } = this;
        const { magnification } = this.form;
        const usage = this.Big(currentMonthReading || 0)
          .minus(lastTimeReading || 0)
          .times(magnification || 1)
          .toNumber();
        return usage > 0 ? usage : 0;
      },
      handleEvent(evName) {
        switch (evName) {
          case 'lastTimeReading':
          case 'currentMonthReading':
            this.form.usage = this.calcUsage();
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                const { currentMonthReading, lastTimeReading } = this;
                const { id, readingOssUrl, receivableMonth, state } = this.form;
                if (this.Big(currentMonthReading).lt(lastTimeReading)) {
                  return this.$message.warning(
                    this.form.type === 'updatePriorPeriodReading'
                      ? '修改后上期读数不能大于本期读数'
                      : '修改后本期读数不能小于上期读数'
                  );
                }
                try {
                  this.submitLoading = true;

                  const params = {
                    currentMonthReading,
                    lastTimeReading,
                    id,
                    readingOssUrl,
                    recMonth: receivableMonth,
                  };
                  if (state === 2) {
                    await Api.baseApi(params, 'editReading');
                    this.getTableData();
                    this.$message.success('操作成功');
                  } else {
                    await this.handleUpdate({
                      params,
                    });
                  }
                  this.handleClick('cancel');
                } catch (error) {
                  this.submitLoading = false;
                  console.log(error);
                }
              }
            });
            break;
          case 'cancel':
            this.dialogVisible = false;
            this.$emit('input', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped></style>
