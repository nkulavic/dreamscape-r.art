import Script from "next/script";

/**
 * LeadConnector chat widget. Rendered by the public Footer, so it stays off
 * the admin panel and the printable /marketing collateral.
 */
export default function ChatWidget() {
  return (
    <Script
      id="leadconnector-chat-widget"
      src="https://widgets.leadconnectorhq.com/loader.js"
      data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
      data-widget-id="6b34709a455e0a90c9ac0fbe"
      strategy="afterInteractive"
    />
  );
}
