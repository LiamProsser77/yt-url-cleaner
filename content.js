const HIDDEN_SELECTORS = [
  "ytd-display-ad-renderer",
  "ytd-promoted-sparkles-web-renderer",
  "ytd-promoted-video-renderer",
  "ytd-ad-slot-renderer",
  "yt-mealbar-promo-renderer",
  "ytd-statement-banner-renderer"
];

function removeAds() {
  for (const selector of HIDDEN_SELECTORS) {
    document.querySelectorAll(selector).forEach((element) => {
      element.remove();
    });
  }
}

const observer = new MutationObserver(() => {
  removeAds();
});

observer.observe(document, {
  childList: true,
  subtree: true
});

removeAds();
