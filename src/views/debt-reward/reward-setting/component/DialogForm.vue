<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show" width="570px">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="125px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-configDetailList>
        <AccrualGroup
          ref="accrualGroupRef"
          :data="formData.data.configDetailList"
          :initListTypeInfo="listTypeInfo"
        ></AccrualGroup>
      </template>
    </elm-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" :loading="loading">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/fields';
  import AccrualGroup from './AccrualGroup/index.vue';

  export default {
    name: 'DialogForm',
    components: { AccrualGroup },
    provide() {
      return {
        dataForm: this.formData.data,
      };
    },
    props: ['dialogData'],
    data() {
      return {
        allProjectObj: {},
        categoriesList: [],
        categoriesProducts: [],
        listTypeInfo: {
          productSelectList: [],
          projectList: {},
          billTypeList: [
            { label: '租户级', value: '1' },
            { label: '项目级', value: '2' },
          ],
        },
        formData: {
          ref: null,
          data: {
            billType: '1',
            clearName: '',
            projectId: '',
            configDetailList: [],
          },
          rules: {},
          btnList: [],
          fieldList: FIELD_LIST,
        },
        loading: false,
      };
    },
    async created() {
      // 赋值
      if (this.dialogData.type === 'update') {
        this.formData.data = { ...this.formData.data, ...this.dialogData.data };
        if (this.formData.data?.projectDTOList.length > 0) {
          const [{ projectId, projectName }] = this.formData.data.projectDTOList;
          this.formData.data.projectId = projectId;
          this.formData.data.projectName = projectName;
        }
        this.formData.data.configDetailList = this.formData.data.configDetailList.map((item) => ({
          ...item,
          billTypeIdArr: item.billTypeList?.map((i) => i.billTypeId) ?? [],
          billMonthArr: item.billMonthRange === 2 ? item.billMonth.split('~') : [],
        }));
      }

      // 表单初始化
      this.handleFields(this.formData.data);
      // 批量请求选项
      const [projectList, categoriesList] = await Promise.all([
        this.getSelectData({
          apiName: 'projectAllList',
          alias: { label: 'name', value: 'id' },
          format: true,
        }),
        this.getSelectData({
          apiName: 'feeCategoriesList',
          keepRest: true,
          format: false,
        }),
      ]);
      this.listTypeInfo.projectList = projectList;
      this.categoriesList = categoriesList;
      if (this.formData.data.billType === '2') {
        await this.getProductSelectList(this.formData.data.projectId);
      } else {
        this.listTypeInfo.productSelectList = this.categoriesList;
      }
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),

      async getProductSelectList(projectId) {
        this.categoriesProducts = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: { projectId },
          keepRest: true,
          format: false,
        });
        this.listTypeInfo.productSelectList = this.categoriesProducts;
      },

      // 表单显示联动
      handleFields(item) {
        // 项目级时显示 物业项目
        this.$findItem(this.formData.fieldList, 'projectId').show = item.billType === '2';
      },

      async handleEvent(ev, val) {
        switch (ev) {
          case 'billType':
            this.formData.data.projectId = '';
            this.formData.data.projectName = '';
            this.formData.data.configDetailList.forEach((item) => {
              item.billTypeIdArr = [];
            });
            this.listTypeInfo.productSelectList = val === '2' ? [] : this.categoriesList;
            // 项目级时显示 物业项目
            this.$findItem(this.formData.fieldList, 'projectId').show = val === '2';
            break;
          case 'projectId':
            this.formData.data.configDetailList.forEach((item) => {
              item.billTypeIdArr = [];
            });
            this.formData.data.projectName = this.listTypeInfo.projectList[val].label;
            // 请求对应收费项
            await this.getProductSelectList(val);
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            await Promise.all([this.formData.ref.validate(), this.$refs.accrualGroupRef.validate()]);
            try {
              this.loading = true;
              this.allProjectObj = {};
              this.listTypeInfo.productSelectList.forEach((i) => {
                this.allProjectObj[i.id] = { id: i.id, name: i.name };
                if (i?.products) {
                  i.products.forEach((item) => {
                    this.allProjectObj[item.id] = { id: item.id, name: item.name };
                  });
                }
              });
              const { projectId, projectName } = this.formData.data;
              const configDetailList = this.formData.data.configDetailList.map((item) => ({
                ...item,
                billTypeList: item.billTypeIdArr.map((i) => ({
                  billTypeId: i,
                  billName: this.allProjectObj[i].name,
                })),
                billMonth: item.billMonthRange === 2 ? item.billMonthArr.join('~') : item.billMonth,
              }));
              const params = {
                ...this.formData.data,
                projectDTOList: projectId ? [{ projectId, projectName }] : [],
                configDetailList,
              };
              const errorCallback = ({ message }) => {
                this.$refs.accrualGroupRef?.errorCheckCode(message);
              };
              if (this.dialogData.type === 'create') {
                await this.saveData({ params, configParams: { errorCallback } });
              } else if (this.dialogData.type === 'update') {
                await this.updateData({ params, configParams: { errorCallback } });
              }
              this.$emit('input', false);
            } finally {
              this.loading = false;
            }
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
  // .el-date-picker-hide-header {
  //   &.el-date-range-picker {
  //     width: 323px;
  //     .el-picker-panel__body {
  //       min-width: 100%;
  //       .el-date-range-picker__content {
  //         &.is-right {
  //           display: none;
  //         }
  //         &.is-left {
  //           width: 100%;
  //           border-right: none
  //         }
  //       }
  //     }
  //   }
  //   .el-date-picker__header, .el-date-range-picker__header{
  //     display: none;
  //   }
  // }
</style>
<style lang="scss" scoped>
  ::v-deep .el-dialog {
    width: fit-content;
  }
</style>
