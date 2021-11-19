<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog arrearage"
    :visible.sync="dialogVisible"
    width="455px"
  >
    <div class="link-dialog">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="form"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :btnList="formData.btnList"
        :list-type-info="listTypeInfo"
        label-width="150px"
        @handleClick="handleClick"
        @handleChange="handleChange"
      >
        <template v-slot:form-isEnabled>
          <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="form.isEnabled" :label="i.value"
            >{{ i.label }}
          </el-radio>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { useProjectList } from '@/hooks/event/useProject';
  import { ISENABLEDLIST } from '@/enums/commonEnum';
  import { RULES, FIELD_LIST } from '../constant/fields.jsx';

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
          projectList: [], // 项目
          channelList: [], // 渠道
          payingChannelList: [], // 支付机构
          fundManageList: [], // 资金管理方式
          orList: ISENABLEDLIST,
        },
        form: {
          tenantName: '',
          projectId: '',
          chargeChannel: '',
          payChannel: '',
          accounts: '',
          shareMoneyMethod: '',
          type: '',
          isEnabled: true,
        },
        formData: {
          ref: null,
          rules: RULES,
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        if (this.updateRow.type === 'tenant') {
          return this.updateRow?.isEdit ? '修改租户设置' : '新建租户设置';
        } else {
          return this.updateRow?.isEdit ? '修改项目设置' : '新建项目设置';
        }
      },
    },
    async created() {
      this.form = {
        ...this.form,
        ...this.updateRow,
      };
      if (this.form.type === 'tenant') {
        this.formData.fieldList[0].show = true;
        this.formData.fieldList[1].show = false;
      } else {
        this.formData.fieldList[0].show = false;
        this.formData.fieldList[1].show = true;
        const { projectList } = await useProjectList();
        this.listTypeInfo.projectList = projectList;
      }
      this.listTypeInfo.channelList = await useDictionary('CHRCHL');
      this.listTypeInfo.payingChannelList = await useDictionary('PAYCHL');
      this.listTypeInfo.fundManageList = await useDictionary('MNYMTH');
      // this.getSelectData({ apiName: 'chargeAccountList', params: { accountType: 'BANK' } });
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async getSelect() {
        console.log(222);
      },
      handleChange(evName, value) {
        console.log(value);
        switch (evName) {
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
                // 修改
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.updateRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                  });
                }
                this.$emit('input', false);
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

<style lang="scss">
  .arrearage {
    .el-dialog__body {
      position: relative;
    }
    .sub-descript {
      position: absolute;
      top: 0px;
      left: 0px;
      margin: 0px;
      width: 100%;
    }
  }
</style>
