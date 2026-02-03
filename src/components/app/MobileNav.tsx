"use client";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="secondary" className="rounded-2xl lg:hidden btn-pop">
          <Menu className="h-4 w-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[320px] border-white/10 bg-black/80 backdrop-blur">
        <div className="h-dvh">
          <Sidebar onNavigate={() => { /* sheet auto close by user tap */ }} />
        </div>
      </SheetContent>
    </Sheet>
  );
}