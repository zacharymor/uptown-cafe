"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { FullMenuDialog } from "@/components/full-menu-dialog";

type MenuContextValue = {
  openMenu: () => void;
  closeMenu: () => void;
};

const MenuContext = createContext<MenuContextValue | null>(null);

export function useMenuDialog() {
  const ctx = useContext(MenuContext);
  if (!ctx) {
    throw new Error("useMenuDialog must be used within MenuProvider");
  }
  return ctx;
}

export function MenuProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const openMenu = useCallback(() => setOpen(true), []);
  const closeMenu = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openMenu, closeMenu }),
    [openMenu, closeMenu],
  );

  return (
    <MenuContext.Provider value={value}>
      {children}
      <FullMenuDialog open={open} onClose={closeMenu} />
    </MenuContext.Provider>
  );
}
