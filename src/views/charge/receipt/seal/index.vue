<template>
  <div>
    <search-form-prefix />
    <div class="table-content">
      <page-table @action="handleEvent" />
    </div>
    <dialog-form @action="handleEvent" :dialogData="dialogFormData" />
    <el-dialog width="350px" title="印章详情" :visible.sync="dialogDetailData.show" lock-scroll>
      <el-image
        :preview-src-list="[dialogDetailData.data.attachmentUrl ? dialogDetailData.data.attachmentUrl.split('+++++')[1] : '']"
        :src="dialogDetailData.data.attachmentUrl ? dialogDetailData.data.attachmentUrl.split('+++++')[1] : ''"
      />
    </el-dialog>
  </div>
</template>

<script>
  import { mapState, mapActions } from 'vuex';
  import pageTable from './component/Table.vue';
  import DialogForm from './component/DialogForm.vue';
  import { FIELD_LIST } from './constant/fields';

  export default {
    components: {
      pageTable,
      DialogForm,
    },
    data() {
      return {
        dialogFormData: {
          show: false,
          title: '',
          type: '',
          data: {},
          fieldList: FIELD_LIST,
        },
        dialogDetailData: {
          show: false,
          type: '',
          data: {},
        },
      };
    },
    computed: {
      ...mapState('common', ['keywords']),
    },
    methods: {
      ...mapActions('saves', ['saveData']),
      ...mapActions('updates', ['updateData']),
      ...mapActions('deletes', ['deleteData']),
      /**
       * @add 新建
       * @update 编辑
       * @detail 详情
       * @del 删除
       * @save 保存
       */
      async handleEvent(type, value) {
        switch (type) {
          case 'add':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: '新建印章',
              data: {
                projectId: this.keywords?.projectId,
              },
            };
            break;
          case 'update':
            this.dialogFormData = {
              ...this.dialogFormData,
              type,
              show: true,
              title: '编辑印章',
              data: value,
            };
            break;
          case 'detail':
            this.dialogDetailData = {
              ...this.dialogDetailData,
              type,
              show: true,
              data: value,
            };
            break;
          case 'del':
            await this.deleteData({ id: value.id });
            this.dialogFormData.show = false;
            break;
          case 'save':
            switch (this.dialogFormData.type) {
              case 'add':
                await this.saveData({ params: value });
                break;
              case 'update':
                await this.updateData({ params: value });
                break;
              default:
                break;
            }
            this.dialogFormData.show = false;
            break;
          default:
            break;
        }
      },
    },
  };
</script>
