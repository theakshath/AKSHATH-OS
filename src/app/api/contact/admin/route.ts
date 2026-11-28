import { NextRequest, NextResponse } from "next/server";
import { getAllMessages, updateMessageStatus } from "@/lib/contactStorage";

const OWNER_ADMIN_KEY = process.env.COLLAB_ADMIN_KEY || "akshath-admin-2026";

function authenticate(req: NextRequest, bodyKey?: string): boolean {
  const headerKey = req.headers.get("x-admin-key");
  const bearer = req.headers.get("authorization")?.replace("Bearer ", "");
  const queryKey = req.nextUrl.searchParams.get("key");
  const key = bodyKey || headerKey || bearer || queryKey;
  return Boolean(key && key === OWNER_ADMIN_KEY);
}

export async function GET(req: NextRequest) {
  try {
    if (!authenticate(req)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access." },
        { status: 401 }
      );
    }

    const messages = await getAllMessages();
    const stats = {
      total: messages.length,
      unread: messages.filter((m) => m.status === "unread").length,
      read: messages.filter((m) => m.status === "read").length,
      replied: messages.filter((m) => m.status === "replied").length,
      archived: messages.filter((m) => m.status === "archived").length,
    };

    return NextResponse.json({
      success: true,
      stats,
      messages,
    });
  } catch (error) {
    console.error("Contact admin API error:", error);
    return NextResponse.json(
      { success: false, error: "Server error fetching messages." },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { adminKey } = body as { adminKey?: string };

    if (!authenticate(req, adminKey)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access." },
        { status: 401 }
      );
    }

    const messages = await getAllMessages();
    const stats = {
      total: messages.length,
      unread: messages.filter((m) => m.status === "unread").length,
      read: messages.filter((m) => m.status === "read").length,
      replied: messages.filter((m) => m.status === "replied").length,
      archived: messages.filter((m) => m.status === "archived").length,
    };

    return NextResponse.json({
      success: true,
      stats,
      messages,
    });
  } catch (error) {
    console.error("Contact admin API error:", error);
    return NextResponse.json(
      { success: false, error: "Server error fetching messages." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { adminKey, id, status } = body as {
      adminKey?: string;
      id?: string;
      status?: "unread" | "read" | "replied" | "archived";
    };

    if (!authenticate(req, adminKey)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access." },
        { status: 401 }
      );
    }

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Message ID and status required." },
        { status: 400 }
      );
    }

    const updated = await updateMessageStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Message not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Status updated to '${status}'.`,
    });
  } catch (error) {
    console.error("Contact admin status update error:", error);
    return NextResponse.json(
      { success: false, error: "Server error updating message status." },
      { status: 500 }
    );
  }
}
