<template>
  <el-dialog :title="dialogTitle" lock-scroll class="normal-dialog" :visible.sync="dialogVisible" width="480px">
    <elm-form
      :ref-obj.sync="formData.ref"
      :data="form"
      :field-list="formData.fieldList"
      :rules="formData.rules"
      :list-type-info="listTypeInfo"
      label-width="140px"
    >
      <template v-slot:form-applyProjectsPre>
        <el-select
          v-model="form.applyProjectsPre"
          multiple
          collapse-tags
          placeholder="请选择适用范围"
          @change="hangleSelectChange"
          :class="{ 'hide-tag-delete': isUsed }"
        >
          <el-checkbox
            v-model="checkOption.checkAll"
            style="padding-left: 20px"
            :indeterminate="checkOption.indeterminate"
            @change="handleCheckAllChange"
            >全选</el-checkbox
          >
          <el-option
            v-for="item in listTypeInfo.applyProjects"
            :key="item.value"
            :label="item.label"
            :value="item.value"
            :disabled="usedApplyProjectsPre.includes(item.value)"
          >
          </el-option>
        </el-select>
      </template>
    </elm-form>
    <span slot="footer">
      <el-button type="primary" @click="handleClick('save')">确定</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { FIELD_LIST } from '../constant/dialogFields.js';
  import { useDictionary } from '@/hooks/data/useDictsData.js';
  import { baseApi } from '../service/api.js';

  export default {
    props: {
      showDialog: {
        type: Boolean,
        default: false,
      },
      dialogRow: {
        type: Object,
        default: null,
      },
    },
    computed: {
      dialogVisible: {
        get() {
          return this.showDialog;
        },
        set(val) {
          this.$emit('update:showDialog', val);
        },
      },
      dialogTitle() {
        return this.dialogRow.isEdit ? '修改配置' : '新建配置';
      },
      // 是否被引用
      isUsed() {
        return this.dialogRow.isEdit && this.dialogRow.isUsed;
      },
      usedApplyProjectsPre() {
        return (this.isUsed && this.dialogRow.applyProjects?.map((item) => item.projectId)) || [];
      },
    },
    watch: {
      'form.orgSource': {
        handler(val) {
          if (val) {
            // FIELD_LIST[1].el.disabled = false;
            // 收单机构
            this.getSelectData({
              apiName: 'paymentOrgList',
              params: { orgSource: val },
              format: false,
            }).then((res) => {
              const list = [];
              res.forEach((item) => {
                list.push({ label: item.name, value: item.id });
              });
              this.listTypeInfo.chargeOrgIdList = list;
              this.form.chargeOrgId = 8;
            });
          }
        },
        immediate: true,
      },
    },
    data() {
      return {
        formData: {
          ref: null,
          rules: {},
          fieldList: FIELD_LIST,
        },
        form: {
          orgSource: '', // 支付机构来源
          chargeOrgId: '', // 收单机构
          payWay: '', // 系统收款方式
          name: '', // 收款方式名称
          code: '', // 收款方式编码
          applyProjectsPre: [],
          applyProjects: [], // 适用范围
        },
        listTypeInfo: {
          orgSourceList: [],
          chargeOrgIdList: [],
          payWayList: [],
          applyProjects: [],
        },
        checkOption: {
          checkAll: false,
          indeterminate: false,
        },
      };
    },
    async created() {
      // 被引用的修改时只能修改适用范围
      this.formData.fieldList = this.formData.fieldList.map((field) => {
        const el = field.el ?? {};
        return {
          ...field,
          el: {
            ...el,
            disabled: field.value !== 'applyProjectsPre' ? el.disabled || this.isUsed : false,
          },
        };
      });
      // 支付机构来源
      this.listTypeInfo.orgSourceList = this.dealDictionary(await useDictionary('ORGSRC'));
      this.form.orgSource = 'SYSTEM';
      // 系统收款方式
      const res = await baseApi({ source: 'SYSTEM', isCustomizable: true }, 'paywayList');
      this.listTypeInfo.payWayList = res.data.map((item) => {
        return {
          label: item.name,
          value: item.code,
        };
      });

      // this.listTypeInfo.payWayList = this.dealDictionary(await useDictionary('PAYWAY'));
      // 适用范围
      const projectObj = await this.getSelectData({
        apiName: 'projectAllList',
        alias: { label: 'name', value: 'id' },
        format: true,
      });
      this.listTypeInfo.applyProjects = [];
      Object.keys(projectObj).forEach((item) => {
        this.listTypeInfo.applyProjects.push(projectObj[item]);
      });
      if (this.dialogRow?.isEdit) {
        const applyProjectsPre = [];
        this.dialogRow.applyProjects.forEach((item) => {
          applyProjectsPre.push(item.projectId);
        });
        this.form = { ...this.dialogRow, applyProjectsPre };
        this.hangleSelectChange();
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
      dealDictionary(obj) {
        const result = [];
        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            result.push(obj[key]);
          }
        }
        return result;
      },
      hangleSelectChange() {
        this.checkUsed();
        const len = this.form.applyProjectsPre.length;
        this.checkOption.indeterminate = len > 0 && len < this.listTypeInfo.applyProjects.length;
        this.checkOption.checkAll = len === this.listTypeInfo.applyProjects.length;
      },
      handleCheckAllChange(e) {
        this.form.applyProjectsPre = e ? this.listTypeInfo.applyProjects.map((item) => item.value) : [];
        this.hangleSelectChange();
      },
      // 原来的不能删除
      checkUsed() {
        const result = [...this.usedApplyProjectsPre];
        this.form.applyProjectsPre.forEach((i) => {
          if (!result.includes(i)) {
            result.push(i);
          }
        });
        this.form.applyProjectsPre = result;
      },
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.form.applyProjects = [];
                this.form.applyProjectsPre.forEach((item) => {
                  this.listTypeInfo.applyProjects.forEach((tem) => {
                    if (item === tem.value) {
                      this.form.applyProjects.push({ projectId: tem.value, projectName: tem.label });
                    }
                  });
                });
                if (this.dialogRow?.isEdit) {
                  await this.handleUpdate({
                    params: {
                      ...this.form,
                      id: this.dialogRow.id,
                    },
                    immediate: false,
                  });
                } else {
                  await this.handleSave({
                    params: {
                      ...this.form,
                    },
                    immediate: false,
                  });
                }
                this.dialogVisible = false;
                this.$emit('updateTable');
              }
            });
            break;
          case 'cancel':
            this.formData.ref.resetFields();
            this.dialogVisible = false;
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style lang="scss" scoped>
  ::v-deep .el-select.hide-tag-delete .el-select__tags .el-tag__close {
    display: none;
  }
</style>
