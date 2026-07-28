'use client'
import { Button } from "@/components/ui/button";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer";
import { Contact, House, MapPin, Menu, MountainSnow, Newspaper, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

export default function PublicLayout({ children }: { children: ReactNode }) {
    const navItems = [
        { name: 'Home', href: '/', icon: <House className="h-8 w-8" /> },
        { name: 'Katalog', href: '/catalog', icon: <Package className="h-8 w-8" /> },
        { name: 'Berita', href: '/article', icon: <Newspaper className="h-8 w-8" /> },
        { name: 'Wisata', href: '/tour', icon: <MountainSnow className="h-8 w-8" /> },
        { name: 'Map', href: '/map', icon: <MapPin className="h-8 w-8" /> },
        { name: 'Contact', href: '/contact', icon: <Contact className="h-8 w-8" /> },
    ];
    const pathname = usePathname();
    return (
        <div className="relative">
            <div className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm flex items-center justify-between px-4 md:px-8 h-16 gap-2">
                <header className="flex items-center justify-between w-full">
                    <h1 className="text-xl font-bold text-primary">Tumbrep</h1>
                    <Button variant="outline" size="sm">
                        <Link href='/auth/sign-in'>Login</Link>
                    </Button>
                </header>
                {/* Drawer */}
                <Drawer direction="left">
                    <DrawerTrigger asChild className="top-4 right-4">
                        <Button variant="outline">
                            <Menu className="h-4 w-4" />
                        </Button>
                    </DrawerTrigger>
                    <DrawerContent>
                        <DrawerHeader>
                            <DrawerTitle>Menu</DrawerTitle>
                            <DrawerDescription>Menu bar</DrawerDescription>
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
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </div>
            {/* Main Content */}
            <div className="w-full min-h-screen pt-16 m-0">
                {children}
            </div>
        </div>
    )
}