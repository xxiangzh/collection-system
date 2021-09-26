<template>
  <el-dialog
    :title="dialogTitle"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="450px"
    @close="handleClick('cancel')"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      :btnList="formData.btnList"
      @handleClick="handleClick"
      label-width="140px"
      :disabled="disabled"
    >
      <template v-slot:form-isEnable>
        <el-radio v-for="(i, index) in listTypeInfo.orList" :key="index" v-model="formData.data.isEnable" :label="i.value">{{
          i.label
        }}</el-radio>
      </template>
    </elm-form>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { OR } from '@/enums/commonEnum';
  import { useProjectList } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { RULES, BTN_LIST, FIELD_LIST } from '../constant/newAddDialogFields.js';

  export default {
    name: 'DialogForm',
    props: {
      dialogRow: {
        type: Object,
        default: () => {},
      },
    },
    computed: {
      dialogTitle() {
        if (this.dialogRow?.detail) return '查看分摊方案';
        return this.dialogRow?.isEdit ? '修改分摊方案' : `新建分摊方案`;
      },
      disabled() {
        return this.dialogRow?.detail;
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          projectList: [], // 物业项目
          shareValueList: [], // 分摊值计入
          shareWaylist: [], // 分摊方式
          shareTypeList: [], // 分摊基数类型
          orList: OR,
        },

        formData: {
          ref: null,
          rules: RULES,
          btnList: BTN_LIST,
          fieldList: FIELD_LIST,
          data: {
            projectId: '', // 物业项目
            name: '', // 分摊方案名称
            code: '', // 分摊方案编码
            type: '', // 分摊方式
            way: '', // 分摊基数类型
            productId: '', // 分摊值计入
            isEnable: false, // 是否生效
            fullMeterId: '', // 全额仪表
            upperMeterId: '', // 差额上限仪表
            lowerMeterIds: '', // 差额下限仪表
          },
        },
      };
    },
    async created() {
      // 物业项目
      const { projectId, projectList } = await useProjectList();
      this.formData.data.projectId = projectId;
      this.listTypeInfo.projectList = projectList;

      // 分摊值计入
      // this.listTypeInfo.shareValueList = await this.getSelectData({
      //   apiName: 'getProductList',
      //   params: { projectId },
      // });

      // 分摊方式
      this.listTypeInfo.shareWaylist = await useDictionary('SHTYPE');
      this.listTypeInfo.shareTypeList = await useDictionary('SHBASE');
    },
    mounted() {
      if (this.dialogRow?.isEdit) {
        this.form = {
          ...this.dialogRow,
        };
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
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                // 修改
                if (this.dialogRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.formData.data,
                      id: this.dialogRow.id,
                    },
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.formData.data,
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
