import {
  GalleryVerticalEnd,
  Frame,
  User,
  Shield,
  Briefcase,
  MessageSquare,
  LayoutDashboard,
  Tag,
} from "lucide-react"

export const data = {
  teams: [
    {
      name: "EuroBangla",
      logo: GalleryVerticalEnd,
      plan: "Employment Services",
    },
  ],
  navMain: [
    {
      title: "Admin",
      url: "#",
      icon: User,
      isActive: false,
      items: [
        {
          title: "Users",
          url: route('admin.users.index'),
        },
        {
          title: "Roles",
          url: route('admin.roles.index'),
        },
        {
          title: "Permissions",
          url: route('admin.permissions.index'),
        },
      ],
    },
    {
      title: "Recruitment",
      url: "#",
      icon: Briefcase,
      isActive: false,
      items: [
        {
          title: "Job Applications",
          url: route('admin.job-applications.index'),
        },
        {
          title: "Inquiries",
          url: route('admin.inquiries.index'),
        },
      ],
    },
  ],
  projects: [
    {
      name: "Dashboard",
      url: route('dashboard'),
      icon: LayoutDashboard,
    },
    {
      name: "Categories",
      url: route('admin.categories.index'),
      icon: Tag,
    },
    {
      name: "Settings",
      url: "#",
      icon: Frame,
    },
  ],
}
