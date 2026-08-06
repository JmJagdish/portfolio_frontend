import type { Metadata } from "next";
import ProjectManager from "@/components/admin/ProjectManager";

export const metadata: Metadata = {
  title: "Jagdish Portfolio | Manage Projects",
  description: "Create and manage portfolio projects.",
};

export default function AdminProjectsPage() {
  return <ProjectManager />;
}
