import Vue from 'vue';

const preventReClick = Vue.directive('preventReClick', {
  inserted(el, binding) {
    el.addEventListener('click', function () {
      el.addEventListener('click', () => {
        if (!el.disabled) {
          el.disabled = true;
          el.style.cursor = 'not-allowed';
          el.style.opacity = '0.5';
          setTimeout(() => {
            el.disabled = false;
            el.style.cursor = '';
            el.style.opacity = 1;
          }, binding.value || 1000);
        }
      });
    });
  },
});

export default preventReClick;
