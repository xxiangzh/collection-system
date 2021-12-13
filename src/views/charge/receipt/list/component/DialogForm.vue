<template>
  <el-dialog
    @close="handleClick('cancel')"
    :title="dialogData.title"
    lock-scroll
    class="normal-dialog"
    :visible.sync="dialogData.show"
    width="450px"
  >
  </el-dialog>
</template>

<script lang="jsx">
  export default {
    name: 'DialogForm',
    props: ['dialogData'],
    // watch: {
    //   'dialogData.show': {
    //     async handler(val) {
    //       if (val) {

    //       }
    //     },
    //   },
    // },
    methods: {
      // 处理表单点击事件
      handleClick(evName) {
        switch (evName) {
          case 'cancel':
            this.$set(this.dialogData, 'show', false);
            break;
          default:
            break;
        }
      },
    },
  };
</script>
