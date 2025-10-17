const Logger = (() => {
  const logs = JSON.parse(localStorage.getItem('userLogs') || '[]');
  let pageEnterTime = Date.now();
  let lastScrollY = window.scrollY;

  // 工具函数：获取元素的简要信息
  function getElementInfo(el) {
    return {
      tag: el.tagName,
      id: el.id || '',
      class: el.className || '',
      name: el.name || '',
      text: (el.innerText || el.value || '').slice(0, 100).trim(),
    };
  }

  // 记录日志
  function logEvent(type, extra = {}) {
    const entry = {
      time: new Date().toISOString(),
      page: decodeURIComponent(location.pathname),
      type,
      ...extra
    };
    logs.push(entry);

    localStorage.setItem('userLogs', JSON.stringify(logs));
    console.log('[LOG]', entry); 
  }

  // 点击事件
  document.addEventListener('click', (e) => {
    const el = e.target;
    const info = getElementInfo(el);
    logEvent('click', { ...info });
  });

  // 滚动事件
  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (!scrollTimer) {
      scrollTimer = setTimeout(() => {
        scrollTimer = null;
        logEvent('scroll', {
          scrollY: window.scrollY,
          delta: window.scrollY - lastScrollY
        });
        lastScrollY = window.scrollY;
      }, 300); // 节流间隔：300ms
    }
  });


  window.addEventListener('DOMContentLoaded', () => {
  const scrollContainers = document.querySelectorAll('.left-panel, .right-panel');

  scrollContainers.forEach(container => {
    let lastScrollTop = container.scrollTop;

    container.addEventListener('scroll', () => {
      const scrollY = container.scrollTop;
      const delta = scrollY - lastScrollTop;
      lastScrollTop = scrollY;

      logEvent('scroll', {
        container: container.className,
        scrollY,
        delta
        });
      });
    });
  });

  // 页面卸载时记录停留时间
  window.addEventListener('beforeunload', () => {
    const duration = Date.now() - pageEnterTime;
    logEvent('unload', { durationMs: duration });
    // 写入 localStorage
    localStorage.setItem('userLogs', JSON.stringify(logs));
  });

  // 暴露接口（可扩展上传、导出等）
  return {
    getLogs: () => logs,
    exportLogs: () => JSON.stringify(logs, null, 2),
  };
})();