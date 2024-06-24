<template>
  <div class="flex-between" style="width: 100%">
    <div style="display: flex; column-gap: 10px" v-if="leftButtons.length">
      <button-item v-for="item in leftButtons" :key="item.name" :item="item"></button-item>
    </div>

    <div style="display: flex; column-gap: 10px">
      <button-item v-for="item in rightButtons" :key="item.name" :item="item"></button-item>
    </div>
  </div>
</template>

<script>
  import ButtonItem from './ButtonItem.vue';

  const isLocalhost = import.meta.env.VITE_MODE_API_KEY === 'localhost';
  export default {
    components: { ButtonItem },
    props: {
      buttons: {
        type: Array,
        default: () => [],
      },
      groupOptions: {
        type: Object,
        default: () => ({}),
      },
    },
    data() {
      return {};
    },
    computed: {
      groupOptionsAll() {
        return {
          download: { name: '下载模板', position: 'right' },
          upload: { name: '导入', position: 'right' },
          export: { name: '导出', position: 'right' },
          print: { name: '打印', position: 'right' },
          ...this.groupOptions,
        };
      },
      leftButtons() {
        return this.transformButtons.filter((item) => item.position == null || item.position === 'left');
      },
      rightButtons() {
        return this.transformButtons.filter((item) => item.position === 'right');
      },
      transformButtons() {
        const result = [];
        const groupButtonsMap = new Map();
        this.buttons
          .filter((item) => this.hasPermission(item) && item.show !== false)
          .forEach((item) => {
            if (item.group) {
              const groupOption = this.groupOptionsAll[item.group];
              if (groupOption) {
                let buttonsGroup = groupButtonsMap.get(item.group);
                if (!buttonsGroup) {
                  buttonsGroup = {
                    group: item.group,
                    ...groupOption,
                    children: [],
                  };
                  groupButtonsMap.set(item.group, buttonsGroup);
                  result.push(buttonsGroup);
                }
                buttonsGroup.children.push(item);
              } else {
                result.push(item);
              }
            } else {
              result.push(item);
            }
          });
        return result;
      },
    },
    methods: {
      hasPermission({ permission: btnCode }) {
        if (!btnCode || isLocalhost) return true;
        const btnArr = this.$store.state.menu?.buttonData?.[this.$router.currentRoute.path]?.button || [];
        const isPermit = btnArr && btnArr.length && btnArr.includes(btnCode);
        return isPermit;
      },
    },
  };
</script>

<style scoped></style>
