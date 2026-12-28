import React from "react";
import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Privacy Policy | Plumb",
  description:
    "Privacy policy and data handling details for the Plumb UI Symmetry Checker & Alignment Grid Chrome Extension.",
};

export default function PlumbPrivacyPolicy() {
  return (
    <LegalPage title="Plumb Privacy Policy" lastUpdated="December 28, 2026">
      <p>
        Plumb (&quot;the Extension&quot;) is a lightweight browser extension that renders visual UI alignment grids, symmetry axes, baselines, and proportion guides on webpages for designers and developers.
      </p>
      <p>
        Your privacy is our priority. This Privacy Policy explains how Plumb handles data when you use the Extension.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        <strong>Short Answer: We do not collect, transmit, or store any personal data on external servers.</strong>
      </p>
      <p>
        Plumb operates 100% locally in your browser. It includes no analytics, no telemetry, no tracking, and makes zero external network requests.
      </p>

      <h2>2. How Your Preferences Are Stored</h2>
      <p>
        Plumb uses Chrome&apos;s built-in storage APIs solely to save your settings:
      </p>
      <ul>
        <li>
          <strong>Grid Preferences (<code>chrome.storage.sync</code>):</strong> Stores your chosen patterns, column count, gutter, margin, baseline, opacity, overlay color, and responsive auto-adapt toggle across your signed-in Chrome profile.
        </li>
        <li>
          <strong>Per-Site Prompt Dismissals (<code>chrome.storage.local</code>):</strong> Remembers hostnames where you clicked &quot;Don&apos;t ask on this site&quot; locally on your device.
        </li>
      </ul>
      <p>
        Uninstalling the Extension removes its local storage data from your browser.
      </p>

      <h2>3. Permissions Justification</h2>
      <p>
        Plumb requests only the minimum permissions required for its single purpose:
      </p>
      <ul>
        <li>
          <code>storage</code>: Saves your grid settings and per-site prompt preferences.
        </li>
        <li>
          <code>activeTab</code>: Reads the active tab&apos;s grid status when you open the popup or side panel.
        </li>
        <li>
          <code>scripting</code>: Injects the overlay script into the active tab if it was already open before the Extension was installed or reloaded.
        </li>
        <li>
          <code>sidePanel</code>: Opens Chrome&apos;s native Side Panel when you click &quot;Customize&quot;.
        </li>
        <li>
          Host access (<code>&lt;all_urls&gt;</code>): Allows you to inspect layout grids and UI symmetry on any website or local development server. Computed CSS layout properties (such as grid tracks, margins, and line-height) are inspected strictly in memory to render the SVG overlay and are never collected or transmitted.
        </li>
      </ul>

      <h2>4. Third-Party Data Sharing</h2>
      <p>
        Because Plumb does not collect any user data, we never sell, trade, or transfer any data to third parties. Plumb complies with the Chrome Web Store Developer Program Policies.
      </p>

      <h2>5. Contact Information</h2>
      <p>
        If you have any questions about this Privacy Policy or Plumb, please contact:
      </p>
      <ul>
        <li>
          <strong>Developer:</strong> Ullas Kunder
        </li>
        <li>
          <strong>Website:</strong>{" "}
          <a href="https://ullaskunder.com" target="_blank" rel="noopener noreferrer">
            https://ullaskunder.com
          </a>
        </li>
        <li>
          <strong>Email:</strong>{" "}
          <a href="mailto:ullaskunder3@gmail.com">ullaskunder3@gmail.com</a>
        </li>
        <li>
          <strong>Product Page:</strong>{" "}
          <a href="https://www.xforbes.com/plumb" target="_blank" rel="noopener noreferrer">
            https://www.xforbes.com/plumb
          </a>
        </li>
      </ul>
    </LegalPage>
  );
}
