import React from "react";
import LegalPage from "../../components/LegalPage";

export const metadata = {
  title: "Terms of Service | KOMA - Stack Pulse",
  description:
    "Terms of Service for the KOMA - Stack Pulse Android and web arcade game.",
};

export default function KomaTermsOfService() {
  return (
    <LegalPage title="KOMA Terms of Service" lastUpdated="December 29, 2026">
      <p>
        These Terms of Service apply to <strong>KOMA - Stack Pulse</strong>{" "}
        (&quot;the App&quot;, package ID <code>com.xforbs.koma</code>), an
        arcade puzzle game for Android and the web created by{" "}
        <strong>xforbes Labs</strong> (Ullas Kunder). By downloading or using
        the App, you agree to these terms.
      </p>

      <h2>1. License &amp; Acceptable Use</h2>
      <p>
        You are granted a limited, non-exclusive, non-transferable, revocable
        license to use the App for personal, non-commercial entertainment.
        Unauthorized copying, reverse-engineering, modification, or redistribution
        of the App or its assets is prohibited.
      </p>

      <h2>2. Local Gameplay &amp; Device Storage</h2>
      <p>
        KOMA - Stack Pulse operates offline without user accounts. High scores,
        lives timer state, and audio/haptic preferences are stored locally on
        your device. Clearing app data or uninstalling the App removes this
        local state.
      </p>

      <h2>3. Updates &amp; Availability</h2>
      <p>
        We may update, modify, or discontinue features of the App at any time to
        improve performance, gameplay balance, or platform compatibility.
      </p>

      <h2>4. Disclaimer &amp; Limitation of Liability</h2>
      <p>
        The App is provided &quot;as is&quot; without warranties of any kind. To
        the maximum extent permitted by applicable law, xforbes Labs is not
        liable for any indirect or incidental damages arising from your use of
        the App.
      </p>

      <h2>5. Contact</h2>
      <p>
        If you have questions about these Terms of Service, contact us at{" "}
        <a
          href="mailto:hello@xforbes.com"
          className="underline font-semibold"
        >
          hello@xforbes.com
        </a>{" "}
        or via{" "}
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
