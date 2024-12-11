<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="695px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :disabled="dialogRow.isDetail"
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
    </elm-form>
    <span slot="footer">
      <el-button v-if="!dialogRow.isDetail" type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">{{ dialogRow.isDetail ? '关闭' : '取消' }}</el-button>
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
    },
    computed: {
      ...mapState('user', ['userData']),
      dialogTitle() {
        return this.dialogRow.isEdit ? '修改配置' : this.dialogRow.isDetail ? '配置详情' : '新建配置';
      },
    },
    data() {
      return {
        dialogVisible: true,
        formData: {
          ref: null,
          rules: {},
          fieldList: JSON.parse(JSON.stringify(FIELD_LIST)),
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
      if (this.dialogRow?.isEdit || this.dialogRow?.isDetail) {
        this.form = { ...this.dialogRow, applyProjects: this.dialogRow.projectIds.map((i) => i / 1) };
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
  .normal-dialog::v-deep .el-dialog__body {
    margin-left: -75px;
  }
</style>
