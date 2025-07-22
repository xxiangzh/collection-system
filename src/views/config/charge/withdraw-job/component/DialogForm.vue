<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="400px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="auto"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-jobTime>
        <div class="time-picker-wrap">
          <div class="time-picker-wrap__prefix">每天</div>
          <el-time-picker
            v-model="formData.data.jobTime"
            value-format="HH:mm"
            format="HH:mm"
            placeholder="请选择时间"
            :clearable="false"
            prefix-icon=""
          ></el-time-picker>
        </div>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :disabled="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/fields.jsx';
  import Api from '../service/api';
  import { useProjectList } from '@/hooks/event/useProject';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    components: {},
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改' : `新建`;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {},
        formData: {
          ref: null,
          rules: {},
          data: {},
          fieldList: FIELD_LIST,
        },
        loading: false,
      };
    },
    async created() {
      if (!this.updateRow?.isEdit) {
        this.formData.data = {
          payChannel: 'PAY_KUAIQIAN',
          payChannelText: '快钱支付',
          jobTime: '08:00',
          stateFlag: 0,
          tenantId: this.$store.state.user.userData.tenantId,
        };
      }
      const { projectList } = await useProjectList();
      this.listTypeInfo = {
        ...this.listTypeInfo,
        projectList,
      };
      if (this.updateRow?.isEdit) {
        this.formData.data = {
          ...this.updateRow,
        };
        this.getNoList(this.formData.data.projectId);
      }
    },
    methods: {
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async handleEvent(ev, val) {
        switch (ev) {
          case 'projectId':
            this.formData.data.projectName = this.listTypeInfo.projectList[val]?.label;
            if (this.formData.data.no) this.formData.data.no = '';
            this.getNoList(val);
            break;
          case 'no':
            const { pan, name } = this.listTypeInfo.noList.find((i) => i.no === val) ?? {};
            this.formData.data.pan = pan;
            this.formData.data.name = name;
            break;
          default:
            break;
        }
      },
      async getNoList(projectId) {
        const { data } = await Api.baseApi(
          {
            projectId,
          },
          'personInfoList'
        );
        this.listTypeInfo = {
          ...this.listTypeInfo,
          noList: data.map((item) => ({ ...item, label: `${item.no} ${item.name}`, value: item.no })),
        };
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.loading = true;
            try {
              await this.formData.ref.validate();
              if (this.updateRow?.isEdit) {
                await this.handleUpdate({ params: this.formData.data });
              } else {
                await this.handleSave({ params: this.formData.data });
              }
              this.$emit('input', false);
            } finally {
              this.loading = false;
            }
            break;
          case 'cancel':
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
  .time-picker-wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 32px;
    width: 240px;
    .time-picker-wrap__prefix {
      background: #f5f5f5;
      border: 1px solid #dddddd;
      border-right: none;
      border-radius: 4px 0px 0px 4px;
      width: 50px;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .el-date-editor::v-deep {
      flex: 1;
      .el-input__prefix {
        display: none;
      }
      .el-input__inner {
        border-radius: 0px 4px 4px 0;
      }
    }
  }
</style>
