export type ProjectId = string;

export interface Project {
  id: ProjectId;
  name: string;
  imageUrl?: string;
  createdAt: string;
}

export interface CreateProjectRequest {
  name: string;
  imageUrl?: string;
}

export interface CreateProjectResponse {
  project: Project;
}
