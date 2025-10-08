chrome.storage.local.get(["refreshCount"], (result) => {
  document.getElementById("count").textContent = result.refreshCount || 0;
});
