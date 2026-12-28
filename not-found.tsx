import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: "center", padding: "120px 16px" }}>
      <div style={{ fontSize: 64, marginBottom: 8 }}>✦</div>
      <h1 className="section-title">Card not found</h1>
      <p className="text-dim mt-8" style={{ maxWidth: "46ch", margin: "12px auto 24px" }}>
        This pull slipped out of the binder — the page you're after doesn't
        exist or has been rotated out.
      </p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/" className="btn btn-gold">
          Back to the vault
        </Link>
        <Link href="/faq" className="btn btn-outline">
          Shipping &amp; FAQ
        </Link>
      </div>
    </div>
  );
}
