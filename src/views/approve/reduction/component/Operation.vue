<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量审批',
          type: 'primary',
          permission: 'BATCH_AUDIT',
          click: () => {
            $emit('action', 'examineBatch');
          },
        },
        {
          name: '批量反审',
          permission: 'RE_BATCH_AUDIT',
          click: () => {
            $emit('action', 'reExamineBatch');
          },
        },
        {
          name: '查询欠费状态',
          permission: 'QUERY_ARREARS',
          click: () => {
            $emit('action', 'queryArrears');
          },
        },
        {
          name: '导出',
          click: () => {
            exportFile();
          },
          permission: 'EXPORT',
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
      ...mapActions('upload', ['exportFile']),
    },
  };
</script>
