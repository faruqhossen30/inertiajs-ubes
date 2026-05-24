import {
  AudioWaveform,
  BookOpen,
  Bot,
  Command,
  Frame,
  GalleryVerticalEnd,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  User,
} from "lucide-react"

export const data = {
  teams: [
    {
      name: "Acme Inc",
      logo: GalleryVerticalEnd,
      plan: "Enterprise",
    },
    {
      name: "Acme Corp.",
      logo: AudioWaveform,
      plan: "Startup",
    },
    {
      name: "Evil Corp.",
      logo: Command,
      plan: "Free",
    },
  ],
  navMain: [
    {
      title: "Playground",
      url: "#",
      icon: SquareTerminal,
      isActive: false,
      items: [
        {
          title: "History",
          url: "#",
        },
        {
          title: "Starred",
          url: "#",
        },
        {
          title: "Settings",
          url: "#",
        },
      ],
    },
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
          title: "Admins",
          url: route('admin.admins.index'),
        },
        {
          title: "Roles",
          url: route('admin.roles.index'),
        },
      ],
    }
  ],
  projects: [
    {
      name: "Dashboard",
      url: route('dashboard'),
      icon: Frame,
    },
    {
      name: "Categories",
      url: route('admin.categories.index'),
      icon: Frame,
    },
    {
      name: "Settings",
      url: "#",
      icon: Frame,
    },
  ],
}
