// features/auth/components/google-button.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

import { useGoogleLogin } from "../hooks/useAuth";
import { GoogleIcon } from "@/components/icons/google-icon";

const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

export function GoogleButton() {
  const { handleGoogleLogin, isPending } = useGoogleLogin();
  const containerRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(320);

  // Tombol Google hanya menerima lebar dalam piksel (200-400), jadi ikuti lebar container.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const w = Math.round(entry.contentRect.width);
      setWidth(Math.min(400, Math.max(200, w)));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (!GOOGLE_CLIENT_ID) return null;

  return (
    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
      <div
        ref={containerRef}
        aria-busy={isPending}
        className={
          "group relative h-10 w-full " +
          (isPending ? "pointer-events-none opacity-50" : "")
        }
      >
        {/* Tampilan: milikmu sendiri */}
        <Button
          type="button"
          variant="outline"
          tabIndex={-1}
          aria-hidden
          className="pointer-events-none  w-full group-hover:bg-input/50"
        >
          <GoogleIcon className="size-4" />
          Lanjutkan dengan Google
        </Button>

        {/* Yang benar-benar diklik: tombol resmi Google, transparan */}
        <div className="absolute inset-0 overflow-hidden opacity-0">
          <GoogleLogin
            size="large"
            width={width}
            onSuccess={(res) => {
              if (res.credential) handleGoogleLogin(res.credential);
            }}
            onError={() => toast.error("Login Google gagal, coba lagi")}
          />
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}
