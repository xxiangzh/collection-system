// src/services/api.js

async function getVersion(key) {
    if(key === 'cur') return window.__APP_VERSION__
    try {
      const { protocol, host } = window.location;
      console.log(`${protocol}//${host}/version.json`);
      const response = await fetch(`${protocol}//${host}/version.json?${new Date().getTime()}`);
      if (!response.ok) throw new Error('Failed to fetch version.');
      const data = await response.json();
      return data.version;
    } catch (error) {
      console.error('Error fetching version:', error);
      return null; // 或者抛出错误，根据应用需求处理
    }
  }
  
  export { getVersion };
  