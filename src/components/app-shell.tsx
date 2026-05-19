import Link from "next/link";
import {
  Bell,
  BookOpen,
  CalendarCheck,
  ChartNoAxesCombined,
  CircleDollarSign,
  GraduationCap,
  Home,
  LayoutDashboard,
  Radio,
  Settings,
  Users
} from "lucide-react";
import { auth } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { initials } from "@/lib/utils";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/students", label: "Students", icon: Users },
  { href: "/batches", label: "Classrooms", icon: Home },
  { href: "/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/lessons", label: "Lessons", icon: BookOpen },
  { href: "/homework", label: "Homework", icon: GraduationCap },
  { href: "/reports", label: "Reports", icon: ChartNoAxesCombined },
  { href: "/fees", label: "Fees", icon: CircleDollarSign },
  { href: "/classroom/KNGT26", label: "Live Room", icon: Radio },
  { href: "/settings", label: "Settings", icon: Settings }
];

export async function AppShell({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const name = session?.user?.name ?? "Academy Admin";

  return (
    <div className="min-h-screen bg-background">
      <aside className="no-print fixed inset-y-0 left-0 hidden w-72 border-r bg-card/85 backdrop-blur lg:block">
        <div className="flex h-full flex-col">
          <Link href="/admin" className="flex items-center gap-3 border-b px-6 py-5">
            <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary text-primary-foreground">EC</div>
            <div>
              <div className="font-semibold">EduChess Classroom</div>
              <div className="text-xs text-muted-foreground">Academy operations</div>
            </div>
          </Link>
          <nav className="grid gap-1 p-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground transition hover:bg-muted hover:text-foreground"
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto border-t p-4">
            <div className="flex items-center gap-3 rounded-md bg-muted p-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-xs text-primary-foreground">
                {initials(name)}
              </div>
              <div className="min-w-0">
                <div className="truncate text-sm font-medium">{name}</div>
                <div className="text-xs text-muted-foreground">{session?.user?.role ?? "SUPER_ADMIN"}</div>
              </div>
            </div>
          </div>
        </div>
      </aside>
      <header className="no-print sticky top-0 z-20 border-b bg-background/88 px-4 py-3 backdrop-blur lg:ml-72">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">Chess academy command center</p>
            <h1 className="text-xl font-semibold">EduChess Classroom</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>
      <main className="pb-24 lg:ml-72">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </main>
      <nav className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t bg-card lg:hidden">
        {nav.slice(0, 5).map((item) => (
          <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 px-2 py-2 text-[11px]">
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
