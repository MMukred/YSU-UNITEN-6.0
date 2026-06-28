"use client";

import { PanelLeft, Bell, Search } from "lucide-react";

import {
    SidebarTrigger,
} from "@/components/ui/sidebar";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

export function AdminTopbar() {
    return (
        <header className="sticky top-0 z-40 flex h-16 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <SidebarTrigger>
                <PanelLeft className="h-5 w-5" />
            </SidebarTrigger>

            <div className="relative hidden max-w-md flex-1 md:flex">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                    placeholder="Search... (Ctrl + K)"
                    className="pl-10"
                />
            </div>

            <div className="ml-auto flex items-center gap-2">
                <Button
                    variant="ghost"
                    size="icon"
                >
                    <Bell className="h-5 w-5" />
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                >
                    Mohammed
                </Button>
            </div>
        </header>
    );
}