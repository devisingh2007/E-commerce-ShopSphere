import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import {
  createSessionToken,
  getSessionCookieOptions,
  isSecureRequest,
  type SessionUser,
} from "@/auth";
import { connectToDatabase } from "@/lib/mongodb";
import { loginSchema } from "@/lib/validations/auth.schema";
import UserModel, { IUser } from "@/models/User";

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

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please enter a valid email and password.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  try {
    await connectToDatabase();
    const user = await UserModel.findOne({
      email: parsed.data.email.toLowerCase(),
    }).lean<IUser | null>();

    if (!user || !user.password) {
      return NextResponse.json(
        { error: "Invalid email or password. Please try again." },
        { status: 401 }
      );
    }

    const isValid = await bcrypt.compare(parsed.data.password, user.password);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid email or password. Please try again." },
        { status: 401 }
      );
    }

    const sessionUser: SessionUser = {
      id: user._id.toString(),
      name: user.name,
      email: user.email,
      role: user.role === "ADMIN" ? "ADMIN" : "USER",
    };

    const token = createSessionToken(sessionUser);
    const response = NextResponse.json({ user: sessionUser }, { status: 200 });
    response.cookies.set({
      ...getSessionCookieOptions(undefined, isSecureRequest(request)),
      value: token,
    });

    return response;
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return NextResponse.json(
      { error: "Unable to sign in right now. Please try again." },
      { status: 500 }
    );
  }
}
