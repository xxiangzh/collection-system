<template>
  <el-dialog
    :title="dialogTitle"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="850px"
    @close="handleClick('cancel')"
  >
    <div v-for="item in formList" :key="item.title">
      <p class="form-title">{{ item.title }}</p>
      <elm-form
        :ref-obj.sync="item.ref"
        :data="form"
        :field-list="item.fieldList"
        :rules="rules"
        :list-type-info="listTypeInfo"
        label-width="135px"
        :inline="true"
        :disabled="updateRow && updateRow.isDetail"
        @handleEvent="handleEvent"
      >
      </elm-form>
    </div>
    <div v-show="form.extParams.length">
      <p class="form-title">扩展参数</p>
      <elm-table border :columns="columns" :data="form.extParams" max-height="160px" />
    </div>
    <span slot="footer" class="dialog-footer" v-if="!updateRow || updateRow.isEdit">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { BASIC_FIELD_LIST, FTP_FIELD_LIST, HTTP_FIELD_LIST } from '../constant/field';

  export default {
    name: 'DialogForm',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        return this.updateRow?.isEdit ? '修改' : this.updateRow?.isDetail ? '详情' : `新建`;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          reconChannelsList: [],
        },
        formList: [{ ref: 'basicForm', title: '基本信息', fieldList: BASIC_FIELD_LIST }],
        form: {
          extParams: [],
        },
        rules: {},
        columns: [
          {
            label: '参数名',
            prop: 'name',
            showOverflowTooltip: true,
          },
          {
            label: '参数代码',
            prop: 'key',
            showOverflowTooltip: true,
          },
          {
            label: '参数值',
            prop: 'value',
            showOverflowTooltip: true,
            render: (h, { row }) => {
              return this.updateRow?.isDetail ? (
                <span>{row.value || '-'}</span>
              ) : (
                <el-input type="text" v-model={row.value} style={{ width: '100%' }} placeholder="请输入参数值" />
              );
            },
          },
        ],
      };
    },
    async mounted() {
      this.init();
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      async init() {
        const [reconChannelsList] = await Promise.all([
          this.getSelectData({
            apiName: 'reconChannelsList',
            alias: { label: 'text', value: 'code' },
            keepRest: true,
          }),
        ]);
        this.listTypeInfo = { reconChannelsList };
        this.formList[0].fieldList.reconChannel.el.disabled = !!this.updateRow;
        if (this.updateRow) {
          await this.handleEvent('selectReconChannel', this.updateRow.reconChannel);
          this.form = { ...this.form, ...this.updateRow };
        } else {
          this.formList[0].fieldList.protocol.show = false;
        }
      },
      handleEvent(ev, val) {
        switch (ev) {
          case 'selectReconChannel':
            this.formList[0].fieldList.protocol.show = !!val;
            if (val) {
              const { label, protocol, reconType, reconTypeText, extParams } = this.listTypeInfo.reconChannelsList[val];
              this.form = { ...this.form, reconChannelName: label, protocol, reconType, reconTypeText, extParams };
              if (protocol === 'FTP') {
                this.formList = [
                  { ref: 'basicForm', title: '基本信息', fieldList: BASIC_FIELD_LIST },
                  { ref: 'configForm', title: 'FTP配置', fieldList: FTP_FIELD_LIST },
                ];
              } else if (protocol === 'HTTPS') {
                this.formList = [
                  { ref: 'basicForm', title: '基本信息', fieldList: BASIC_FIELD_LIST },
                  { ref: 'configForm', title: 'HTTPS配置', fieldList: HTTP_FIELD_LIST },
                ];
                this.formList[1].fieldList.httpsApiAddress.el.disabled = reconType !== 'active';
              }
            }
            break;
          default:
            break;
        }
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            Promise.all([...this.formList.map((item) => item.ref?.validate())]).then(async (valid) => {
              if (valid) {
                const params = {
                  ...this.form,
                };
                if (this.updateRow?.isEdit) {
                  await this.handleUpdate({ params });
                } else {
                  await this.handleSave({ params });
                }
                this.$emit('input', false);
              }
            });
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
  .normal-dialog {
    .form-title {
      height: 40px;
      line-height: 40px;
      border-bottom: 1px solid #eee;
      font-size: 16px;
      font-weight: bold;
      color: #333;
      margin-bottom: 18px;
      &::before {
        content: '';
        display: inline-block;
        width: 3px;
        height: 16px;
        vertical-align: text-top;
        background: $--color-primary;
        margin-right: 10px;
      }
    }
  }
</style>
