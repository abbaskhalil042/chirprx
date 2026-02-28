import { SidebarItem } from "@/types/sidebar.types";
import { Home, Search, Bell, Mail, User, Settings, Plus } from "lucide-react";

export const sidebar: SidebarItem[] = [
  {
    id: 1,
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    id: 2,
    label: "Explore",
    href: "/explore",
    icon: Search,
  },
  {
    id: 3,
    label: "Notifications",
    href: "/notifications",
    icon: Bell,
  },
  {
    id: 4,
    label: "Messages",
    href: "/messages",
    icon: Mail,
  },
  {
    id: 5,
    label: "Profile",
    href: "/profile",
    icon: User,
  },
  {
    id: 6,
    label: "Settings",
    href: "/settings",
    icon: Settings,
  },

];
