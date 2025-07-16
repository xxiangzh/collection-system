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
      @handleClick="handleClick"
      label-width="80px"
    >
      <template v-slot:form-region>
        <el-cascader
          ref="cascader"
          v-model="formData.data.region"
          :options="listTypeInfo.areaData"
          :props="{
            label: 'name',
            value: 'code',
            checkStrictly: true,
            children: 'subAdminAreas',
          }"
          clearable
          filterable
          popper-class="popper-class"
        ></el-cascader>
      </template>
    </elm-form>
    <template v-slot:footer>
      <el-button type="primary" @click="handleClick('save')" :loading="disableSubmit">保存</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </template>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import api from '../constant/api';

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
        // 禁止重复提交
        disableSubmit: false,
        listTypeInfo: {
          list: [],
          areaData: [],
        },
        formData: {
          ref: null,
          data: {},
          rules: {},
          btnList: [],
          fieldList: {
            projectName: {
              label: '物业项目',
              value: 'projectName',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            chargeObjectName: {
              label: '计费对象',
              value: 'chargeObjectName',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            customerName: {
              label: '客户名称',
              value: 'customerName',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            region: {
              label: '省市区',
              value: 'region',
              required: true,
              type: 'slot',
            },
            receiverDetailAddress: {
              label: '详细地址',
              value: 'receiverDetailAddress',
              type: 'input',
              required: true,
            },
            waybillNo: {
              label: '运单单号',
              value: 'waybillNo',
              type: 'input',
              required: true,
            },
            comment: {
              label: '备注',
              value: 'comment',
              type: 'input',
              el: {
                type: 'textarea',
                clearable: true,
                maxlength: 255,
              },
            },
          },
        },
      };
    },
    computed: {
      dialogTitle() {
        return this.updateRow.source === 'waybillNo' ? '修改运单号' : '修改收件人地址';
      },
    },
    async created() {
      const keys = Object.keys(this.formData.fieldList);
      if (this.updateRow.source === 'edit') {
        keys.forEach((key) => {
          this.formData.fieldList[key].show = key === 'waybillNo' ? false : true;
        });
      } else {
        keys.forEach((key) => {
          this.formData.fieldList[key].show = key === 'waybillNo' ? true : false;
        });
      }
      const { province, city, area, remark } = this.updateRow;
      this.formData.data = { ...this.updateRow, comment: remark, region: [province, city, area].filter((item) => item !== '') };
      const { data } = await api.baseApi({}, 'tenement');
      this.listTypeInfo.areaData = data;
    },
    methods: {
      ...mapActions('selects', ['getSelectData']),
      ...mapActions('updates', ['updateData']),

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                this.disableSubmit = true;
                try {
                  const { id, emsRecordId, receiverDetailAddress, waybillNo, comment, region } = this.formData.data;
                  await this.updateData({
                    params: {
                      id,
                      emsRecordId,
                      receiverDetailAddress,
                      waybillNo,
                      comment,
                      province: region?.[0],
                      city: region?.[1],
                      area: region?.[2],
                      type: this.updateRow.source,
                      receiverProvinceCityArea: this.$refs.cascader?.getCheckedNodes()[0]?.pathLabels.join('') || '',
                    },
                  });
                  this.$emit('input', false);
                } catch (error) {
                  this.disableSubmit = false;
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
<style>
  .popper-class .el-cascader-panel {
    max-height: 50vh !important;
    overflow: auto;
  }
</style>
