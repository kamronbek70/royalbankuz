import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

interface Transaction {
  type: "Kirim" | "Chiqim";
  amount: number;
  date: string;
}

export default function Transactions() {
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

  const handleLogout = () => {
    localStorage.removeItem("bank_user");
    setLocation("/");
  };

  const totalIncome = transactions
    .filter((t) => t.type === "Kirim")
    .reduce((sum, t) => sum + t.amount, 0);
  const totalExpense = transactions
    .filter((t) => t.type === "Chiqim")
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900">Tranzaksiyalar Tarixi</h1>
            <p className="text-gray-600 mt-2">Barcha kirim va chiqimlarni ko'ring</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <Card className="p-6 bg-green-50 border-l-4 border-green-600">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Jami Kirim</h3>
              <p className="text-3xl font-bold text-green-700">
                {totalIncome.toLocaleString()} UZS
              </p>
            </Card>
            <Card className="p-6 bg-red-50 border-l-4 border-red-600">
              <h3 className="text-sm font-semibold text-gray-600 mb-2">Jami Chiqim</h3>
              <p className="text-3xl font-bold text-red-700">
                {totalExpense.toLocaleString()} UZS
              </p>
            </Card>
          </div>

          {/* Transactions Table */}
          <Card className="p-6 shadow-lg">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Barcha Tranzaksiyalar</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-100">
                    <th className="text-left py-4 px-6 font-bold text-green-700">#</th>
                    <th className="text-left py-4 px-6 font-bold text-green-700">Turi</th>
                    <th className="text-left py-4 px-6 font-bold text-green-700">Miqdor</th>
                    <th className="text-left py-4 px-6 font-bold text-green-700">Sana</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.length > 0 ? (
                    transactions.map((t, i) => (
                      <tr
                        key={i}
                        className="border-b border-gray-200 hover:bg-gray-50 transition"
                      >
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
                          <span className={t.type === "Kirim" ? "text-green-600" : "text-red-600"}>
                            {t.type === "Kirim" ? "+" : "-"}
                            {t.amount.toLocaleString()} UZS
                          </span>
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
          </Card>
        </main>
      </div>
    </div>
  );
}
