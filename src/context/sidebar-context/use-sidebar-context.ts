'use client';

import { useContext } from "react";
import { SidebarContext } from "./sidebar-context";

export const useSidebarContext = () => useContext(SidebarContext);
