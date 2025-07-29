<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '新建',
          type: 'primary',
          icon: 'el-icon-plus',
          permission: 'CREATE',
          click: () => {
            handleAction('create');
          },
        },
        {
          name: '下载导入模板',
          click: () => {
            exportTemplate();
          },
          permission: 'DOWNLOAD',
          group: 'download',
        },
        { name: '导入', permission: 'IMPORT', group: 'upload', click: ({ file }) => handleUpload({ file }) },
        {
          name: '导出',
          permission: 'EXPORT',
          click: () => {
            exportFile();
          },
          group: 'export',
        },
      ]"
    >
    </elm-buttons>
  </div>
</template>

<script>
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    methods: {
      ...mapActions('upload', ['exportFile', 'exportTemplate', 'upload']),
      ...mapActions('table', ['getTableData']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('action', evName);
      },
      async handleUpload({ file }) {
        await this.upload({ file });
        this.$store.dispatch(`table/getTableData`);
      },
    },
  };
</script>
