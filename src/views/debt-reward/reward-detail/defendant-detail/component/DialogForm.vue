<template>
  <el-dialog
    :title="dialogTitle"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog form-dialog"
    :visible.sync="dialogVisible"
    width="400px"
  >
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="80px"
      @handleEvent="handleEvent"
    />
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/fields.jsx';
  import { useProjectList } from '@/hooks/event/useProject';

  export default {
    name: 'DialogForm',
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: {
          projectList: [],
          buildingsList: [],
          spaceList: [],
          customerList: [],
        },
        form: {},
        formData: {
          ref: null,
          rules: {},
          btnList: [],
          fieldList: FIELD_LIST,
        },
      };
    },
    computed: {
      dialogTitle() {
        return '新建涉诉客户';
      },
    },
    async created() {
      const { projectId, projectList } = await useProjectList();
      this.listTypeInfo.projectList = projectList;
      this.form = {
        ...this.form,
        projectId,
      };
      this.handleEvent('projectId', projectId);
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', {
        handleSave: 'saveData',
      }),
      async handleEvent(ev) {
        switch (ev) {
          case 'projectId':
            await this.getBuildingsList();
            if (this.form.buildingId) {
              this.form.buildingId = '';
              this.handleEvent('buildingId');
            }
            break;
          case 'buildingId':
            await this.getSpaceList();
            if (this.form.spaceId) {
              this.form.spaceId = '';
              this.handleEvent('spaceId');
            }
            break;
          case 'spaceId':
            await this.getCustomerList();
            this.form.chargeObjectId = this.listTypeInfo.spaceList[this.form.spaceId]?.sourceId;
            this.form.chargeObjectType = this.listTypeInfo.spaceList[this.form.spaceId]?.type;
            if (this.form.customerId) {
              this.form.customerId = '';
              this.handleEvent('customerId');
            }
            break;
          case 'customerId':
            this.form.customerType = this.listTypeInfo.customerList[this.form.customerId]?.type;
            break;
          default:
            break;
        }
      },
      async getBuildingsList() {
        this.listTypeInfo.buildingsList = this.form.projectId
          ? await this.getSelectData({
              apiName: 'buildingsList',
              params: { projectId: this.form.projectId },
              keepRest: true,
            })
          : [];
      },
      async getSpaceList() {
        this.listTypeInfo.spaceList = this.form.buildingId
          ? await this.getSelectData({
              apiName: 'spaceList',
              params: { projectId: this.form.projectId, buildingId: this.form.buildingId },
              alias: { label: 'fullName', value: ['sourceId', 'type'] },
              keepRest: true,
            })
          : [];
      },
      async getCustomerList() {
        this.listTypeInfo.customerList = (this.listTypeInfo.spaceList[this.form.spaceId]?.customers ?? []).reduce((res, item) => {
          res[item.id] = item;
          return res;
        }, {});
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleSave({
                  params: {
                    ...this.form,
                  },
                });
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
