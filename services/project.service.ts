import api from "@/lib/api";

export interface Project {
  _id: string;
  title: string;
  image: string;
  tech: string[];
  description: string;
  github: string;
  live: string;
}

export type ProjectPayload = Omit<Project, "_id">;

export const getProjects = async () => {
  const { data } = await api.get<{ data: Project[] }>("/api/projects");

  return data;
};

export const createProject = async (project: ProjectPayload) => {
  const { data } = await api.post<{ data: Project }>("/api/projects", project);

  return data;
};

export const updateProject = async (id: string, project: ProjectPayload) => {
  const { data } = await api.put<{ data: Project }>(`/api/projects/${id}`, project);

  return data;
};

export const deleteProject = async (id: string) => {
  await api.delete(`/api/projects/${id}`);
};
