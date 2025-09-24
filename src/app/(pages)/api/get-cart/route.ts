import { CartResponse } from "@/interfaces/cart";
import { NextResponse, NextRequest } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !session.token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const response = await fetch(`${process.env.URL_API}/cart`, {
    method: "GET",
    headers: {
      token: session.token,
    },
  });

  const data: CartResponse = await response.json();
  return NextResponse.json(data);
}
