<template>
  <div>
    <el-tabs type="card" v-model="meterState" class="tabs-card mb-15">
      <el-tab-pane name="0">
        <span slot="label">待锁定<span class="badge ml-5">1</span></span>
      </el-tab-pane>
      <el-tab-pane name="1">
        <span slot="label">已锁定<span class="badge ml-5">1</span></span>
      </el-tab-pane>
      <el-tab-pane name="2">
        <span slot="label">已生成应收<span class="badge ml-5">1</span></span>
      </el-tab-pane>
    </el-tabs>
    <div class="operate-button">
      <el-button type="primary" @click="handleAction('lock')" v-if="meterState === '0'">锁定</el-button>
      <el-button type="primary" @click="handleAction('unlock')" v-if="meterState === '1'">解锁</el-button>
      <el-upload
        action="#"
        class="el-button el-button--default el-button--small is-plain"
        :http-request="({ file }) => upload({ file })"
        :show-file-list="false"
        v-if="meterState === '0'"
      >
        导入
      </el-upload>
      <el-button @click="() => exportFile()">导出</el-button>
      <el-button @click="() => exportTemplate()" v-if="meterState === '0'">下载模板</el-button>
    </div>
  </div>
</template>

<script lang="jsx">
  import { mapActions } from 'vuex';

  export default {
    name: 'Operation',
    computed: {
      meterState: {
        get() {
          return this.$store.state[this.$route.path].meterState;
        },
        set(value) {
          this.$store.commit(`${this.$route.path}/SET_STATUS`, value);
        },
      },
    },
    methods: {
      ...mapActions('upload', ['upload', 'exportFile', 'exportTemplate']),
      // 处理按钮的事件
      handleAction(evName) {
        this.$emit('behavior', evName);
      },
    },
  };
</script>
