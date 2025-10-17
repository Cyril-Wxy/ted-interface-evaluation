function initTask() {
  if (!localStorage.getItem('taskNumber')) {
    localStorage.setItem('taskNumber', '1');
  }
}

function getCurrentTask() {
  return localStorage.getItem('taskNumber');
}

function advanceToTask2() {
  localStorage.setItem('taskNumber', '2');
}

function resetTask(){
  localStorage.removeItem('taskNumber');
}

function clearRadioSelections() {
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('radio_')) {
      localStorage.removeItem(key);
    }
  });
}

// 页面跳转
function goToNextPage(currentPage) {
  const task = getCurrentTask();

  if (task === '1') {
    if (currentPage === '采样系统.html') {
      window.location.href = '运输系统.html';
    } else if (currentPage === '运输系统.html') {
      window.location.href = 'transition.html';
    } else if (currentPage === 'transition.html') {
      advanceToTask2();  
      clearRadioSelections();
      window.location.href = 'index.html';
    }
  } else if (task === '2') {
    if (currentPage === '采样系统.html') {
      window.location.href = '运输系统.html';
    } else if (currentPage === '运输系统.html') {
      window.location.href = 'ending.html';
    }
  }
}