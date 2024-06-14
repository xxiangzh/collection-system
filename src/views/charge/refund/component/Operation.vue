<template>
  <div class="operate-button">
    <elm-buttons
      :groupOptions="{}"
      :buttons="[
        {
          name: '批量审核',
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
      ]"
    >
    </elm-buttons>
  </div>
  <!--
<div class="operate-button">
    <el-button type="primary" v-permission="'BATCH_AUDIT'" @click="$emit('action', 'examineBatch')">批量审核</el-button>
    <el-button v-permission="'RE_BATCH_AUDIT'" @click="$emit('action', 'reExamineBatch')">批量反审</el-button>
  </div>
-->
</template>

<script>
  export default {
    name: 'Operation',
  };
</script>
