import { LucideIcon } from "lucide-react";
import React from "react";

export interface SidebarItem {
    id: number;
    label: string;
    href: string;
    icon: LucideIcon;
    isPrimary?: boolean;
  }
  