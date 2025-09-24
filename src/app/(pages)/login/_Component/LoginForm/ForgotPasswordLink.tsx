"use client";

import Link from "next/link";
import React from "react";

export function ForgotPasswordLink() {
  return (
    <div className="text-right mt-2">
      <Link href="/forgot-password" className="text-blue-600 hover:underline">
        Forgot Password?
      </Link>
    </div>
  );
}
