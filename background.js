const RULESET = "minus_ai";

async function isOn() {
  return (await chrome.declarativeNetRequest.getEnabledRulesets()).includes(RULESET);
}

async function showState() {
  const on = await isOn();
  await chrome.action.setBadgeText({ text: on ? "" : "OFF" });
  await chrome.action.setTitle({ title: `Google Minus AI: ${on ? "on" : "off"}` });
}

chrome.action.onClicked.addListener(async () => {
  const key = (await isOn()) ? "disableRulesetIds" : "enableRulesetIds";
  await chrome.declarativeNetRequest.updateEnabledRulesets({ [key]: [RULESET] });
  await showState();
});

// Runs on every worker start; the listeners below wake the worker at browser start and install.
chrome.runtime.onStartup.addListener(showState);
chrome.runtime.onInstalled.addListener(showState);
