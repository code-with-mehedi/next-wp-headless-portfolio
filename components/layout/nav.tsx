import { Button } from "@/components/ui/button";
import { MobileNav } from "@/components/nav/mobile-nav";
import { mainMenu } from "@/menu.config";
import { siteConfig } from "@/site.config";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface NavProps {
  className?: string;
  children?: React.ReactNode;
  id?: string;
}

export function Nav({ className, children, id }: NavProps) {
  return (
    <nav
      className={cn("sticky z-50 top-0 bg-white/95 backdrop-blur-sm border-b border-neutral-200", className)}
      id={id}
    >
      <div
        id="nav-container"
        className="container mx-auto py-4 px-6 sm:px-8 flex justify-between items-center"
      >
        <Link
          className="hover:opacity-75 transition-all"
          href="/"
        >
          <h2 className="text-lg font-semibold text-neutral-900">Mehedi Hasan</h2>
        </Link>
        {children}
        <div className="flex items-center gap-2">
          <div className="mx-2 hidden md:flex gap-1">
            {Object.entries(mainMenu).map(([key, href]) => (
              <Button 
                key={href} 
                asChild 
                variant="ghost" 
                size="sm"
                className="text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100"
              >
                <Link href={href}>
                  {key.charAt(0).toUpperCase() + key.slice(1)}
                </Link>
              </Button>
            ))}
          </div>
          <Button 
            asChild 
            className="hidden sm:flex bg-orange-500 hover:bg-orange-600 text-white rounded-full"
          >
            <Link href="#contact">Hire Me</Link>
          </Button>
          <MobileNav />
        </div>
      </div>
    </nav>
  );
}
