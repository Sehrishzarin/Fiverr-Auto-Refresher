const FIVERR_URL = "https://www.fiverr.com/users/sehrishzarin/seller_dashboard";
const REFRESH_INTERVAL_MINUTES = 5; // every 5 minutes

// When extension is installed or Chrome starts, create alarm
chrome.runtime.onInstalled.addListener(() => {
  chrome.alarms.create("refreshFiverr", { periodInMinutes: REFRESH_INTERVAL_MINUTES });
  chrome.tabs.create({ url: FIVERR_URL });
});

chrome.runtime.onStartup.addListener(() => {
      chrome.tabs.create({ url: FIVERR_URL });
  chrome.alarms.create("refreshFiverr", { periodInMinutes: REFRESH_INTERVAL_MINUTES });
});

// Refresh Fiverr tab whenever the alarm triggers
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === "refreshFiverr") {
    chrome.tabs.query({}, (tabs) => {
      const fiverrTab = tabs.find(t => t.url && t.url.includes("fiverr.com/users/sehrishzarin"));
      if (fiverrTab) {
        chrome.tabs.reload(fiverrTab.id);
        incrementRefreshCount();
      } else {
        chrome.tabs.create({ url: FIVERR_URL });
        incrementRefreshCount();
      }
    });
  }
});

// Track refresh count
function incrementRefreshCount() {
  chrome.storage.local.get(["refreshCount"], (result) => {
    let count = result.refreshCount || 0;
    count++;
    chrome.storage.local.set({ refreshCount: count });
    console.log(`Fiverr refreshed ${count} times.`);
  });
}
