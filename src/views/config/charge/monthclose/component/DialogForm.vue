<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="1200px"
  >
    <div style="padding: 25px">
      <el-form :ref="formData.ref" :model="formData.data">
        <el-form-item
          label="月结模板名称"
          prop="templateName"
          label-width="110px"
          :rules="[{ required: true, message: `月结模板名称不能为空` }]"
        >
          <el-input
            v-model="formData.data.templateName"
            :maxlength="20"
            show-word-limit
            placeholder="请输入月结模板名称"
            style="width: 350px"
          />
        </el-form-item>
        <div style="padding: 25px 15px; background: #f3f4f6">
          <div style="display: flex; align-items: center; margin-bottom: 20px; justify-content: space-between">
            <span class="colorPrimary" style="font-size: 16px; font-weight: bold">请填写每个月月份自动月结时间</span>
            <div style="display: flex; justify-content: center; align-items: center; margin-right: 15px">
              <span style="margin-right: 10px; color: #333">自然月月结</span>
              <el-switch v-model="formData.data.isNature" @change="autoLastDate" style="zoom: 0.9" />
            </div>
          </div>
          <div style="display: flex; flex-wrap: wrap; margin-left: -10px">
            <el-form-item
              class="monthClass"
              :label="item.title"
              :prop="item.prop"
              label-width="70px"
              v-for="item in COLUMNS"
              :key="item.title"
              :rules="[{ required: true, message: `${item.title}月结时间不能为空` }]"
            >
              <el-date-picker
                :disabled="!(!disabledMonth.includes(item.month) && !formData.data.isNature)"
                :default-value="new Date(new Date().getFullYear(), item.month - 1, 1)"
                popper-class="autoMonthPicker"
                v-model="formData.data[item.prop]"
                format="MM-dd HH:mm:ss"
                @change="selectDate(formData.data[item.prop])"
                value-format="yyyy-MM-dd HH:mm:ss"
                type="datetime"
                placeholder="请选择自动月结时间"
                style="width: 200px"
                :picker-options="{
                  disabledDate(time) {
                    return new Date(time).getMonth() !== item.month - 1;
                  },
                }"
              />
            </el-form-item>
          </div>
        </div>
        <el-transfer
          :titles="['未选择物业项目', '已选择物业项目']"
          :button-texts="['', '']"
          v-model="transferSelectData"
          @change="transferChange"
          filterable
          :data="transferFilterData"
        >
          <template slot="left-footer">
            <div class="left-filter">
              <elm-form
                :ref-obj.sync="filterData.ref"
                :data="filterData.data"
                :field-list="filterData.fieldList"
                :rules="{}"
                :list-type-info="listTypeInfo"
                inline
                label-width="auto"
              ></elm-form>
            </div>
          </template>
        </el-transfer>
      </el-form>
    </div>
    <div class="foot-operation">
      <el-button type="primary" @click="handleClick('save')">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </div>
  </el-dialog>
</template>

<script lang="jsx">
  import { mapState, mapActions } from 'vuex';
  import { getMonthDays, formatTime, deepClone } from '@/utils/util';
  import { COLUMNS } from '../constant/columns';
  import Api from '../service/api';
  import { useDictionary } from '@/hooks/data/useDictsData.js';

  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    data() {
      return {
        COLUMNS,
        transferSelectData: [],
        transferData: [],
        listTypeInfo: {
          cityList: [],
          projectStateList: [],
        },
        formData: {
          ref: 'autoMonthRef',
          data: {
            isNature: false,
          },
        },
        filterData: {
          ref: null,
          data: {},
          fieldList: [
            {
              label: '项目状态',
              value: 'projectState',
              type: 'select',
              list: 'projectStateList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              event: 'projectStateChange',
              el: {
                filterable: true,
                clearable: true,
                placeholder: '请选择',
              },
            },
            {
              label: '城市',
              value: 'cityCode',
              type: 'select',
              list: 'cityList',
              defaultProps: {
                label: 'label',
                value: 'value',
              },
              event: 'cityChange',
              el: {
                filterable: true,
                clearable: true,
                placeholder: '请选择',
              },
            },
          ],
        },
        disabledMonth: [],
      };
    },
    computed: {
      // ...mapState('project', ['projectList']),
      ...mapState({
        tableData: (state) => state.table.tableData,
      }),
      transferFilterData() {
        const { projectState, cityCode } = this.filterData.data;
        return this.transferData.filter((item) => {
          return (
            ((cityCode == null || cityCode === '' || cityCode === item.cityCode) &&
              (projectState == null || projectState === '' || projectState === item.projectState)) ||
            this.transferSelectData.includes(item.key)
          );
        });
      },
    },
    watch: {
      'dialogData.show': {
        async handler(val) {
          if (val) {
            this.disabledMonth = [];
            // const usedProject = this.tableData
            //   .reduce((acc, cur) => {
            //     const arr = acc.concat(cur.projectInfos ?? []);
            //     return arr;
            //   }, [])
            //   .map((item) => item?.projectId);
            const projectList = await this.getSelectData({
              apiName: 'projectList',
              alias: { label: 'name', value: 'id' },
              format: true,
              keepRest: true,
              params: {},
            });
            this.projectList = projectList;
            this.transferData = Object.values(this.projectList)
              // .filter((project) => !usedProject.includes(project.value))
              .map((item) => {
                return {
                  key: item.value,
                  label: item.label,
                  cityCode: item.cityCode,
                  projectState: item.projectState,
                };
              });
            if (this.dialogData.type === 'update') {
              this.formData.data = deepClone(this.dialogData.data);
              if (this.dialogData.data.projectInfos) {
                this.dialogData.data.projectInfos.forEach((item) => {
                  if (!this.projectList[item.projectId]) {
                    this.transferData.push({
                      key: item.projectId,
                      label: item.projectName,
                    });
                  }
                });
                this.transferData = [
                  ...this.transferData,
                  // ...this.dialogData.data.projectInfos.map((item) => {
                  //   return {
                  //     key: item.projectId,
                  //     label: item.projectName,
                  //     disabled: !this.projectList[item.projectId],
                  //   };
                  // }),
                ];
                this.transferSelectData = this.dialogData.data.projectInfos.map((item) => item.projectId);
              }
              const { data: disabledMonth } = await Api.baseApi({ id: this.dialogData.data.id }, 'closeMonthList');
              this.disabledMonth = disabledMonth;
            }
          }
        },
      },
    },
    async created() {
      // 城市列表
      const [cityList, projectStateList] = await Promise.all([
        this.getSelectData({
          apiName: 'listCitiesByCurrentEmployee',
          alias: { label: 'text', value: 'code' },
        }),
        useDictionary('PRJST'),
      ]);
      this.listTypeInfo.cityList = cityList;
      this.listTypeInfo.projectStateList = projectStateList;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      transferChange(arr) {
        this.formData.data.projectInfos = arr
          .map((item) => {
            if (this.projectList[item]) {
              return {
                projectId: this.projectList[item].value,
                projectName: this.projectList[item].label,
              };
            }
            const o = this.dialogData.data?.projectInfos?.find((i) => i.projectId === item);
            if (o) {
              return {
                projectId: o.projectId,
                projectName: o.projectName,
              };
            }
            return '';
          })
          .filter(Boolean);
      },
      selectDate(curDate) {
        if (curDate) {
          const v = new Date(curDate);
          const y = v.getFullYear();
          const d = v.getDate();
          const h = v.getHours();
          const m = v.getMinutes();
          const s = v.getSeconds();
          COLUMNS.forEach((item) => {
            if (this.formData.data[item.prop]) return;
            this.$set(
              this.formData.data,
              item.prop,
              d > getMonthDays(y, item.month) ? '' : formatTime(`${y}-${item.month}-${d} ${h}:${m}:${s}`)
            );
          });
        }
      },
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.$refs[this.formData.ref].validate(async (valid) => {
              if (valid) {
                this.$emit('action', 'save', this.formData.data);
              }
            });
            break;
          case 'cancel':
            this.formData.data = {
              isNature: false,
            };
            this.transferSelectData = [];
            this.transferData = [];
            this.$nextTick(() => this.$refs[this.formData.ref].clearValidate());
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
      autoLastDate(val) {
        if (!val) return;
        const v = new Date();
        const y = v.getFullYear();
        COLUMNS.forEach((item) => {
          if (!this.disabledMonth.includes(item.month)) {
            this.$set(this.formData.data, item.prop, formatTime(`${y}-${item.month}-${getMonthDays(y, item.month)} 23:59:59`));
          }
        });
      },
    },
  };
</script>

<style lang="scss">
  .autoMonthPicker {
    .el-picker-panel__link-btn.el-button--text {
      display: none;
    }
    .el-date-picker__editor-wrap {
      &:nth-of-type(1) {
        display: none;
      }
    }
    .el-date-picker__header {
      .el-date-picker__header-label {
        &:nth-of-type(1) {
          display: none;
        }
      }
      .el-picker-panel__icon-btn {
        display: none;
      }
    }
  }
</style>
<style lang="scss" scoped>
  .normal-dialog::v-deep .el-dialog__body {
    padding: 0;
  }
  .el-form-item.monthClass {
    min-width: 25%;
  }
  ::v-deep .el-transfer {
    display: flex;
    align-items: center;
    margin-top: 25px;
    .el-transfer-panel__filter {
      width: 93.6%;
      .el-input__inner {
        border-radius: 0;
      }
    }
    .el-transfer-panel {
      width: 40%;
    }
    .el-transfer__buttons {
      display: flex;
      justify-content: center;
      align-items: center;
      width: 20%;
      .el-transfer__button {
        &:first-child {
          margin: 0;
          margin-right: 20px;
        }
      }
    }
  }
  ::v-deep .el-textarea .el-input__count {
    background-color: transparent;
  }

  ::v-deep {
    .el-transfer-panel__body {
      height: 324px;
      &.is-with-footer {
        height: 254px;
        margin-top: 70px;
      }
      &:not(.is-with-footer) .el-transfer-panel__list.is-filterable {
        height: 264px;
      }
    }
    .el-transfer-panel__footer {
      position: absolute;
      top: 40px;
      &::after {
        display: none;
      }
    }
    .left-filter {
      margin: 15px 15px 0;
      border-bottom: 1px solid #eee;
      .el-form-item {
        display: flex;
        margin-right: 0;
      }
      .el-select.el-select--small {
        width: 145px;
      }
    }
  }
</style>
