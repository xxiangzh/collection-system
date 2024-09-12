<template>
  <elm-table border :columns="innerColumns" :data="parent[children]" :highlight-current-row="false" max-height="500px" />
</template>

<script lang="jsx">
  const _INNER_OBJ = { categoryId: '', sharingNo: '', sharingRatio: '' };
  export default {
    props: {
      parent: {
        type: Object,
        default: () => ({}),
      },
      children: {
        type: String,
        default: 'children',
      },
      productSelectList: {
        type: Object,
        default: () => ({}),
      },
      disabled: Boolean,
    },
    created() {
      this.$nextTick(this.checkChildren);
    },
    watch: {
      parent() {
        this.$nextTick(this.checkChildren);
      },
    },
    computed: {
      innerColumns() {
        return [
          this.parent?.isCategory
            ? {
                label: '收费类别',
                prop: 'categoryId',
                minWidth: 120,
                render: (h, { row }) =>
                  !this.disabled ? (
                    <el-select style="width:100%" v-model={row.categoryId} disabled={!this.parent?.isCategory}>
                      {Object.values(this.productSelectList).map((item) => (
                        <el-option label={item.name} value={item.id} />
                      ))}
                    </el-select>
                  ) : (
                    <span>{this.productSelectList[row.categoryId]?.label}</span>
                  ),
              }
            : null,
          {
            label: '商户编号',
            prop: 'sharingNo',
            render: (h, { row }) => (!this.disabled ? <el-input v-model={row.sharingNo} /> : <span>{row.sharingNo}</span>),
          },
          {
            label: '分账比例',
            prop: 'sharingRatio',
            render: (h, { row }) =>
              !this.disabled ? (
                <el-input v-model={row.sharingRatio} v-inputLimit={{ limit: 2, type: '+', min: 0, max: 100 }}>
                  <template slot="append">%</template>
                </el-input>
              ) : (
                <span>{row.sharingRatio}%</span>
              ),
          },
          !this.disabled && !this.parent.disabled
            ? {
                label: '操作',
                width: 80,
                render: (h, { $index, row }) => {
                  const children = this.parent[this.children];
                  return (
                    <div>
                      {children?.length === 1 ? null : (
                        <i
                          class="el-icon-remove icon-class"
                          on-click={() => {
                            children?.splice($index, 1);
                          }}
                        />
                      )}
                      {children?.length < 10 && $index === children?.length - 1 ? (
                        <i
                          class="el-icon-circle-plus icon-class"
                          on-click={() =>
                            children?.push({
                              ..._INNER_OBJ,
                              keyId: `child${new Date().getTime()}`,
                              parentId: row.parentId,
                            })
                          }
                        />
                      ) : null}
                    </div>
                  );
                },
              }
            : null,
        ].filter((item) => item);
      },
    },
    methods: {
      checkChildren() {
        if (!this.parent[this.children]) {
          this.$set(this.parent, this.children, []);
        }
        if (this.parent[this.children].length === 0) {
          // eslint-disable-next-line vue/no-mutating-props
          this.parent[this.children].push({
            ..._INNER_OBJ,
            parentId: this.parent.keyId,
            keyId: `child${new Date().getTime()}`,
          });
        }
      },
    },
  };
</script>

<style></style>
