"use client";
import { createContext, useContext } from "react";
import type { AppNavLoadingFill } from "@/ui/AppNav/AppNav";

// The catalog's "Nav while booting" control: which fill the demo frames hand their kit AppNav, so a reviewer can
// compare the brand rail and the neutral grey one on every pattern. A playground switch only, not a kit piece.
export const BootNavFillContext = createContext<AppNavLoadingFill>("brand");
export const useBootNavFill = () => useContext(BootNavFillContext);
