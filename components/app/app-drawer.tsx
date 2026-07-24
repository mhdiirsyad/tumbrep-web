'use client'

import Link from "next/link";
import { Menu } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import LogoutButton from "./logout-button";

export const metadata = {
    title: "Tumbrep | Admin",
    description: "Admin Dashboard",
}

interface AppDrawerProps {
    title: string
    description: string
    navItems: {
        name: string
        href: string
        icon: React.ReactNode
    }[]
}

export default function AppDrawer({
    title,
    description,
    navItems
}: AppDrawerProps) {
    const pathname = usePathname();

    return (
        <>
            {/* Sidebar */}
            <Drawer direction="left">
                <div className="fixed top-4 right-4 z-40">
                    <DrawerTrigger asChild>
                        <Button variant="outline" size="icon">
                            <Menu className="h-4 w-4" />
                        </Button>
                    </DrawerTrigger>
                </div>
                <DrawerContent>
                    <DrawerHeader>
                        <DrawerTitle>{title}</DrawerTitle>
                        <DrawerDescription>{description}</DrawerDescription>
                    </DrawerHeader>
                    <div className="flex-1 p-4">
                        <div className="flex flex-col space-y-4">
                            {navItems.map((item) => (
                                <Button
                                    key={item.href}
                                    asChild
                                    variant={item.href === pathname ? "default" : "ghost"}
                                    className="w-full justify-start"
                                >
                                    <Link href={item.href} className="flex items-center gap-2">
                                        {item.icon}
                                        {item.name}
                                    </Link>
                                </Button>
                            ))}
                        </div>
                    </div>
                    <DrawerFooter>
                        <DrawerClose asChild>
                            <Button variant="outline">Close</Button>
                        </DrawerClose>
                        <DrawerClose asChild>
                            <LogoutButton />
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </>
    );
}
