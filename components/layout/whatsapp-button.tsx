"use client";

import { FaCommentDots, FaFacebookF, FaWhatsapp } from "react-icons/fa";
import Script from "next/script";
import { useState } from "react";

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="fixed bottom-3 right-6 z-50 flex flex-col-reverse items-end gap-3">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls="chat-options"
          aria-label={isOpen ? "Close chat options" : "Open chat options"}
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-12 items-center gap-3 rounded-full bg-[#0f172a] px-5 font-medium text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
        >
          <FaCommentDots aria-hidden="true" className="h-5 w-5" />
          <span>Chat</span>
        </button>
        {isOpen && (
          <div id="chat-options" className="flex flex-col items-end gap-3">
            <a
              href="https://www.facebook.com/share/1A2pBPHeT3/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with us on Facebook"
              className="flex h-12 items-center gap-3 rounded-full bg-[#1877F2] px-4 font-medium text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-300"
            >
              <FaFacebookF aria-hidden="true" className="h-5 w-5" />
              <span>Facebook</span>
            </a>
            <a
              href="https://wa.me/923360518240"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="flex h-12 items-center gap-3 rounded-full bg-[#25D366] px-4 font-medium text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-300"
            >
              <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
              <span>WhatsApp</span>
            </a>
          </div>
        )}
      </div>
      
    </>
  );
}
