const settings = {
  menuBg: '#FFF', // 菜单栏背景色
  menuText: '#666', // 菜单字体颜色
  menuActiveText: '#333333', // 菜单选中字体颜色
  horizontalMenuActiveText: 'rgba(45,116,218,0.65)',
  title: '田丁收费系统',
  logoUrl: new URL('../assets/logo.png', import.meta.url),
  globalRouteAuth: ['/', '/error-page/403', '/error-page/404', '/index', '/error-page/:status', '/ebank/index'],
  systemId: 35,
};
export default settings;
