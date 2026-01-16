import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useState } from "react";
import { useLocation } from "wouter";
import { Crown } from "lucide-react";

export default function Login() {
  const [, setLocation] = useLocation();
  const [username, setUsername] = useState("");
  const [avatar, setAvatar] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) return;

    const userData = {
      name: username,
      avatar: avatar || `https://ui-avatars.com/api/?name=${username}&background=2E7D32&color=fff`,
      balance: 5000000,
      deposit: 1200000,
    };

    localStorage.setItem("bank_user", JSON.stringify(userData));
    setLocation("/dashboard");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-green-800 to-green-950 flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <div className="p-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <Crown className="w-8 h-8 text-yellow-600" />
            <h1 className="text-3xl font-bold text-green-900">Royal Bank</h1>
          </div>
          <p className="text-center text-gray-600 mb-8">Xush kelibsiz! Tizimga kiring.</p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Foydalanuvchi ismi
              </label>
              <Input
                type="text"
                placeholder="Ismingizni kiriting"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="border-gray-300"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Avatar URL (ixtiyoriy)
              </label>
              <Input
                type="url"
                placeholder="https://example.com/photo.jpg"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="border-gray-300"
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold py-2 rounded-lg transition"
            >
              Kirish
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
