"use client";

export function PrivacyChoices() {
  return (
    <button
      className="link-button"
      id="privacy-choices"
      onClick={() => window.dispatchEvent(new Event("swipeloop:privacy-choices"))}
    >
      Review privacy choices
    </button>
  );
}
