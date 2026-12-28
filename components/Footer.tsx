import Link from "next/link";
import { STORE } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: 12 }}>
              <span className="logo-mark">SD</span>
              <span className="logo-text">{STORE.name}</span>
            </div>
            <p>{STORE.tagline}</p>
            <p>{STORE.hotlineNote}</p>
          </div>
          <div className="footer-col">
            <h4>Shop</h4>
            <Link href="/">All products</Link>
            <Link href="/?cat=Pokemon%20Boxes">Pokemon boxes</Link>
            <Link href="/?cat=PSA%20Graded">PSA graded</Link>
            <Link href="/?cat=One%20Piece">One Piece</Link>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <Link href="/faq">FAQ &amp; shipping</Link>
            <Link href="/about">About us</Link>
            <a href={`mailto:${STORE.supportEmail}`}>{STORE.supportEmail}</a>
          </div>
          <div className="footer-col">
            <h4>Social</h4>
            <a href={STORE.instagram} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={STORE.twitter} target="_blank" rel="noopener noreferrer">
              X / Twitter
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {STORE.name}. All rights reserved.</span>
          <span>Sealed &amp; graded Japanese TCG, shipped from Tokyo, Japan.</span>
        </div>
      </div>
    </footer>
  );
}
