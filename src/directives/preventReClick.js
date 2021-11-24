import Vue from 'vue';

const preventReClick = function () {
  Vue.directive('preventReClick', {
    bind(el, binding) {
      el.addEventListener('click', function () {
        if (!el.disabled) {
          el.disabled = true;
          setTimeout(function () {
            el.disabled = false;
          }, binding.value || 1000);
        }
      });
    },
  });
};

export default preventReClick;
