import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Name */}
          <h3 className="text-2xl font-semibold text-neutral-900">Mehedi Hasan</h3>
          
          {/* Social Links */}
          <div className="flex gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-neutral-200"
              asChild
            >
              <Link href="mailto:hello@example.com" target="_blank" aria-label="Email">
                <Mail className="w-5 h-5 text-neutral-700" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-neutral-200"
              asChild
            >
              <Link href="https://github.com" target="_blank" aria-label="GitHub">
                <Github className="w-5 h-5 text-neutral-700" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full hover:bg-neutral-200"
              asChild
            >
              <Link href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
                <Linkedin className="w-5 h-5 text-neutral-700" />
              </Link>
            </Button>
          </div>
          
          {/* Copyright */}
          <p className="text-sm text-neutral-600 text-center">
            Designed with love, all rights reserved for Mehedi Hasan.
          </p>
        </div>
      </div>
    </footer>
  );
}
