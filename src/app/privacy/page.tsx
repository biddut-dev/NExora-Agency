import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NEXORA Agency",
};

export default function PrivacyPage() {
  return (
    <div className="py-16 px-6 max-w-3xl mx-auto min-h-[70vh] flex flex-col justify-center">
      <h1 className="text-3xl font-black font-display text-gradient-gold mb-6 border-b border-border-glass pb-4">
        Privacy Policy
      </h1>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        Effective Date: June 18, 2026
      </p>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        At Nexora Agency, we prioritize the protection of your personal information. This policy governs how we collect, process, and secure details when you interact with our website, request consultations, or submit feedback testimonials.
      </p>
      <h3 className="text-base font-bold text-text-white mt-6 mb-2">1. Data Capture Parameters</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        We capture data submitted explicitly via contact request forms (Name, Email, Phone, Project requirements) and testimonials forms (Client name, ratings, review comments).
      </p>
      <h3 className="text-base font-bold text-text-white mt-6 mb-2">2. Data Security</h3>
      <p className="text-text-muted text-sm leading-relaxed mb-4">
        Captured records are stored securely in MongoDB Atlas using encrypted SSL socket channels. We do not sell or lease user information to third-party databases.
      </p>
    </div>
  );
}
