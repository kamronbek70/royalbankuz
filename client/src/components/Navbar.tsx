import { Button } from "@/components/ui/button";
import { Crown, LogOut } from "lucide-react";

interface NavbarProps {
  user: {
    name: string;
    avatar: string;
  };
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  return (
    <nav className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Crown className="w-8 h-8 text-yellow-400" />
          <h1 className="text-2xl font-bold">Royal Bank</h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-semibold">{user.name}</span>
          <img
            src={user.avatar}
            alt={user.name}
            className="w-10 h-10 rounded-full border-2 border-yellow-400 object-cover"
          />
          <Button
            onClick={onLogout}
            variant="outline"
            className="border-white text-white hover:bg-green-800"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Chiqish
          </Button>
        </div>
      </div>
    </nav>
  );
}
