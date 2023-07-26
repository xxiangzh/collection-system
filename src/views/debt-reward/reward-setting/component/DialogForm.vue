<template>
  <el-dialog :title="dialogData.title" lock-scroll class="normal-dialog" :visible.sync="dialogData.show">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="formData.data"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :btnList="formData.btnList"
      :list-type-info="listTypeInfo"
      label-width="110px"
      @handleClick="handleClick"
      @handleEvent="handleEvent"
    >
      <template v-slot:form-conditionLine>
        <div class="conditionLine">条件字段</div>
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

  export default {
    name: 'DialogForm',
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
          clearTypeList: [
            { label: '本金', value: '1' },
            { label: '违约金', value: '2' },
          ],
          rangeList: [
            { label: '早于', value: -1 },
            { label: '等于', value: 0 },
            { label: '晚于', value: 1 },
            { label: '范围于', value: 2 },
          ],
        },
        formData: {
          ref: null,
          data: {
            billType: '1',
            clearName: '',
            clearType: '1',
            billMonthRange: -1,
            billMonth: null,
            billMonthArr: [],
            billYear: null,
            billTypeIdRange: 0,
            billTypeIdArr: [],
            projectId: '',
            penalInput: '违约金',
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
        this.formData.data.billTypeIdArr = this.formData.data.billTypeList.map((i) => i.billTypeId);
        this.formData.data.billMonthArr = this.formData.data.billMonthRange === 2 ? this.formData.data.billMonth.split('~') : [];
      }

      // const _currentData = this.dialogData.type === 'create' ? this.formData.data : this.dialogData.data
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
        // 租户级 / 奖励类别是违约金 / 项目级存在项目，显示 收费类别
        this.$findItem(this.formData.fieldList, 'billTypeIdRange').show =
          item.billType === '1' || item.clearType === '2' || (item.billType === '2' && item.projectId);
        // 奖励类别是本金，显示 计费月份
        this.$findItem(this.formData.fieldList, 'billMonthRange').show = item.clearType === '1';
        // 收费类别，根据奖励类别对应显示
        const _appendItems = this.$findItem(this.formData.fieldList, 'billTypeIdRange').appendItems;
        this.$findItem(_appendItems, 'penalInput').show = item.clearType === '2';
        this.$findItem(_appendItems, 'billTypeIdArr').show = item.clearType === '1';
        // 计费月份显示月份还是月份范围
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[0].show = item.billMonthRange !== 2;
        this.$findItem(this.formData.fieldList, 'billMonthRange').appendItems[1].show = item.billMonthRange === 2;
      },

      async handleEvent(ev, val) {
        switch (ev) {
          case 'billType':
            this.formData.data.projectId = '';
            this.formData.data.projectName = '';
            this.formData.data.billTypeIdArr = [];
            this.listTypeInfo.productSelectList = val === '2' ? [] : this.categoriesList;
            // 项目级时显示 物业项目
            this.$findItem(this.formData.fieldList, 'projectId').show = val === '2';
            // 租户级 或者 奖励类别是违约金，显示 收费类别
            this.$findItem(this.formData.fieldList, 'billTypeIdRange').show = val === '1' || this.formData.data.clearType === '2';
            break;
          case 'projectId':
            this.formData.data.billTypeIdArr = [];
            this.formData.data.projectName = this.listTypeInfo.projectList[val].label;
            // 项目级选择完项目，显示 收费类别
            this.$findItem(this.formData.fieldList, 'billTypeIdRange').show = this.formData.data.billType === '2' && val;
            // 奖励类别是本金，请求对应收费项
            if (this.formData.data.clearType === '1') await this.getProductSelectList(val);
            break;
          case 'clearType':
            this.formData.data.billMonthRange = -1;
            this.formData.data.billMonth = null;
            this.formData.data.billMonthArr = [];
            this.formData.data.billTypeIdArr = [];
            // 奖励类别是本金，显示 计费月份
            this.$findItem(this.formData.fieldList, 'billMonthRange').show = val === '1';
            const _appendItems = this.$findItem(this.formData.fieldList, 'billTypeIdRange').appendItems;
            this.$findItem(_appendItems, 'penalInput').show = val === '2';
            this.$findItem(_appendItems, 'billTypeIdArr').show = val === '1';
            break;
          case 'billMonthRange':
            this.$findItem(this.formData.fieldList, ev).appendItems[0].show = val !== 2;
            this.$findItem(this.formData.fieldList, ev).appendItems[1].show = val === 2;
            if (val !== 2) {
              this.formData.data.billMonthArr = [];
            } else {
              this.formData.data.billMonth = null;
            }
            break;
          default:
            break;
        }
      },
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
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
                  const params = {
                    ...this.formData.data,
                    projectDTOList: projectId ? [{ projectId, projectName }] : [],
                    billTypeList: this.formData.data.billTypeIdArr.map((i) => ({
                      billTypeId: i,
                      billName: this.allProjectObj[i].name,
                    })),
                    billMonth:
                      this.formData.data.billMonthRange === 2
                        ? this.formData.data.billMonthArr.join('~')
                        : this.formData.data.billMonth,
                  };
                  if (this.dialogData.type === 'create') {
                    await this.saveData({ params });
                  } else if (this.dialogData.type === 'update') {
                    await this.updateData({ params });
                  }
                  this.$emit('input', false);
                } finally {
                  this.loading = false;
                }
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
  .conditionLine {
    color: $--color-text-primary;
    font-size: 12px;
    font-weight: bold;
    padding: 8px 10px;
    background-color: #f5f7fa;
    box-shadow: 0px 1px 0px 0px #eeeeee;
    margin-bottom: 18px;
  }
</style>
