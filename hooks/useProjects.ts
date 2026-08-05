"use client";

import { useCallback, useEffect, useState } from "react";
import { getProjects, type Project } from "@/services/project.service";

export const useProjects = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    try {
      setError("");
      const result = await getProjects();

      setProjects(result.data ?? []);
    } catch {
      setError("Unable to load projects. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return {
    projects,
    loading,
    error,
    refresh,
  };
};
