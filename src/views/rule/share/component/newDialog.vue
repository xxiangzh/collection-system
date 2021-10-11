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
  import { OR_NUM } from '@/enums/commonEnum';
  import { useProjectList, useProject } from '@/hooks/event/useProject';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { RULES, BTN_LIST, FIELD_LIST, FIELD_LIST2 } from '../constant/newAddDialogFields.js';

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
        if (this.updateRow?.detail) {
          return '查看分摊方案';
        }
        return this.updateRow?.isEdit ? '修改分摊方案' : `新建分摊方案`;
      },
      disabled() {
        return this.updateRow?.detail;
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
          fullMeterList: {}, // 全额仪表
          orList: OR_NUM,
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
            isEnable: 0, // 是否生效
            fullMeterId: '', // 全额仪表
            upperMeterId: undefined, // 差额上限仪表
            lowerMeterId: undefined, // 差额下限仪表
          },
        },
      };
    },
    watch: {
      // TODO: 待优化
      'formData.data.way': {
        handler(val) {
          if (val === 'SHBASE01') {
            this.formData.fieldList = FIELD_LIST;
          } else if (val === 'SHBASE02') {
            this.formData.fieldList = FIELD_LIST2;
          }
        },
      },
    },
    async created() {
      // if (!this.updateRow?.detail) {
      this.init();
      // }
    },
    async mounted() {
      if (this.updateRow?.isEdit) {
        const { projectId, projectName } = await useProject();
        this.formData.data = {
          ...this.updateRow,
          projectId,
          projectName,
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
      // 初始请求
      async init() {
        // 物业项目
        const { projectId, projectList } = await useProjectList();
        this.formData.data.projectId = projectId;
        this.listTypeInfo.projectList = projectList;

        // 分摊值计入
        this.listTypeInfo.shareValueList = await this.getSelectData({
          apiName: 'getProductList',
          params: { projectId },
        });

        // 分摊方式
        this.listTypeInfo.shareWaylist = await useDictionary('SHTYPE');
        this.listTypeInfo.shareTypeList = await useDictionary('SHBASE');
        // 获取仪表list
        this.listTypeInfo.fullMeterList = await this.getSelectData({
          apiName: 'getFullMeterList',
          params: { projectId },
          alias: {
            label: 'meterNo',
            value: 'id',
          },
        });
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
                      ...this.formData.data,
                      id: this.updateRow.id,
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
            console.log('cancel');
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
