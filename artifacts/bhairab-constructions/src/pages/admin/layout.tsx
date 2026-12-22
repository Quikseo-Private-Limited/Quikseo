import * as React from "react";
import { Link, useLocation } from "wouter";
import { adminLogout, isAdminLoggedIn } from "@/lib/admin-api";
import {
  LayoutDashboard,
  Building2,
  Home as HomeIcon,
  MessageSquare,
  FileText,
  Images,
  BookOpen,
  Settings,
  Wrench,
  Star,
  LogOut,
  Menu,
  X,
  ChevronRight,
  ChevronDown,
  PlusCircle,
  List,
} from "lucide-react";

type NavChild = { href: string; label: string; icon: React.ElementType };
type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  children?: NavChild[];
};

const navItems: NavItem[] = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  {
    href: "/admin/projects",
    label: "Projects",
    icon: Building2,
    children: [
      { href: "/admin/addProjects", label: "Add Project", icon: PlusCircle },
      { href: "/admin/projects", label: "View Projects", icon: List },
    ],
  },
  {
    href: "/admin/properties",
    label: "Properties",
    icon: HomeIcon,
    children: [
      { href: "/admin/addProperties", label: "Add Property", icon: PlusCircle },
      { href: "/admin/properties", label: "View Properties", icon: List },
    ],
  },
  {
    href: "/admin/inquiries",
    label: "Inquiries (Leads)",
    icon: MessageSquare,
    children: [
      { href: "/admin/addInquiries", label: "Add Inquiries", icon: PlusCircle },
      { href: "/admin/inquiries", label: "View Inquiries", icon: List },
    ],
  },
  { href: "/admin/quotes", label: "Quote Requests", icon: FileText },
  {
    href: "/admin/blogs",
    label: "Blogs ",
    icon: BookOpen,
    children: [
      { href: "/admin/addBlogs", label: "Add Blogs", icon: PlusCircle },
      { href: "/admin/blogs", label: "View Blogs", icon: List },
    ],
  },
  {
    href: "/admin/services",
    label: "Services ",
    icon: Wrench,
    children: [
      { href: "/admin/addServices", label: "Add Services", icon: PlusCircle },
      { href: "/admin/services", label: "View Services", icon: List },
    ],
  },
  {
    href: "/admin/testimonials",
    label: "Testimonials ",
    icon: Star,
    children: [
      {
        href: "/admin/addTestimonials",
        label: "Add Testimonials",
        icon: PlusCircle,
      },
      { href: "/admin/testimonials", label: "View Testimonials", icon: List },
    ],
  },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [location, navigate] = useLocation();
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  // Track which parent menus are expanded
  const [openMenus, setOpenMenus] = React.useState<Record<string, boolean>>(
    () => {
      const initial: Record<string, boolean> = {};
      navItems.forEach((item) => {
        if (item.children) {
          initial[item.href] = location.startsWith(item.href);
        }
      });
      return initial;
    },
  );

  React.useEffect(() => {
    if (!isAdminLoggedIn()) navigate("/admin/login");
  }, [navigate]);

  // Auto-expand only the relevant parent when navigating directly to a child route
  // (collapses any other open menu)
  React.useEffect(() => {
    setOpenMenus(() => {
      const next: Record<string, boolean> = {};
      navItems.forEach((item) => {
        if (item.children) {
          next[item.href] = location.startsWith(item.href);
        }
      });
      return next;
    });
  }, [location]);

  function handleLogout() {
    adminLogout();
    navigate("/admin/login");
  }

  function toggleMenu(href: string) {
    setOpenMenus((prev) => {
      const isCurrentlyOpen = !!prev[href];
      const next: Record<string, boolean> = {};
      navItems.forEach((item) => {
        if (item.children) {
          next[item.href] = false;
        }
      });
      // If it was closed, open only this one. If it was open, close it (accordion collapse).
      next[href] = !isCurrentlyOpen;
      return next;
    });
  }

  const Sidebar = () => (
    <aside className="flex flex-col h-full" style={{ background: "#0F2C59" }}>
      {/* Logo */}
      <div className="px-6 py-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: "#D4AF37" }}
          >
            <Building2 className="w-5 h-5" style={{ color: "#0F2C59" }} />
          </div>
          <div>
            <p
              className="text-white font-bold text-sm leading-none"
              style={{ fontFamily: "Poppins, sans-serif" }}
            >
              Bhairab
            </p>
            <p className="text-white/50 text-xs mt-0.5">Admin Panel</p>
          </div>
        </div>
      </div>

      {/* Nav */}
      <style>{`
        .admin-sidebar-nav::-webkit-scrollbar {
          display: none;
        }
      `}</style>
      <nav
        className="admin-sidebar-nav flex-1 px-3 py-4 space-y-0.5 overflow-y-auto"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {navItems.map(({ href, label, icon: Icon, children }) => {
          const active =
            href === "/admin"
              ? location === "/admin"
              : location.startsWith(href);
          const hasChildren = !!children && children.length > 0;
          const isOpen = openMenus[href];

          if (hasChildren) {
            return (
              <div key={href}>
                <button
                  onClick={() => toggleMenu(href)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    active && !isOpen
                      ? "text-white"
                      : "text-white/60 hover:text-white hover:bg-white/10"
                  }`}
                  style={
                    active && !isOpen
                      ? { background: "#D4AF37", color: "#0F2C59" }
                      : {}
                  }
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 text-left">{label}</span>
                  {isOpen ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronRight className="w-3.5 h-3.5" />
                  )}
                </button>

                {isOpen && (
                  <div className="mt-0.5 ml-4 pl-3 border-l border-white/10 space-y-0.5">
                    {children!.map((child) => {
                      const childActive = location === child.href;
                      const ChildIcon = child.icon;
                      return (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                            childActive
                              ? "text-white"
                              : "text-white/50 hover:text-white hover:bg-white/10"
                          }`}
                          style={
                            childActive
                              ? {
                                  background: "rgba(212,175,55,0.2)",
                                  color: "#D4AF37",
                                }
                              : {}
                          }
                        >
                          <ChildIcon className="w-3.5 h-3.5 flex-shrink-0" />
                          <span>{child.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={href}
              href={href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                active
                  ? "text-white"
                  : "text-white/60 hover:text-white hover:bg-white/10"
              }`}
              style={active ? { background: "#D4AF37", color: "#0F2C59" } : {}}
            >
              <Icon className="w-4 h-4 flex-shrink-0" />
              <span>{label}</span>
              {active && <ChevronRight className="w-3 h-3 ml-auto" />}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-white/10">
        <Link
          href="/"
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:text-white hover:bg-white/10 mb-1"
        >
          <HomeIcon className="w-4 h-4" />
          <span>View Website</span>
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:flex-col lg:w-60 lg:flex-shrink-0">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-60 flex flex-col">
            <Sidebar />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-4 flex-shrink-0">
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-5 h-5 text-gray-600" />
          </button>
          <div className="flex-1" />
          <span className="text-sm text-gray-500">Admin</span>
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
            style={{ background: "#0F2C59" }}
          >
            A
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
