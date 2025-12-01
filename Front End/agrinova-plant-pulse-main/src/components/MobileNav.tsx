import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Leaf, User } from "lucide-react";

const MobileNav = () => {
  const location = useLocation();

  const navItems = [
    {
      path: "/plants",
      label: "Plants",
      icon: Leaf,
    },
    {
      path: "/account",
      label: "Account", 
      icon: User,
    },
  ];

  return (
    <nav className="glass-nav fixed bottom-0 left-0 right-0 z-50 px-4 py-2">
      <div className="flex items-center justify-around max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-smooth ${
                isActive
                  ? "text-primary neon-glow"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <item.icon className={`h-6 w-6 ${isActive ? "text-primary" : ""}`} />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNav;