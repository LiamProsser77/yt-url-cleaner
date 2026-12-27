const TRACKING_PARAMETERS = [
  "si",
  "feature",
  "pp",
  "ab_channel",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term"
];

function cleanYouTubeUrl(rawUrl) {
  try {
    const url = new URL(rawUrl);

    if (
      !url.hostname.endsWith("youtube.com") &&
      !url.hostname.endsWith("youtu.be")
    ) {
      return null;
    }

    let changed = false;

    for (const parameter of TRACKING_PARAMETERS) {
      if (url.searchParams.has(parameter)) {
        url.searchParams.delete(parameter);
        changed = true;
      }
    }

    for (const parameter of [...url.searchParams.keys()]) {
      if (parameter.startsWith("utm_")) {
        url.searchParams.delete(parameter);
        changed = true;
      }
    }

    if (changed) {
      return url.toString();
    }

    return null;
  } catch {
    return null;
  }
}

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  if (details.frameId !== 0) return;

  const cleanedUrl = cleanYouTubeUrl(details.url);

  if (cleanedUrl && cleanedUrl !== details.url) {
    chrome.tabs.update(details.tabId, {
      url: cleanedUrl
    });
  }
});
