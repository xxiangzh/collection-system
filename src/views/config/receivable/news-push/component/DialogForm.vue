<template>
  <el-dialog
    :title="title"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="1100px"
  >
    <div style="padding: 0px 30px 10px 30px">
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        :btnList="formData.btnList"
        label-width="auto"
        inline
        @handleEvent="handleEvent"
      >
        <template v-slot:form-days>
          <el-input placeholder="请输入延时天数" v-model="formData.data.days">
            <i slot="suffix">天</i>
          </el-input>
        </template>
        <template v-slot:form-time>
          <el-time-picker v-model="formData.data.time" format="HH:mm" value-format="HH:mm" placeholder="任意时间点">
          </el-time-picker>
        </template>
        <template v-slot:form-projectIds>
          <el-transfer
            filterable
            :titles="['未关联物业项目', '已关联物业项目']"
            filter-placeholder="搜索物业项目"
            v-model="formData.data.projectIds"
            :props="{
              key: 'id',
              label: 'name',
            }"
            :data="projectList"
            style="width: 1000px"
          >
          </el-transfer>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保 存</el-button>
      <el-button @click="handleClick('cancel')">取 消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import sApi from '@/api/select';
  import { getNewsDetail } from '../service/interactors';

  import { RULES, FIELD_LIST, BTN_LIST } from '../constant/fields.jsx';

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
          pushTypeList: [
            {
              label: '缴费通知单',
              value: 'PAYMENT_NOTICE',
            },
            {
              label: '电子收据',
              value: 'RECEIPT',
            },
            {
              label: '催费通知单',
              value: 'COLLECTION_LETTER',
            },
            {
              label: '律师函',
              value: 'LAWYER_LETTER',
            },
            {
              label: '电子发票',
              value: 'ELECTRONIC_INVOICE',
            },
          ],
          pushWayList: [
            {
              label: '微信公众号',
              value: 'WECHAT_OFFICIAL_ACCOUNT',
            },
            {
              label: '微信小程序',
              value: 'WECHAT_APPLET',
            },
            {
              label: '短信',
              value: 'SMS',
            },
            {
              label: '邮件',
              value: 'EMAIL',
            },
          ],
          prescriptionList: [
            {
              label: '实时发送',
              value: 'IMMEDIATE',
            },
            {
              label: '延时发送',
              value: 'DELAYED',
            },
          ],
        },
        projectList: [],
        formData: {
          ref: null,
          rules: RULES,
          fieldList: FIELD_LIST,
          btnList: BTN_LIST,
          data: {
            projectIds: [],
            days: '',
            prescription: '',
          },
        },
      };
    },
    computed: {
      title() {
        return this.updateRow?.isEdit ? '修改消息推送策略' : '新建消息推送策略';
      },
    },
    async created() {
      this.init();
      // this.handleItemShow(this.formData.data.prescription);
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      async init() {
        if (this.updateRow?.isEdit) {
          await this.getNewsDetailFn({ id: this.updateRow.id });
        }
        this.handleItemShow(this.formData.data.prescription);
        // 项目列表
        const { data } = await sApi.projectList({});
        this.projectList = data;
      },

      async handleEvent(ev, val) {
        if (ev === 'prescription') {
          this.handleItemShow(val);
        }
      },

      // 处理表单item项的显示与隐藏
      handleItemShow(value) {
        FIELD_LIST.forEach((item) => {
          if (item.value === 'days' || item.value === 'time') {
            item.show = value === 'DELAYED';
          }
        });
      },

      // 获取修改的数据
      async getNewsDetailFn(params) {
        const { data } = await getNewsDetail(params);
        this.formData.data = { ...this.formData.data, ...data };
        this.handleItemShow(this.formData.data.prescription);
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({
                    params: this.formData.data,
                  });
                } else {
                  await this.handleSave({
                    params: this.formData.data,
                  });
                }
                this.$emit('input', false);
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-transfer-panel {
    width: 440px;
    &__filter {
      width: 93%;
    }
  }
</style>
