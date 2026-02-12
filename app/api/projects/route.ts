import { NextResponse } from "next/server";
import type { CreateProjectRequest, CreateProjectResponse, Project } from "../../../packages/shared/src";

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";

  let payload: CreateProjectRequest;

  if (contentType.includes("application/json")) {
    payload = (await request.json()) as CreateProjectRequest;
  } else {
    const formData = await request.formData();
    payload = {
      name: String(formData.get("name") ?? "").trim(),
      imageUrl: String(formData.get("imageUrl") ?? "").trim() || undefined,
    };
  }

  if (!payload.name) {
    return NextResponse.json({ error: "Project name is required." }, { status: 400 });
  }

  const project: Project = {
    id: crypto.randomUUID(),
    name: payload.name,
    imageUrl: payload.imageUrl,
    createdAt: new Date().toISOString(),
  };

  const response: CreateProjectResponse = { project };
  return NextResponse.json(response, { status: 201 });
}
