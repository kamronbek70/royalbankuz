import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { LogOut, Send, Calculator, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";

interface User {
  name: string;
  avatar: string;
  balance: number;
  deposit: number;
}

interface Transaction {
  type: "Kirim" | "Chiqim";
  amount: number;
  date: string;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isTransferOpen, setIsTransferOpen] = useState(false);
  const [transferCard, setTransferCard] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [loanAmount, setLoanAmount] = useState("10000000");
  const [loanTerm, setLoanTerm] = useState("12");
  const [loanRate, setLoanRate] = useState("22");
  const [loanResult, setLoanResult] = useState<{ monthly: number; total: number } | null>(null);

  useEffect(() => {
    const userData = localStorage.getItem("bank_user");
    if (!userData) {
      setLocation("/");
      return;
    }
    setUser(JSON.parse(userData));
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

  const handleTransfer = () => {
    if (!user || !transferCard || !transferAmount) return;

    const amount = parseFloat(transferAmount);
    if (amount > user.balance) {
      alert("Mablag' yetarli emas!");
      return;
    }

    const newBalance = user.balance - amount;
    const updatedUser = { ...user, balance: newBalance };
    setUser(updatedUser);
    localStorage.setItem("bank_user", JSON.stringify(updatedUser));

    const newTransaction: Transaction = {
      type: "Chiqim",
      amount,
      date: new Date().toISOString().split("T")[0],
    };

    const updated = [newTransaction, ...transactions];
    setTransactions(updated);
    localStorage.setItem("bank_transactions", JSON.stringify(updated));

    alert("O'tkazma muvaffaqiyatli amalga oshirildi!");
    setIsTransferOpen(false);
    setTransferCard("");
    setTransferAmount("");
  };

  const calculateLoan = () => {
    const principal = parseFloat(loanAmount);
    const months = parseFloat(loanTerm);
    const monthlyRate = parseFloat(loanRate) / 100 / 12;

    const monthlyPayment =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);
    const totalPayment = monthlyPayment * months;

    setLoanResult({
      monthly: Math.round(monthlyPayment),
      total: Math.round(totalPayment),
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("bank_user");
    setLocation("/");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} onLogout={handleLogout} />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {/* Balance Card */}
            <Card className="bg-gradient-to-br from-green-700 to-green-900 text-white p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Umumiy Balans</h3>
              <div className="text-4xl font-bold text-yellow-400 mb-4">
                {user.balance.toLocaleString()} UZS
              </div>
              <Button
                onClick={() => setIsTransferOpen(true)}
                className="w-full bg-yellow-500 hover:bg-yellow-600 text-green-900 font-bold"
              >
                <Send className="w-4 h-4 mr-2" />
                Pul o'tkazish
              </Button>
            </Card>

            {/* Deposit Card */}
            <Card className="bg-white p-6 shadow-lg border-l-4 border-yellow-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Omonatlar</h3>
              <div className="text-4xl font-bold text-green-700 mb-2">
                {user.deposit.toLocaleString()} UZS
              </div>
              <p className="text-gray-600 text-sm">Yillik 24% gacha</p>
            </Card>
          </div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Transactions */}
            <Card className="lg:col-span-2 p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4">Oxirgi Tranzaksiyalar</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-green-700">Turi</th>
                      <th className="text-left py-3 px-4 font-semibold text-green-700">Miqdor</th>
                      <th className="text-left py-3 px-4 font-semibold text-green-700">Sana</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((t, i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <span
                            className={`font-semibold ${
                              t.type === "Kirim" ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {t.type}
                          </span>
                        </td>
                        <td className="py-3 px-4 font-semibold text-gray-800">
                          {t.amount.toLocaleString()} UZS
                        </td>
                        <td className="py-3 px-4 text-gray-600">{t.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>

            {/* Loan Calculator */}
            <Card className="p-6 shadow-lg">
              <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Calculator className="w-5 h-5 text-green-700" />
                Kredit Kalkulyatori
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Summa (UZS)
                  </label>
                  <Input
                    type="number"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(e.target.value)}
                    className="border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Muddat (oy)
                  </label>
                  <Input
                    type="number"
                    value={loanTerm}
                    onChange={(e) => setLoanTerm(e.target.value)}
                    className="border-gray-300"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Foiz (%)
                  </label>
                  <Input
                    type="number"
                    value={loanRate}
                    onChange={(e) => setLoanRate(e.target.value)}
                    className="border-gray-300"
                  />
                </div>
                <Button
                  onClick={calculateLoan}
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-bold"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Hisoblash
                </Button>

                {loanResult && (
                  <div className="mt-4 p-4 bg-green-50 border-l-4 border-green-700 rounded">
                    <p className="text-sm text-gray-700 mb-2">
                      <strong>Oylik to'lov:</strong>{" "}
                      <span className="text-green-700 font-bold">
                        {loanResult.monthly.toLocaleString()} UZS
                      </span>
                    </p>
                    <p className="text-sm text-gray-700">
                      <strong>Jami qaytarish:</strong>{" "}
                      <span className="text-green-700 font-bold">
                        {loanResult.total.toLocaleString()} UZS
                      </span>
                    </p>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </main>
      </div>

      {/* Transfer Modal */}
      <Dialog open={isTransferOpen} onOpenChange={setIsTransferOpen}>
        <DialogContent className="bg-white">
          <DialogHeader>
            <DialogTitle className="text-green-900">Pul o'tkazish</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Karta raqami
              </label>
              <Input
                type="text"
                placeholder="8600 **** **** ****"
                value={transferCard}
                onChange={(e) => setTransferCard(e.target.value)}
                maxLength={19}
                className="border-gray-300"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Summa</label>
              <Input
                type="number"
                placeholder="0.00"
                value={transferAmount}
                onChange={(e) => setTransferAmount(e.target.value)}
                className="border-gray-300"
              />
            </div>
            <Button
              onClick={handleTransfer}
              className="w-full bg-green-700 hover:bg-green-800 text-white font-bold"
            >
              Yuborish
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
