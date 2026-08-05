"use client";

import { FormEvent, useMemo, useState } from "react";
import {
  ExternalLink,
  FolderKanban,
  ImageIcon,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Sidebar from "@/components/admin/Sidebar";
import Modal from "@/ui/Modal";
import { useProjects } from "@/hooks/useProjects";
import { createProject, deleteProject, type Project, type ProjectPayload, updateProject, } from "@/services/project.service";

type ProjectForm = Omit<ProjectPayload, "tech"> & { tech: string };

const emptyForm: ProjectForm = {
  title: "",
  description: "",
  image: "",
  tech: "",
  github: "",
  live: "",
};

const inputClassName =
  "h-11 w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10";

export default function ProjectManager() {
  const { projects, loading, error, refresh } = useProjects();
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<ProjectForm>(emptyForm);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [actionError, setActionError] = useState("");

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return projects;

    return projects.filter((project) =>
      [project.title, project.description, ...project.tech]
        .join(" ")
        .toLowerCase()
        .includes(query),
    );
  }, [projects, search]);

  const openCreate = () => {
    setActionError("");
    setEditingProject(null);
    setForm(emptyForm);
    setIsFormOpen(true);
  };

  const openEdit = (project: Project) => {
    setActionError("");
    setEditingProject(project);
    setForm({ ...project, tech: project.tech.join(", ") });
    setIsFormOpen(true);
  };

  const closeForm = () => {
    if (!isSaving) {
      setEditingProject(null);
      setIsFormOpen(false);
      setForm(emptyForm);
      setActionError("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSaving(true);
    setActionError("");

    const payload: ProjectPayload = {
      ...form,
      tech: form.tech
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    };

    try {
      if (editingProject?._id) {
        await updateProject(editingProject._id, payload);
      } else {
        await createProject(payload);
      }
      await refresh();
      closeForm();
    } catch {
      setActionError("Project could not be saved. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!projectToDelete) return;

    setIsDeleting(true);
    setActionError("");
    try {
      await deleteProject(projectToDelete._id);
      await refresh();
      setProjectToDelete(null);
    } catch {
      setActionError("Project could not be deleted. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="min-w-0 flex-1 p-5 sm:p-8">
        <div className="mx-auto max-w-7xl">
          <header className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-cyan-600">
                <FolderKanban size={17} /> Content management
              </div>
              <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
                Manage <span className="text-cyan-500">Projects</span>
              </h1>
              <p className="mt-2 text-slate-500">
                Create, update, and curate the work shown in your portfolio.
              </p>
            </div>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition hover:-translate-y-0.5 hover:bg-cyan-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500"
            >
              <Plus size={18} /> Add project
            </button>
          </header>

          <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-semibold text-slate-800">All projects</h2>
                <p className="mt-1 text-sm text-slate-500">
                  {projects.length} {projects.length === 1 ? "project" : "projects"} in your portfolio
                </p>
              </div>
              <label className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={17} />
                <input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search projects"
                  className={`${inputClassName} pl-10`}
                />
              </label>
            </div>

            {error && <div className="m-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{error}</div>}
            {actionError && <div className="m-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">{actionError}</div>}

            {loading ? (
              <div className="flex min-h-80 items-center justify-center text-slate-400">
                <Loader2 className="animate-spin" size={28} />
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="flex min-h-80 flex-col items-center justify-center px-6 text-center">
                <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-cyan-50 text-cyan-500"><FolderKanban size={27} /></div>
                <h3 className="font-semibold text-slate-800">{search ? "No projects found" : "Your portfolio is ready for its first project"}</h3>
                <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500">{search ? "Try a different title, technology, or keyword." : "Add a project to showcase your work here and on your public portfolio."}</p>
                {!search && <button type="button" onClick={openCreate} className="mt-5 text-sm font-semibold text-cyan-600 hover:text-cyan-700">Add your first project</button>}
              </div>
            ) : (
              <div className="grid gap-5 p-5 md:grid-cols-2 xl:grid-cols-3">
                {filteredProjects.map((project) => (
                  <article key={project._id} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:shadow-lg">
                    <div className="relative h-44 overflow-hidden bg-slate-100">
                      {project.image ? <img src={project.image} alt="" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" /> : <div className="grid h-full place-items-center text-slate-400"><ImageIcon size={28} /></div>}
                      <div className="absolute right-3 top-3 flex gap-1.5 opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100">
                        <button type="button" onClick={() => openEdit(project)} aria-label={`Edit ${project.title}`} className="grid h-9 w-9 place-items-center rounded-lg bg-white text-slate-600 shadow-sm transition hover:text-cyan-600"><Pencil size={16} /></button>
                        <button type="button" onClick={() => setProjectToDelete(project)} aria-label={`Delete ${project.title}`} className="grid h-9 w-9 place-items-center rounded-lg bg-white text-slate-600 shadow-sm transition hover:text-red-600"><Trash2 size={16} /></button>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="truncate font-semibold text-slate-800">{project.title}</h3>
                      <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-slate-500">{project.description}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">{project.tech.slice(0, 4).map((tech) => <span key={tech} className="rounded-md bg-cyan-50 px-2 py-1 text-xs font-medium text-cyan-700">{tech}</span>)}</div>
                      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
                        <div className="flex gap-3 text-slate-400">
                          {project.github && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`} className="transition hover:text-slate-700"><FaGithub size={18} /></a>}
                          {project.live && <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} live site`} className="transition hover:text-cyan-600"><ExternalLink size={18} /></a>}
                        </div>
                        <button type="button" onClick={() => openEdit(project)} className="text-sm font-semibold text-cyan-600 hover:text-cyan-700">Edit project</button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      <Modal
        isOpen={isFormOpen}
        onClose={closeForm}
        labelledBy="project-form-title"
        overlayClassName="items-end p-0 sm:items-center sm:p-5"
        contentClassName="max-h-[92vh] max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl"
      >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-100 bg-white px-6 py-5">
                <div><h2 id="project-form-title" className="text-lg font-bold text-slate-900">{editingProject ? "Edit project" : "Add a project"}</h2><p className="mt-1 text-sm text-slate-500">Portfolio details shown to visitors.</p></div>
                <button type="button" onClick={closeForm} aria-label="Close project form" className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"><X size={20} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-5 p-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="Project title"><input required value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="E-commerce dashboard" className={inputClassName} /></FormField>
                  <FormField label="Cover image URL"><input value={form.image} onChange={(event) => setForm({ ...form, image: event.target.value })} placeholder="https://..." className={inputClassName} /></FormField>
                </div>
                {form.image && <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50"><img src={form.image} alt="Preview" className="h-44 w-full object-cover" /></div>}
                <FormField label="Description"><textarea required rows={4} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} placeholder="What problem does this project solve?" className="w-full rounded-xl border border-slate-200 bg-white p-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-500/10" /></FormField>
                <FormField label="Technology stack" hint="Separate technologies with commas."><input value={form.tech} onChange={(event) => setForm({ ...form, tech: event.target.value })} placeholder="Next.js, TypeScript, MongoDB" className={inputClassName} /></FormField>
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField label="GitHub URL"><input type="url" value={form.github} onChange={(event) => setForm({ ...form, github: event.target.value })} placeholder="https://github.com/..." className={inputClassName} /></FormField>
                  <FormField label="Live URL"><input type="url" value={form.live} onChange={(event) => setForm({ ...form, live: event.target.value })} placeholder="https://..." className={inputClassName} /></FormField>
                </div>
                <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end"><button type="button" onClick={closeForm} className="h-11 rounded-xl px-5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100">Cancel</button><button disabled={isSaving} className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 text-sm font-semibold text-white transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60">{isSaving && <Loader2 className="animate-spin" size={17} />}{isSaving ? "Saving..." : editingProject ? "Save changes" : "Create project"}</button></div>
              </form>
      </Modal>

      <Modal
        isOpen={Boolean(projectToDelete)}
        onClose={() => !isDeleting && setProjectToDelete(null)}
        labelledBy="delete-project-title"
        overlayClassName="z-[60]"
        contentClassName="p-6"
      >
        {projectToDelete && (
          <>
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-50 text-red-600"><Trash2 size={22} /></div>
              <h2 id="delete-project-title" className="mt-5 text-xl font-bold text-slate-900">Delete {projectToDelete.title}?</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">This will permanently remove the project from your portfolio. This action cannot be undone.</p>
              <div className="mt-6 flex justify-end gap-3"><button type="button" disabled={isDeleting} onClick={() => setProjectToDelete(null)} className="h-10 rounded-xl px-4 text-sm font-semibold text-slate-600 hover:bg-slate-100">Cancel</button><button type="button" disabled={isDeleting} onClick={handleDelete} className="inline-flex h-10 items-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">{isDeleting && <Loader2 className="animate-spin" size={16} />}Delete project</button></div>
          </>
        )}
      </Modal>
    </div>
  );
}

function FormField({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>{children}{hint && <span className="mt-1.5 block text-xs text-slate-400">{hint}</span>}</label>;
}
