"use client";

import Link from "next/link";
import { Home, BarChart, Settings, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Sidebar({ className }: { className?: string }) {
  return (
    <aside className={cn("h-full w-64 bg-white border-r p-4 flex flex-col", className)}>
      <div className="text-xl font-semibold flex items-center gap-2 mb-6">
        <Menu className="w-5 h-5" />
        Dashboard
      </div>

      <nav className="flex flex-col gap-2">
        <Link href="/" className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100">
          <Home className="w-5 h-5" /> Início
        </Link>

        <Link href="/relatorios" className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100">
          <BarChart className="w-5 h-5" /> Relatórios
        </Link>

        <Link href="/configuracoes" className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100">
          <Settings className="w-5 h-5" /> Configurações
        </Link>
      </nav>

      <div className="mt-auto">
        <Button className="w-full rounded-xl">Sair</Button>
      </div>
    </aside>
  );
}
