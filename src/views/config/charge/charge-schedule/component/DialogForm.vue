<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="800px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="170px"
      @handleEvent="handleEvent"
      class="form-col-2"
    >
      <template
        v-for="{ key, slotName } in ['applyServiceAppMonthRule', 'applyServiceAppProductRule', 'applyServiceAppPenalRule'].map(
          (i) => {
            return { key: i, slotName: `form-${i}` };
          }
        )"
        #[slotName]
      >
        <div :key="key">
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form[key]" :label="i.value">{{
            i.label
          }}</el-radio>
        </div>
      </template>
      <template #form-deductionFlag>
        <div>
          <el-radio-group v-model="deductionFlag">
            <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" :label="i.value">{{ i.label }}</el-radio>
          </el-radio-group>
          <span v-if="dialogRow.isEdit && Boolean(form.deductionFlag) !== Boolean(form.changeFlag)" class="change-tip ml-30"
            >此次修改下个月1日零点生效，本月仍为'{{ listTypeInfo.orList[form.deductionFlag || false].label }}'状态</span
          >
          <div class="deduction-tip mt-10">
            <svg-icon name="warning" size="14" class="mr-5"></svg-icon>
            <span>此规则适用于收费时全缴清当前所有欠费的用户</span>
          </div>
        </div>
      </template>
    </elm-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/dialogFields.js';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { OR } from '@/enums/commonEnum';

  export default {
    props: {
      dialogRow: {
        type: Object,
        default: null,
      },
      isShowDeductionFlag: Boolean,
    },
    computed: {
      ...mapState('user', ['userData']),
      dialogTitle() {
        return this.dialogRow.isEdit ? '修改配置' : '新建配置';
      },
      /**
       * 是否减免本月违约金
       * 新增时立即生效，修改时修改值需下月才能生效
       * 当月正在生效字段：deductionFlag
       * 下月才生效的字段：changeFlag
       */
      deductionFlag: {
        get() {
          return this.form[this.dialogRow.isEdit ? 'changeFlag' : 'deductionFlag'];
        },
        set(val) {
          this.form[this.dialogRow.isEdit ? 'changeFlag' : 'deductionFlag'] = val;
        },
      },
    },
    data() {
      const fieldList = JSON.parse(JSON.stringify(FIELD_LIST));
      const field = fieldList.find((i) => i.value === 'deductionFlag') ?? {};
      field.show = this.isShowDeductionFlag;
      return {
        dialogVisible: true,
        formData: {
          ref: null,
          rules: {
            deductionFlag: [
              {
                required: true,
                validator: (rule, value, callback) => {
                  if (this.deductionFlag == null) {
                    return callback(new Error('请选择是否减免本月违约金'));
                  }
                  callback();
                },
                trigger: 'change',
              },
            ],
          },
          fieldList,
        },
        form: {},
        listTypeInfo: {
          orList: OR,
        },
      };
    },
    created() {
      FIELD_LIST.forEach((i) => {
        if (i.type === 'select' && i?.el?.multiple) {
          this.$set(this.form, i.value, []);
        } else if (i.type === 'slot') {
          this.$set(this.form, i.value, false);
        } else {
          this.$set(this.form, i.value, '');
        }
        if (i.list) this.$set(this.listTypeInfo, i.list, []);
      });
      // 新增时`是否减免本月违约金`默认为是
      // 注意：如果某个项目没有这个配置的权限或者没有进行收费明细配置，默认是不减免的
      // 所以判断新增并且有权限才赋值，以免编辑时覆盖
      if (!this.dialogRow?.isEdit && this.isShowDeductionFlag) {
        this.form.deductionFlag = true;
      }
      useDictionary('APLSCP').then((data) => {
        this.listTypeInfo.scoreList = data;
      });
      useDictionary('MTHOPT').then((data) => {
        this.listTypeInfo.monthRuleList = data;
      });
      useDictionary('PRDOPT').then((data) => {
        this.listTypeInfo.productRuleList = data;
      });
      useDictionary('PNLOPT').then((data) => {
        this.listTypeInfo.penalRuleList = data;
      });
      this.getSelectData({
        apiName: 'projectAllList',
        alias: { label: 'name', value: 'id' },
        format: true,
      }).then((data) => {
        this.listTypeInfo.applyProjectsList = data;
      });
      console.log(this.dialogRow.projects);
      if (this.dialogRow?.isEdit) {
        this.form = {
          ...this.dialogRow,
          applyProjects: this.dialogRow.projectIds.map((i) => i / 1),
          deductionFlag: this.dialogRow.deductionFlag ?? false,
        };
        this.$findItem(this.formData.fieldList, 'applyProjects').show = !!(this.form.score === 'PROJECT');
      }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      handleEvent(key, val) {
        if (key === 'score') {
          this.$findItem(this.formData.fieldList, 'applyProjects').show = !!(val === 'PROJECT');
        }
      },

      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.form.tenantId = this.userData.tenantId;
                this.form.projects = [];
                if (this.form?.applyProjects?.length && this.form.score === 'PROJECT') {
                  this.form.applyProjects.forEach((id) => {
                    const tem = this.listTypeInfo.applyProjectsList[id / 1];
                    this.form.projects.push({ projectId: tem?.value, projectName: tem?.label });
                  });
                }

                if (this.dialogRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.dialogRow.id,
                    },
                    immediate: false,
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                    immediate: false,
                  });
                }
                this.$emit('input', false);
                this.$emit('updateTable');
              }
            });
            break;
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

<style lang="scss" scoped>
  // .normal-dialog {
  //   .form-col-right {
  //     // 浮动
  //     float: right;
  //   }
  // }
  .form-col-2 ::v-deep .form-col-all {
    grid-column: 1 / 3;
    .el-input,
    .el-select {
      width: 100%;
    }
  }
  .deduction-tip {
    height: 24px;
    line-height: 24px;
    background: #f3f6fb;
    padding: 0 10px;
    color: #666;
    font-size: 13px;
    .el-icon-warning {
      color: #2d73da;
    }
  }
  .change-tip {
    display: inline-block;
    position: relative;
    height: 24px;
    line-height: 24px;
    background: #fff9f9;
    border: 1px solid rgba(245, 80, 33, 0.5);
    border-radius: 2px;
    font-size: 13px;
    padding: 0 8px;
    &::before,
    &::after {
      content: '';
      width: 0;
      height: 0;
      border: 6px solid transparent;
      position: absolute;
      bottom: 50%;
      right: 100%;
      border-right-color: rgba(245, 80, 33, 0.5);
      transform: translate(0, 50%);
    }
    &::after {
      border-right-color: #fff;
      transform: translate(2px, 50%);
    }
  }
</style>
