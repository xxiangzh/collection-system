<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    :width="dialogWidth"
    append-to-body
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
    >
      <template v-slot:form-address>
        <el-image v-if="dialogData.isAllocate || dialogData.isDetail" :src="formData.data.address" class="avatar" />
        <UploadFile
          v-else
          :multiple="false"
          :accept="'.jpg, .png'"
          :acceptList="['image/png', 'image/jpeg']"
          :acceptListMessage="'附件只允许.png和.jpg格式'"
          :maxSize="5"
          :showFileList="false"
          @getFileList="
            (val) => {
              $set(formData.data, 'address', val.length > 0 ? val[val.length - 1].url : '');
              formData.ref.validateField('address');
            }
          "
        >
          <el-image v-if="formData.data.address" :src="formData.data.address" class="avatar" />
          <div v-else class="avatar-uploader">
            <i class="el-icon-plus avatar-uploader-icon"></i>
            <span>上传照片</span>
          </div>
        </UploadFile>
      </template>
    </elm-form>
    <el-transfer
      v-if="dialogData.isAllocate || dialogData.isDetail"
      :titles="['未选择物业项目', '已选择物业项目']"
      :button-texts="['', '']"
      v-model="transferSelectData"
      filterable
      :data="transferData"
    />
    <span slot="footer" class="flex-center">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { useProjectList } from '@/hooks/event/useProject';
  import Api from '../service/api';

  export default {
    name: 'DialogCreate',
    props: {
      dialogData: {
        type: Object,
        default: () => ({}),
      },
    },
    computed: {
      dialogTitle() {
        return this.dialogData?.isAllocate ? '分配物业项目' : this.dialogData?.isDetail ? '查看详情' : '新建';
      },
      dialogWidth() {
        return this.dialogData?.isAllocate || this.dialogData?.isDetail ? '720px' : '400px';
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          projectList: [],
        },
        formData: {
          data: {},
          ref: null,
          rules: [],
          btnList: [],
          fieldList: [
            {
              label: 'Logo',
              value: 'address',
              type: 'slot',
              required: true,
            },
          ],
        },
        transferData: [],
        logoProjectVOList: [],
        transferSelectData: [],
      };
    },
    async created() {
      if (this.dialogData?.isAllocate || this.dialogData?.isDetail) {
        this.logoProjectVOList = this.dialogData.data.logoProjectVOList ?? [];
        const { data: allocateProjectList } = await Api.baseApi({}, 'getAllocateProject');
        const { projectList } = await useProjectList();
        this.transferData = Object.values(projectList)
          .filter(
            ({ value }) =>
              allocateProjectList.find(({ id }) => id === value) ||
              this.logoProjectVOList.find(({ projectId }) => projectId === value)
          )
          .map((item) => ({
            key: item.value,
            label: item.label,
            disabled: this.dialogData?.isDetail,
          }));
        this.transferSelectData = this.logoProjectVOList.map((item) => item.projectId);
        this.formData.data = {
          ...this.formData.data,
          ...this.dialogData.data,
        };
      }
    },
    methods: {
      ...mapActions('table', ['getTableData']),
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await Api.baseApi(
                  {
                    ...this.formData.data,
                    logoId: this.formData.data.id,
                    logoProjectList: this.transferData
                      .filter((item) => {
                        const originInclude = this.logoProjectVOList.find(({ projectId }) => projectId === item.key);
                        const currentInclude = this.transferSelectData.includes(item.key);
                        return (originInclude || currentInclude) && !(originInclude && currentInclude);
                      })
                      .map((item) => {
                        const res = {
                          projectId: item.key,
                          projectName: item.label,
                          isValid: this.transferSelectData.includes(item.key),
                        };
                        if (!res.isValid) {
                          res.id = this.logoProjectVOList.find(({ projectId }) => projectId === item.key)?.id;
                        }
                        return res;
                      }),
                  },
                  this.dialogData?.isAllocate ? 'allocate' : 'save'
                );
                this.$message.success('操作成功');
                this.$emit('input', false);
                this.getTableData();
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
  .avatar-uploader {
    width: 80px;
    height: 80px;
    background: #00000005;
    border-radius: 2px;
    border: 1px dashed #00000026;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    .avatar-uploader-icon {
      font-size: 18px;
    }
  }
  ::v-deep.avatar {
    overflow: visible;
    img {
      max-height: 80px;
    }
  }
  ::v-deep {
    .el-transfer-panel {
      width: 272px;
    }
    .el-transfer-panel__filter.el-input {
      width: 240px;
    }
  }
</style>
