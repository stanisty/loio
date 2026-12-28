'use client';

import { createContext } from "react";
import { type SidebarContextProps } from "@/types";

export const SidebarContext = createContext<SidebarContextProps>({
  setOpenMobile: () => {},
  toggleSidebar: () => {},
  openMobile: false,
});
