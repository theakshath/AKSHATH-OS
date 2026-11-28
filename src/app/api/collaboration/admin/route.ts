import { NextRequest, NextResponse } from "next/server";
import {
  getAllSubmissions,
  updateSubmissionStatus,
} from "@/lib/collaborationStorage";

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
        {
          success: false,
          error: "Unauthorized access: Invalid owner passkey.",
        },
        { status: 401 }
      );
    }

    const submissions = await getAllSubmissions();

    const stats = {
      total: submissions.length,
      new: submissions.filter((s) => s.status === "new").length,
      reviewed: submissions.filter((s) => s.status === "reviewed").length,
      contacted: submissions.filter((s) => s.status === "contacted").length,
      archived: submissions.filter((s) => s.status === "archived").length,
    };

    return NextResponse.json({
      success: true,
      stats,
      submissions,
    });
  } catch (error) {
    console.error("Admin fetch API error:", error);
    return NextResponse.json(
      { success: false, error: "Server error fetching submissions." },
      { status: 500 }
    );
  }
}

/**
 * Owner-only authentication and retrieval of submissions
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { adminKey } = body as { adminKey?: string };

    if (!authenticate(req, adminKey)) {
      return NextResponse.json(
        {
          success: false,
          error: "Unauthorized access: Invalid owner passkey.",
        },
        { status: 401 }
      );
    }

    const submissions = await getAllSubmissions();

    // Calculate quick stats
    const stats = {
      total: submissions.length,
      new: submissions.filter((s) => s.status === "new").length,
      reviewed: submissions.filter((s) => s.status === "reviewed").length,
      contacted: submissions.filter((s) => s.status === "contacted").length,
      archived: submissions.filter((s) => s.status === "archived").length,
    };

    return NextResponse.json({
      success: true,
      stats,
      submissions,
    });
  } catch (error) {
    console.error("Admin API error:", error);
    return NextResponse.json(
      { success: false, error: "Server error retrieving submissions." },
      { status: 500 }
    );
  }
}

/**
 * Owner-only update of proposal status
 */
export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const { adminKey, id, status } = body as {
      adminKey?: string;
      id?: string;
      status?: "new" | "reviewed" | "contacted" | "archived";
    };

    if (!authenticate(req, adminKey)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized access." },
        { status: 401 }
      );
    }

    if (!id || !status) {
      return NextResponse.json(
        { success: false, error: "Submission ID and valid status are required." },
        { status: 400 }
      );
    }

    const updated = await updateSubmissionStatus(id, status);
    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Submission not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Status for ${id} updated to '${status}'.`,
    });
  } catch (error) {
    console.error("Admin status update error:", error);
    return NextResponse.json(
      { success: false, error: "Server error updating status." },
      { status: 500 }
    );
  }
}
