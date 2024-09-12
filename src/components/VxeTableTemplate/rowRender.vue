<script>
  export default {
    functional: true,
    props: {
      scope: Object,
      render: Function,
    },
    render: (h, ctx) => {
      const newH = function (...rest) {
        if ((rest[0] === 'el-button' || rest[0] === 'el-dropdown') && rest[1]?.attrs) {
          rest[1].attrs.renderRow = ctx.props.scope.row;
        }
        if (
          ['el-input', 'el-select', 'el-input-number', 'el-date-picker', 'el-time-picker'].includes(rest[0]) &&
          rest[1]?.attrs
        ) {
          rest[1].attrs.fieldTitle = ctx.props.scope.column.label;
        }

        return h.apply(this, rest);
      };
      return ctx.props.render(newH, ctx.props.scope);
    },
  };
</script>
