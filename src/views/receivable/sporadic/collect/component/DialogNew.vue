<template>
  <el-dialog
    title="新增零星收款"
    @close="handleClick('cancel')"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="820px"
  >
    <div>
      <!-- <el-form>
        <el-form-item>
          <div>物业项目：{{ projectName }} </div>
        </el-form-item>
        <el-form-item label="客户名称"> name <el-button>修改</el-button> </el-form-item>
        <el-form-item label="收费对象"><el-input style="width: 300px"></el-input> </el-form-item>
        <el-form-item label="计价方案">
          <el-button type="primary"> + 选择方案 </el-button>
          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="日期" width="180"> </el-table-column>
            <el-table-column prop="name" label="姓名" width="180"> </el-table-column>
            <el-table-column prop="address" label="地址"> </el-table-column>
          </el-table>
        </el-form-item>
        <el-form-item label="收费金额"><el-input style="width: 300px"></el-input> </el-form-item>
        <el-form-item label="收款方式">
          <el-radio-group v-model="resource">
            <el-radio label="扫码支付"></el-radio>
            <el-radio label="现金支付"></el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form> -->
      <div>物业项目：{{ projectName }} </div>
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="formData.fieldList"
        :list-type-info="listTypeInfo"
        :rules="formData.rules"
      >
        <template v-slot:form-customerName>
          <div v-if="true">{{ formData.data.customerName }}</div>
          <div v-else><el-button type="primary"> + 选择客户 </el-button></div>
        </template>
        <template v-slot:form-jijiafangan>
          <el-button type="primary"> + 选择方案 </el-button>
          <el-table :data="tableData" style="width: 100%">
            <el-table-column prop="date" label="日期" width="180"> </el-table-column>
            <el-table-column prop="name" label="姓名" width="180"> </el-table-column>
            <el-table-column prop="address" label="地址"> </el-table-column>
          </el-table>
        </template>
        <template v-slot:form-shoukuanfangshi>
          <el-radio-group v-model="resource">
            <el-radio label="扫码支付"></el-radio>
            <el-radio label="现金支付"></el-radio>
          </el-radio-group>
        </template>
      </elm-form>
    </div>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')">提交</el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'DialogNew',
    props: {
      updateRow: {
        type: Object,
        default: () => {},
      },
    },
    data() {
      return {
        dialogVisible: true,
        listTypeInfo: [],
        formData: {
          ref: null,
          data: {},
          rules: {},
          fieldList: [
            {
              label: '客户名称',
              value: 'customerName',
              type: 'slot',
              required: true,
            },
            {
              label: '收费对象',
              value: 'chargeObject',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '计价方案',
              value: 'jijiafangan',
              type: 'slot',
              required: true,
            },
            {
              label: '收款金额',
              value: 'shoukuanjine',
              type: 'input',
              required: true,
              el: {
                disabled: true,
              },
            },
            {
              label: '收款方式',
              value: 'shoukuanfangshi',
              type: 'slot',
              required: true,
            },
          ],
        },
        projectName: '',
        resource: '扫码支付',
        tableData: [
          {
            date: '2016-05-02',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1518 弄',
          },
          {
            date: '2016-05-04',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1517 弄',
          },
          {
            date: '2016-05-01',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1519 弄',
          },
          {
            date: '2016-05-03',
            name: '王小虎',
            address: '上海市普陀区金沙江路 1516 弄',
          },
        ],
      };
    },
    computed: {},
    mounted() {
      this.init();
    },
    methods: {
      ...mapActions('updates', {
        handleUpdate: 'updateData',
      }),
      init() {
        this.projectName = useProject().projectName;
      },

      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.formData.ref.resetFields();
            this.$emit('input', false);
            break;
          case 'save':
            this.formData.ref.validate(async (valid) => {
              if (valid) {
                await this.handleUpdate({
                  params: {
                    deductionAmount: this.form.deductionAmount,
                    ids: [this.form.id],
                  },
                });
                this.$emit('input', false);
              }
            });
            break;
          default:
            break;
        }
      },
    },
  };
</script>

<style></style>
