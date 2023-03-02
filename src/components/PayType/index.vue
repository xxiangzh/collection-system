<template>
  <div>
    <el-select
      v-if="showSelect"
      :value="form.payChannel"
      @input="(val) => $set(form, 'payChannel', val)"
      placeholder="请选择"
      style="width: 100%"
    >
      <el-option v-for="item in channelList" :key="item.value" :label="item.label" :value="item.value" />
    </el-select>
  </div>
</template>

<script>
  import pApi from '@/api/pay';
  import { useProject } from '@/hooks/event/useProject';

  const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';

  export default {
    props: {
      show: {
        type: Boolean,
        default: false,
      },
      form: {
        type: Object,
        default: () => {
          return {
            payChannel: '',
          };
        },
      },
      payChannelList: {
        default: null,
      },
      showSelect: {
        // 是否选择框
        type: Boolean,
        default: true,
      },
    },
    data() {
      return {
        channelList: {},
      };
    },
    async created() {
      if (this.showSelect) {
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        const channelList = await pApi.payChannel({ projectId: this.form.projectId || useProject().projectId });
        this.channelList =
          this.payChannelList || isLocalhost ? channelList : channelList.filter((i) => btnArr?.includes(i.baseCode));
      }
      this.$set(this.form, 'chargeChannel', 'WEB');
      this.$set(this.form, 'payChannel', this.channelList[0]?.value || this.form.payChannel);
    },
  };
</script>
