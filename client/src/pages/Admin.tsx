import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RefreshCw, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";

interface Transaction {
  type: "Kirim" | "Chiqim";
  amount: number;
  date: string;
}

export default function Admin() {
  const [, setLocation] = useLocation();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const user = JSON.parse(localStorage.getItem("bank_user") || "{}");

  useEffect(() => {
    if (!user.name) {
      setLocation("/");
      return;
    }
    loadTransactions();
  }, [setLocation]);

  const loadTransactions = () => {
    const stored = localStorage.getItem("bank_transactions");
    setTransactions(
      stored
        ? JSON.parse(stored)
        : [
            { type: "Kirim", amount: 1000000, date: "2024-01-10" },
            { type: "Chiqim", amount: 250000, date: "2024-01-12" },
          ]
    );
  };

  const handleRefresh = () => {
    loadTransactions();
    alert("Ma'lumotlar yangilandi!");
  };

  const handleLogout = () => {
    localStorage.removeItem("bank_user");
    setLocation("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />

      <main className="max-w-6xl mx-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            <p className="text-gray-600 mt-2">Barcha tranzaksiyalarni kuzatish va boshqarish</p>
          </div>
          <Button
            onClick={() => setLocation("/dashboard")}
            variant="outline"
            className="border-green-700 text-green-700 hover:bg-green-50"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Kabinetga qaytish
          </Button>
        </div>

        <Card className="p-6 shadow-lg">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Barcha Tranzaksiyalar</h2>
            <Button
              onClick={handleRefresh}
              className="bg-green-700 hover:bg-green-800 text-white font-bold"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Yangilash
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-300 bg-gray-100">
                  <th className="text-left py-4 px-6 font-bold text-green-700">ID</th>
                  <th className="text-left py-4 px-6 font-bold text-green-700">Turi</th>
                  <th className="text-left py-4 px-6 font-bold text-green-700">Miqdor</th>
                  <th className="text-left py-4 px-6 font-bold text-green-700">Sana</th>
                </tr>
              </thead>
              <tbody>
                {transactions.length > 0 ? (
                  transactions.map((t, i) => (
                    <tr key={i} className="border-b border-gray-200 hover:bg-gray-50 transition">
                      <td className="py-4 px-6 font-semibold text-gray-800">{i + 1}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`px-3 py-1 rounded-full font-semibold text-white ${
                            t.type === "Kirim" ? "bg-green-600" : "bg-red-600"
                          }`}
                        >
                          {t.type}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-bold text-gray-800">
                        {t.amount.toLocaleString()} UZS
                      </td>
                      <td className="py-4 px-6 text-gray-600">{t.date}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} className="py-8 text-center text-gray-500">
                      Hozircha tranzaksiyalar yo'q
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="mt-6 p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
            <p className="text-sm text-blue-900">
              <strong>Jami tranzaksiyalar:</strong> {transactions.length}
            </p>
          </div>
        </Card>
      </main>
    </div>
  );
}
