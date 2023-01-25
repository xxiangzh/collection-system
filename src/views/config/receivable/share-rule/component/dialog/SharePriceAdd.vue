<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogVisible"
    width="800px"
  >
    <div style="margin-bottom: 15px">
      <el-button type="primary" @click="formData.tableData.push({})"> 添加行 </el-button>
    </div>
    <el-form ref="form" :model="formData">
      <elm-table border :columns="columns" :data="formData.tableData" :highlight-current-row="false" :showPagination="false" />
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="handleClick('save')" v-preventReClick :disabled="formData.tableData.length === 0">
        保存
      </el-button>
      <el-button @click="handleClick('cancel')">取消</el-button>
    </span>
  </el-dialog>
</template>

<script lang="jsx">
  import ElmPopover from '@/components/Elm-popover/index.vue';
  import { useDictionary } from '@/hooks/data/useDictsData';
  import { fetch } from '../../service/interactors';

  export default {
    name: 'SharePriceAdd',
    props: ['dialogData'],
    data() {
      return {
        dialogVisible: false,
        unitList: [],
        formData: {
          tableData: [],
        },
        columns: [
          {
            label: '名称',
            prop: 'name',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`tableData.${$index}.${column.property}`}
                rules={{ required: true, message: `请输入${column.label}` }}
              >
                <el-input v-model={row[column.property]} clearable placeholder={`请输入${column.label}`} />
              </el-form-item>
            ),
          },
          {
            label: '单位',
            prop: 'unit',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`tableData.${$index}.${column.property}`}
                rules={{ required: true, message: `请选择${column.label}` }}
              >
                <el-select v-model={row[column.property]} style="width: 100%">
                  {Object.values(this.unitList).map((item) => (
                    <el-option label={item.label} value={item.value} />
                  ))}
                </el-select>
              </el-form-item>
            ),
          },
          {
            label: '单价',
            prop: 'price',
            showOverflowTooltip: true,
            render: (h, { $index, row, column }) => (
              <el-form-item
                prop={`tableData.${$index}.${column.property}`}
                rules={{ required: true, message: `请输入${column.label}` }}
              >
                <el-input
                  v-model={row[column.property]}
                  placeholder={`请输入${column.label}`}
                  v-inputLimit={{ limit: 10, type: '+', min: 0 }}
                  clearable
                />
              </el-form-item>
            ),
          },
          {
            label: '操作',
            width: 70,
            render: (h, { $index, row }) => (
              <div>
                {row?.id ? (
                  <ElmPopover
                    uniqueId={$index}
                    buttonType="text"
                    message="此操作将删除该数据, 是否继续?"
                    on-confirm={async () => {
                      row?.id && (await fetch({ id: row.id }, 'shareRulePriceDelete'));
                      this.formData.tableData.splice($index, 1);
                    }}
                  />
                ) : (
                  <el-button
                    style="margin: 0 10px"
                    type="text"
                    size="medium"
                    on-click={async () => {
                      this.formData.tableData.splice($index, 1);
                    }}
                  >
                    删除
                  </el-button>
                )}
              </div>
            ),
          },
        ],
      };
    },
    methods: {
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              this.$refs.form.validate(async (valid) => {
                if (!valid) return;
                await fetch(
                  {
                    shareRulePriceList: this.formData.tableData.map((i) => ({ ...i, projectId: this.dialogData.data.projectId })),
                  },
                  'shareRulePriceSave'
                );
                this.$message.success('操作成功');
                this.handleClick('cancel');
              });
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            setTimeout(() => {
              this.$emit('input', false);
            }, 500);
            break;
          default:
            break;
        }
      },
    },
    created() {
      this.$nextTick(async () => {
        this.dialogVisible = true;
        this.unitList = await useDictionary('CSTUT');
        this.formData.tableData = await fetch({ id: this.dialogData.data.projectId }, 'shareRulePriceList');
      });
    },
  };
</script>
