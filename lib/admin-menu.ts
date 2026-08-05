import {
  LayoutDashboard,
  FolderKanban,
  Code2,
  BriefcaseBusiness,
  Mail,
  FileText,
  Settings,
  BarChart3,
  Users,
  ShieldCheck,
} from "lucide-react";

export interface MenuItem {
  title: string;
  href: string;
  icon: React.ElementType;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export const adminMenu: MenuGroup[] = [
  {
    title: "GENERAL",
    items: [
      {
        title: "Dashboard",
        href: "/admin",
        icon: LayoutDashboard,
      },
      {
        title: "Analytics",
        href: "/admin/analytics",
        icon: BarChart3,
      },
    ],
  },

  {
    title: "CONTENT",
    items: [
      {
        title: "Projects",
        href: "/admin/projects",
        icon: FolderKanban,
      },
      {
        title: "Skills",
        href: "/admin/skills",
        icon: Code2,
      },
      {
        title: "Experience",
        href: "/admin/experience",
        icon: BriefcaseBusiness,
      },
      {
        title: "Resume",
        href: "/admin/resume",
        icon: FileText,
      },
    ],
  },

  {
    title: "COMMUNICATION",
    items: [
      {
        title: "Messages",
        href: "/admin/messages",
        icon: Mail,
      },
      {
        title: "Users",
        href: "/admin/users",
        icon: Users,
      },
    ],
  },

  {
    title: "SYSTEM",
    items: [
      {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
      },
      {
        title: "Security",
        href: "/admin/security",
        icon: ShieldCheck,
      },
    ],
  },
];
