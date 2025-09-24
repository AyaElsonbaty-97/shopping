import { wishlistResponse } from "@/interfaces/wishlist";
import { NextResponse, NextRequest } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth";

export async function DELETE(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session || !session.token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const productId = searchParams.get("productId");

  if (!productId) {
    return NextResponse.json({ error: "Product ID is required" }, { status: 400 });
  }

  const response = await fetch(`${process.env.URL_API}/wishlist/${productId}`, {
    method: "DELETE",
    headers: {
      token: session.token,
    },
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to remove from wishlist" }, { status: response.status });
  }

  const data: wishlistResponse = await response.json();
  return NextResponse.json(data);
}
