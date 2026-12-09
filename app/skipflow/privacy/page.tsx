import React from "react";
import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Privacy Policy | SkipFlow",
  description: "Privacy policy and data handling details for the SkipFlow Chrome Extension.",
};

export default function SkipFlowPrivacyPolicy() {
  return (
    <LegalPage title="SkipFlow Privacy Policy" lastUpdated="December 9, 2026">
      <p>
        SkipFlow (&quot;the Extension&quot;) is a lightweight browser extension that lets you fast-forward and rewind HTML5 videos using customizable keyboard shortcuts.
      </p>

      <h2>1. Information We Collect</h2>
      <p><strong>Short Answer: We do not collect, transmit, or store any personal data on external servers.</strong></p>
      <p>
        SkipFlow runs entirely locally in your browser. It includes no analytics, no tracking, and makes zero external network requests.
      </p>

      <h2>2. Local Settings Storage</h2>
      <p>
        SkipFlow uses <code>chrome.storage.sync</code> solely to save your preferences (enabled state, seek step interval, OSD toggle, and custom keybindings) across your signed-in Chrome profile.
      </p>

      <h2>3. Permissions Justification</h2>
      <ul>
        <li><code>storage</code>: Used strictly to persist your keyboard shortcuts and seek preferences.</li>
        <li>Host access (<code>http://*/*</code>, <code>https://*/*</code>): Used only to run the local content script that detects HTML5 <code>&lt;video&gt;</code> elements and handles your seek keystrokes.</li>
      </ul>

      <h2>4. Third-Party Sharing</h2>
      <p>
        We do not collect, sell, or share any user data with third parties.
      </p>
    </LegalPage>
  );
}
