<template>
  <el-dialog
    title="确认存现"
    class="normal-dialog"
    lock-scroll
    :visible.sync="dialogVisible"
    width="500px"
    @close="handleClick('cancel')"
  >
    <p class="tips">请确认存现单金额与实际存现金额一致，保存后不可以修改！</p>
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      label-width="auto"
    >
      <template slot="form-fileUrl">
        <UploadFile
          accept=".png, .jpeg, .jpg"
          :acceptList="['image/jpeg', 'image/jpg', 'image/png']"
          acceptListMessage="仅支持上传jpg/jpeg/png类型的文件"
          :limit="1"
          :fileList="fileList"
          @getFileList="
            (val) => {
              fileList = val;
              $set(formData.data, 'fileUrl', val[0] ? val[0].url : '');
            }
          "
          isPreview
        >
          <el-button size="small" type="primary">点击上传</el-button>
        </UploadFile>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" v-preventReClick @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import api from '../service/api';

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
        fileList: [],
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: [
            {
              label: '存现金额',
              value: 'depAmount',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '存现日期',
              value: 'depDate',
              type: 'date',
              required: true,
              el: {
                clearable: true,
                type: 'date',
                valueFormat: 'yyyy-MM-dd HH:mm:ss',
                'default-time': '00:00:00',
              },
            },
            {
              label: '存现单',
              value: 'fileUrl',
              type: 'slot',
              required: true,
            },
          ],
        },
      };
    },
    async created() {
      this.formData.data = {
        id: this.updateRow.id,
        depAmount: this.updateRow.depAmount,
      };
    },
    methods: {
      ...mapActions('table', ['getTableData']),

      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await api.baseApi(this.formData.data, 'confirm');
                this.$message.success('操作成功');
                this.getTableData();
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
  .tips {
    color: #f55023;
    margin-bottom: 20px;
  }
</style>
