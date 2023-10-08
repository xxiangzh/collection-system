<template>
  <div>
    <DialogProgress :show="dialogProgress" :isComplete="isProgressComplete" @after="afterProgressComplete" />
  </div>
</template>

<script>
  import Api from '../service/api';

  export default {
    props: {
      dialogData: {
        type: Array,
        default: () => [],
      },
    },
    data() {
      return {
        dialogProgress: false,
        isProgressComplete: false,
      };
    },
    mounted() {
      this.start();
    },
    methods: {
      async start() {
        try {
          this.dialogProgress = true;
          await Api.baseApi(
            this.dialogData.map((_) => _.id),
            'depositmanually'
          );
          this.isProgressComplete = true;
        } catch (error) {
          this.dialogProgress = false;
          this.isProgressComplete = false;
        }
      },
      afterProgressComplete() {
        this.dialogProgress = false;
        this.$message.success('操作成功');
        this.$emit('input', false);
        this.isProgressComplete = false;
      },
    },
  };
</script>

<style></style>
