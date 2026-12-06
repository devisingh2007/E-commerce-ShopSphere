import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { registerSchema } from "@/lib/validations/auth.schema";
import UserModel from "@/models/User";

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Malformed JSON request body" },
      { status: 400 }
    );
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const email = parsed.data.email.toLowerCase();

    const existing = await UserModel.findOne({ email }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 10);

    // Always force role to USER on public registration
    const created = await UserModel.create({
      name: parsed.data.name,
      email,
      password: hashedPassword,
      role: "USER",
    });

    return NextResponse.json(
      {
        user: {
          id: created._id.toString(),
          name: created.name,
          email: created.email,
          role: created.role,
        },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/register error:", error);
    return NextResponse.json(
      { error: "Failed to register account" },
      { status: 500 }
    );
  }
}
