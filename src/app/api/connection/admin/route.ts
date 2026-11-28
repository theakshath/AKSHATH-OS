import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import {
  getAllConnectionInquiries,
  getAttachmentPath,
  updateConnectionInquiry,
} from "@/lib/connectionStorage";
import { InquiryStatus } from "@/types/connection";

const VALID_STATUSES = new Set<InquiryStatus>([
  "new",
  "reviewed",
  "in-progress",
  "completed",
  "archived",
]);

function getConfiguredAdminKey(): string {
  return (
    process.env.CONNECTION_ADMIN_KEY ||
    process.env.COLLAB_ADMIN_KEY ||
    "akshath-admin-2026"
  );
}

function isAuthorized(req: NextRequest, bodyKey?: string): boolean {
  const headerKey = req.headers.get("x-admin-key");
  const bearer = req.headers.get("authorization")?.replace("Bearer ", "");
  const queryKey = req.nextUrl.searchParams.get("key");
  const candidate = bodyKey || headerKey || bearer || queryKey;
  return Boolean(candidate && candidate === getConfiguredAdminKey());
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized access." },
      { status: 401 }
    );
  }

  const attachmentName = req.nextUrl.searchParams.get("attachment");
  if (attachmentName) {
    const filePath = getAttachmentPath(attachmentName);
    if (!filePath) {
      return NextResponse.json(
        { success: false, error: "Attachment not found." },
        { status: 404 }
      );
    }
    const buffer = fs.readFileSync(filePath);
    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Disposition": `attachment; filename="${attachmentName}"`,
        "Content-Type": "application/octet-stream",
      },
    });
  }

  const inquiries = await getAllConnectionInquiries();
  const stats = {
    total: inquiries.length,
    new: inquiries.filter((i) => i.status === "new").length,
    reviewed: inquiries.filter((i) => i.status === "reviewed").length,
    inProgress: inquiries.filter((i) => i.status === "in-progress").length,
    completed: inquiries.filter((i) => i.status === "completed").length,
    archived: inquiries.filter((i) => i.status === "archived").length,
  };

  return NextResponse.json({ success: true, stats, inquiries });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      adminKey?: string;
      modeFilter?: string;
      statusFilter?: string;
    };

    if (!isAuthorized(req, body.adminKey)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access: Invalid admin passkey." },
        { status: 401 }
      );
    }

    const all = await getAllConnectionInquiries();
    const stats = {
      total: all.length,
      new: all.filter((i) => i.status === "new").length,
      reviewed: all.filter((i) => i.status === "reviewed").length,
      inProgress: all.filter((i) => i.status === "in-progress").length,
      completed: all.filter((i) => i.status === "completed").length,
      archived: all.filter((i) => i.status === "archived").length,
    };

    const filtered = all.filter((item) => {
      const modeOk =
        !body.modeFilter ||
        body.modeFilter === "all" ||
        item.mode === body.modeFilter;
      const statusOk =
        !body.statusFilter ||
        body.statusFilter === "all" ||
        item.status === body.statusFilter;
      return modeOk && statusOk;
    });

    return NextResponse.json({
      success: true,
      stats,
      inquiries: filtered,
    });
  } catch (err) {
    console.error("Connection admin POST error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to load admin inbox." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => ({}))) as {
      adminKey?: string;
      id?: string;
      status?: InquiryStatus;
      privateNotes?: string;
    };

    if (!isAuthorized(req, body.adminKey)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access." },
        { status: 401 }
      );
    }

    if (!body.id) {
      return NextResponse.json(
        { success: false, error: "Inquiry ID is required." },
        { status: 400 }
      );
    }

    if (body.status && !VALID_STATUSES.has(body.status)) {
      return NextResponse.json(
        { success: false, error: "Invalid inquiry status." },
        { status: 400 }
      );
    }

    const updated = await updateConnectionInquiry(body.id, {
      status: body.status,
      privateNotes: body.privateNotes,
    });

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      inquiry: updated,
    });
  } catch (err) {
    console.error("Connection admin PATCH error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to update inquiry." },
      { status: 500 }
    );
  }
}
