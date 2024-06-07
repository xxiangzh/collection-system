<template>
  <div>
    <div class="operate-button">
      <elm-buttons
        :groupOptions="{
          rec: { name: '生成应收', type: 'primary' },
        }"
        :buttons="[
          {
            name: '批量反冲',
            click: () => {
              handleAction('batchRecoil');
            },
            permission: 'RECOIL',
            type: 'primary',
          },
          {
            name: '批量生成应收',
            click: () => {
              handleAction('batchGenRec');
            },
            type: 'primary',
            permission: 'BATCH_RECEIVABLE',
            group: 'rec',
          },
          {
            name: '手动生成应收',
            click: () => {
              handleAction('handleRec');
            },
            type: 'primary',
            permission: 'HANDLE_REC',
            group: 'rec',
          },
          {
            name: ' 提前生成应收 ',
            click: () => {
              handleAction('beforehandRec');
            },
            type: 'primary',
            permission: 'BEFORE_REC',
            group: 'rec',
          },
          { name: '初始化模板下载', click: showDialogFun, permission: 'DOWNLOAD', group: 'download' },
          { name: '初始化数据导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload(file) },
          {
            name: '批量打印当月通知单',
            click: () => {
              handleAction('batchPrint');
            },
            permission: 'BATCH_PRINT',
            group: 'print',
          },
          {
            name: '合并打印',
            click: () => {
              handleAction('mergePrint');
            },
            permission: 'MERGE_PRINT',
            group: 'print',
          },
          {
            name: '预收导入',
            permission: 'ADVANCE_IMPORT',
            group: 'upload',
            click: ({ file }) => handleUpload(file, 'advance-import'),
          },
          {
            name: '预收下载模版',
            click: () => exportTemplateFun({ typeName: 'advance-download' }),
            permission: 'ADVANCE_DOWNLOAD',
            group: 'download',
          },
          {
            name: '收款',
            click: () => {
              handleAction('billNew');
            },
            permission: 'BILL_NEW',
          },
        ]"
      >
      </elm-buttons>
    </div>
    <!--
<div class="operate-button">
      <el-button @click="handleAction('batchRecoil')" v-permission="'RECOIL'" type="primary">批量反冲</el-button>
      <el-button @click="handleAction('batchGenRec')" type="primary" v-permission="'BATCH_RECEIVABLE'">批量生成应收</el-button>
      <el-button @click="handleAction('handleRec')" type="primary" v-permission="'HANDLE_REC'">手动生成应收</el-button>
      <el-button @click="handleAction('beforehandRec')" type="primary" v-permission="'BEFORE_REC'"> 提前生成应收 </el-button>
      <el-button @click="showDialogFun" v-permission="'DOWNLOAD'">初始化模板下载</el-button>
      <el-upload action="#" style="margin: 0 10px" :http-request="({ file }) => handleUpload(file)" :show-file-list="false">
        <el-button v-permission="'IMPORT'">初始化数据导入</el-button>
      </el-upload>
      <el-button @click="handleAction('batchPrint')" v-permission="'BATCH_PRINT'">批量打印当月通知单</el-button>
      <el-button @click="handleAction('mergePrint')" v-permission="'MERGE_PRINT'">合并打印</el-button>
      <el-upload
        action="#"
        style="margin: 0 10px"
        :http-request="({ file }) => handleUpload(file, 'advance-import')"
        :show-file-list="false"
      >
        <el-button v-permission="'ADVANCE_IMPORT'">预收导入</el-button>
      </el-upload>
      <el-button @click="() => exportTemplateFun({ typeName: 'advance-download' })" v-permission="'ADVANCE_DOWNLOAD'"
        >预收下载模版</el-button
      >
      <el-button @click="handleAction('billNew')" v-permission="'BILL_NEW'">收款</el-button>
    </div>
-->
    <el-dialog
      @close="handleClick('cancel')"
      title="初始化模板下载"
      lock-scroll
      class="normal-dialog"
      :visible.sync="dialogVisible"
      width="400px"
      top="300px"
    >
      <elm-form
        :ref-obj.sync="formData.ref"
        :data="formData.data"
        :field-list="fieldList"
        :rules="formData.rules"
        :list-type-info="listTypeInfo"
        @handleClick="handleClick"
        label-width="80px"
      />
      <span slot="footer" class="dialog-footer">
        <el-button type="primary" @click="handleClick('save')" v-preventReClick>确认</el-button>
        <el-button @click="handleClick('cancel')">取消</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';
  import { useProject } from '@/hooks/event/useProject';

  export default {
    name: 'Operation',
    data() {
      return {
        dialogVisible: false,
        listTypeInfo: {
          productSelectList: [],
        },
        formData: {
          ref: null,
          rules: {},
          data: {},
        },
        fieldList: [
          {
            label: '收费项',
            value: 'productIds',
            type: 'cascader',
            list: 'productSelectList',
            el: {
              props: {
                multiple: true,
                children: 'products',
                label: 'name',
                value: 'id',
                emitPath: false,
              },
              'collapse-tags': true,
              clearable: true,
              'popper-class': 'max-height-500',
            },
          },
        ],
      };
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      ...mapActions('selects', ['getSelectData']),

      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
      async handleUpload(file, typeName = '') {
        await this.upload({
          file,
          projectId: useProject().projectId,
          typeName,
          configParams: {
            timeout: 5 * 60 * 1000,
            retry: 0,
          },
        });
        this.$store.dispatch(`table/getTableData`);
      },
      async exportTemplateFun(params = {}) {
        await this.exportTemplate({
          projectId: useProject().projectId,
          ...params,
        });
      },
      // 处理表单点击事件
      async handleClick(evName) {
        switch (evName) {
          case 'save':
            try {
              await this.exportTemplateFun(this.formData.data);
              this.$message.success('操作成功');
              this.handleClick('cancel');
            } catch (error) {
              console.log(error);
            }
            break;
          case 'cancel':
            this.dialogVisible = false;
            this.formData.ref.resetFields();
            break;
          default:
            break;
        }
      },
      async showDialogFun() {
        this.dialogVisible = true;
        this.listTypeInfo.productSelectList = await this.getSelectData({
          apiName: 'feeCategoriesProducts',
          params: {
            projectId: useProject().projectId,
          },
          keepRest: true,
          format: false,
        });
      },
    },
  };
</script>

<style lang="scss" scoped>
  .operate-button {
    display: flex;
  }
</style>
