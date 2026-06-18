import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | NEXORA Agency",
};

export default function TermsPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto min-h-[70vh] flex flex-col justify-center">
      <h1 className="text-3xl font-black font-display text-gradient-gold mb-6 border-b border-border-glass pb-4">
        Terms of Service
      </h1>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        Effective Date: June 18, 2026
      </p>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        By accessing this website, requesting project estimates, or using the Nexora AI Guide Chatbot, you agree to comply with our general service guidelines.
      </p>
      <h3 className="text-base font-bold text-text-white mt-6 mb-2">1. Scope of Service</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        Nexora Agency provides digital consulting, technical search optimization, web software development, and network threat pen-testing audits. Individual agreements are governed by binding Service Level Agreement (SLA) contract clauses.
      </p>
      <h3 className="text-base font-bold text-text-white mt-6 mb-2">2. Liability</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        Nexora Agency operates in good faith, and does not accept liability for direct or indirect damage resulting from system vulnerability patches or third-party server hosting outages.
      </p>
    </div>
  );
}
