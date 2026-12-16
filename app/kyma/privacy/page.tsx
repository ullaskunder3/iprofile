import React from "react";
import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Privacy Policy | KYMA",
  description:
    "Privacy policy and data handling details for the KYMA Android and web arcade game.",
};

export default function KymaPrivacyPolicy() {
  return (
    <LegalPage title="KYMA Privacy Policy" lastUpdated="December 16, 2026">
      <p>
        KYMA (&quot;the App&quot;, package ID <code>com.xforbs.kyma</code>) is a
        falling-block arcade game built for Android and the web. Your privacy is
        important to us, and KYMA is designed to work without collecting
        personal information.
      </p>

      <h2>1. Information We Collect</h2>
      <p>
        <strong>
          Short Answer: We do not collect, transmit, or sell any personal data.
        </strong>
      </p>
      <p>
        KYMA does not require an account, login, or registration. The App
        includes no third-party advertising SDKs, no behavioral analytics, and no
        user tracking.
      </p>

      <h2>2. Local Device Storage</h2>
      <p>
        KYMA stores your local high score (<code>kyma_best_score</code>) and
        audio/mute preferences strictly on your device using browser{" "}
        <code>localStorage</code>. This data never leaves your device and is
        removed if you clear app data or uninstall the App.
      </p>

      <h2>3. Device Features &amp; Permissions</h2>
      <ul>
        <li>
          <strong>Haptic Feedback:</strong> Used locally on supported devices
          for tactile gameplay feedback during drops, clears, and milestones.
        </li>
        <li>
          <strong>Native Share:</strong> Invoked only when you explicitly tap
          the Share Score action to share your score through your device&apos;s
          native share sheet.
        </li>
        <li>
          <strong>Audio Synthesis:</strong> All sound effects are generated
          procedurally on-device using the Web Audio API with no microphone
          access or audio recording.
        </li>
      </ul>

      <h2>4. Third-Party Services</h2>
      <p>
        KYMA does not share user data with third parties. When loaded on the web
        or in WebView, standard font stylesheets may be requested from Google
        Fonts or Fontshare; no personal identifiers are attached by the App.
      </p>

      <h2>5. Contact</h2>
      <p>
        If you have questions about this Privacy Policy or KYMA&apos;s closed
        testing program, you can reach us via{" "}
        <a
          href="https://www.xforbes.com"
          className="underline font-semibold"
        >
          xforbes.com
        </a>
        .
      </p>
    </LegalPage>
  );
}
