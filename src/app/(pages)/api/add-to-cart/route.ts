import { CartResponse } from "@/interfaces/cart";
import { NextResponse, NextRequest } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !session.token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { productId } = body;

  const response = await fetch(`${process.env.URL_API}/cart`, {
    method: "POST",
    headers: {
      token: session.token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId }),
  });

  if (response.status === 401) {
    return NextResponse.json({ error: "Token expired, please log in again" }, { status: 401 });
  }

  const data: CartResponse = await response.json();
  return NextResponse.json(data);
}
