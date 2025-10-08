const FIVERR_URL = "https://www.fiverr.com/users/sehrishzarin/seller_dashboard";
const REFRESH_INTERVAL = 5 * 60 * 1000; // 5 minutes

chrome.runtime.onStartup.addListener(() => {
  chrome.tabs.create({ url: FIVERR_URL });
});

setInterval(() => {
  chrome.tabs.query({}, (tabs) => {
    const fiverrTab = tabs.find(t => t.url && t.url.includes("https://www.fiverr.com/users/sehrishzarin/seller_dashboard"));
    if (fiverrTab) {
      chrome.tabs.reload(fiverrTab.id);
    } else {
      chrome.tabs.create({ url: FIVERR_URL });
    }
  });
}, REFRESH_INTERVAL);
