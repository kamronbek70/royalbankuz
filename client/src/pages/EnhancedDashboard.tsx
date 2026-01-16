import { useState, useEffect } from "react";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  CreditCard, 
  Send, 
  TrendingUp, 
  Wallet, 
  PiggyBank,
  Zap,
  BarChart3,
  Settings,
  Bell,
  LogOut,
  Plus
} from "lucide-react";
import DashboardLayout from "@/components/DashboardLayout";
import {
  TransferModal,
  DepositModal,
  LoanModal,
  BillModal,
  InvestmentModal,
} from "@/components/BankModals";

export default function EnhancedDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("overview");
  
  // Modal states
  const [transferOpen, setTransferOpen] = useState(false);
  const [depositOpen, setDepositOpen] = useState(false);
  const [loanOpen, setLoanOpen] = useState(false);
  const [billOpen, setBillOpen] = useState(false);
  const [investmentOpen, setInvestmentOpen] = useState(false);

  // API calls
  const accountsQuery = trpc.account.list.useQuery();
  const cardsQuery = trpc.card.list.useQuery();
  const transactionsQuery = trpc.transaction.list.useQuery({ limit: 10 });
  const loansQuery = trpc.loan.list.useQuery();
  const investmentsQuery = trpc.investment.list.useQuery();
  const billsQuery = trpc.bill.list.useQuery();
  const depositsQuery = trpc.deposit.list.useQuery();
  const notificationsQuery = trpc.notification.list.useQuery();

  const accounts = accountsQuery.data || [];
  const cards = cardsQuery.data || [];
  const transactions = transactionsQuery.data || [];
  const loans = loansQuery.data || [];
  const investments = investmentsQuery.data || [];
  const bills = billsQuery.data || [];
  const deposits = depositsQuery.data || [];
  const notifications = notificationsQuery.data || [];

  // Calculate total balance
  const totalBalance = accounts.reduce((sum, acc) => sum + parseFloat(acc.balance || "0"), 0);
  const totalInvested = investments.reduce((sum, inv) => sum + parseFloat(inv.currentValue || "0"), 0);
  const totalLoans = loans.reduce((sum, loan) => sum + parseFloat(loan.loanAmount || "0"), 0);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Royal Bank</h1>
            <p className="text-gray-600">Xush kelibsiz, {user?.name}!</p>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
              <Bell className="w-6 h-6" />
              {notifications.length > 0 && (
                <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
              )}
            </button>
            <Button onClick={logout} variant="outline">
              <LogOut className="w-4 h-4 mr-2" />
              Chiqish
            </Button>
          </div>
        </div>

        {/* Main Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-6 bg-gradient-to-br from-green-600 to-green-800 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Umumiy Balans</p>
                <p className="text-3xl font-bold">{totalBalance.toLocaleString()} UZS</p>
              </div>
              <Wallet className="w-12 h-12 opacity-20" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm">Kartalar</p>
                <p className="text-3xl font-bold">{cards.length}</p>
              </div>
              <CreditCard className="w-12 h-12 opacity-20" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-purple-600 to-purple-800 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm">Qarzlar</p>
                <p className="text-3xl font-bold">{loans.length}</p>
              </div>
              <TrendingUp className="w-12 h-12 opacity-20" />
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-amber-600 to-amber-800 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-amber-100 text-sm">Investitsiyalar</p>
                <p className="text-3xl font-bold">{investments.length}</p>
              </div>
              <BarChart3 className="w-12 h-12 opacity-20" />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Button
            onClick={() => setTransferOpen(true)}
            className="bg-green-600 hover:bg-green-700 text-white h-20 flex flex-col items-center justify-center"
          >
            <Send className="w-6 h-6 mb-2" />
            Pul o'tkazish
          </Button>
          <Button
            onClick={() => setDepositOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white h-20 flex flex-col items-center justify-center"
          >
            <PiggyBank className="w-6 h-6 mb-2" />
            Omonat ochish
          </Button>
          <Button
            onClick={() => setLoanOpen(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white h-20 flex flex-col items-center justify-center"
          >
            <TrendingUp className="w-6 h-6 mb-2" />
            Qarz olish
          </Button>
          <Button
            onClick={() => setBillOpen(true)}
            className="bg-orange-600 hover:bg-orange-700 text-white h-20 flex flex-col items-center justify-center"
          >
            <Zap className="w-6 h-6 mb-2" />
            To'lov qilish
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-100 p-1 rounded-lg">
            <TabsTrigger value="overview">Asosiy</TabsTrigger>
            <TabsTrigger value="cards">Kartalar</TabsTrigger>
            <TabsTrigger value="transactions">Tranzaksiyalar</TabsTrigger>
            <TabsTrigger value="loans">Qarzlar</TabsTrigger>
            <TabsTrigger value="investments">Investitsiyalar</TabsTrigger>
            <TabsTrigger value="bills">To'lovlar</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Transactions */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Oxirgi Tranzaksiyalar</h3>
                <div className="space-y-3">
                  {transactions.slice(0, 5).map((tx) => (
                    <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="font-semibold">{tx.description || "O'tkazma"}</p>
                        <p className="text-sm text-gray-500">{new Date(tx.createdAt).toLocaleDateString('uz-UZ')}</p>
                      </div>
                      <p className={`font-bold ${tx.transactionType === "transfer" ? "text-red-600" : "text-green-600"}`}>
                        {tx.transactionType === "transfer" ? "-" : "+"}{parseFloat(tx.amount).toLocaleString()} UZS
                      </p>
                    </div>
                  ))}
                  {transactions.length === 0 && (
                    <p className="text-center text-gray-500 py-4">Tranzaksiyalar yo'q</p>
                  )}
                </div>
              </Card>

              {/* Account Summary */}
              <Card className="p-6">
                <h3 className="text-lg font-bold mb-4">Hisob Mazmuni</h3>
                <div className="space-y-3">
                  {accounts.map((acc) => (
                    <div key={acc.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-semibold">{acc.accountNumber}</p>
                          <p className="text-sm text-gray-600">{acc.accountType}</p>
                        </div>
                        <p className="font-bold text-green-600">{parseFloat(acc.balance || "0").toLocaleString()} UZS</p>
                      </div>
                    </div>
                  ))}
                  {accounts.length === 0 && (
                    <p className="text-center text-gray-500 py-4">Hisob yo'q</p>
                  )}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Cards Tab */}
          <TabsContent value="cards">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Mening Kartalarim</h3>
                <Button size="sm" className="bg-green-600 hover:bg-green-700">
                  <Plus className="w-4 h-4 mr-2" />
                  Yangi Karta
                </Button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cards.map((card) => (
                  <div key={card.id} className="p-4 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-lg">
                    <div className="flex justify-between items-start mb-8">
                      <div>
                        <p className="text-sm text-gray-400">Karta turi</p>
                        <p className="font-semibold">{(card.cardBrand || 'visa').toUpperCase()}</p>
                      </div>
                      <span className="text-xs bg-green-600 px-2 py-1 rounded">{card.cardStatus || 'active'}</span>
                    </div>
                    <p className="text-2xl font-mono mb-4">{card.cardNumber?.slice(-4).padStart(16, '*') || '****'}</p>
                    <div className="flex justify-between">
                      <div>
                        <p className="text-xs text-gray-400">Kartadon</p>
                        <p className="font-semibold">{card.cardholderName || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400">Muddati</p>
                        <p className="font-semibold">{card.expiryDate || 'N/A'}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {cards.length === 0 && (
                  <div className="col-span-2 text-center py-8 text-gray-500">
                    Kartalar yo'q. Yangi karta qo'shish uchun tugmani bosing.
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Transactions Tab */}
          <TabsContent value="transactions">
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Barcha Tranzaksiyalar</h3>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-2 text-left font-semibold">Turi</th>
                      <th className="px-4 py-2 text-left font-semibold">Miqdor</th>
                      <th className="px-4 py-2 text-left font-semibold">Status</th>
                      <th className="px-4 py-2 text-left font-semibold">Sana</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <tr key={tx.id} className="border-b hover:bg-gray-50">
                        <td className="px-4 py-3">{tx.transactionType || 'transfer'}</td>
                        <td className="px-4 py-3 font-semibold">{parseFloat(tx.amount || '0').toLocaleString()} UZS</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 rounded text-sm ${tx.status === "completed" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                            {tx.status || 'pending'}
                          </span>
                        </td>
                        <td className="px-4 py-3">{new Date(tx.createdAt).toLocaleDateString('uz-UZ')}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {transactions.length === 0 && (
                  <div className="text-center py-8 text-gray-500">
                    Tranzaksiyalar yo'q
                  </div>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Loans Tab */}
          <TabsContent value="loans">
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Mening Qarzlarim</h3>
              <div className="space-y-4">
                {loans.map((loan) => (
                  <div key={loan.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold">{parseFloat(loan.loanAmount).toLocaleString()} UZS</p>
                        <p className="text-sm text-gray-600">{loan.loanTerm} oy muddat</p>
                      </div>
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">{loan.loanStatus}</span>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600">Oylik to'lov</p>
                        <p className="font-semibold">{parseFloat(loan.monthlyPayment).toLocaleString()} UZS</p>
                      </div>
                      <div>
                        <p className="text-gray-600">Foiz stavkasi</p>
                        <p className="font-semibold">{loan.interestRate}%</p>
                      </div>
                      <div>
                        <p className="text-gray-600">To'langan</p>
                        <p className="font-semibold">{parseFloat(loan.paidAmount || "0").toLocaleString()} UZS</p>
                      </div>
                    </div>
                  </div>
                ))}
                {loans.length === 0 && (
                  <p className="text-center text-gray-500 py-8">Qarzlar yo'q</p>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Investments Tab */}
          <TabsContent value="investments">
            <Card className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold">Mening Investitsiyalarim</h3>
                <Button
                  onClick={() => setInvestmentOpen(true)}
                  size="sm"
                  className="bg-amber-600 hover:bg-amber-700"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Yangi Investitsiya
                </Button>
              </div>
              <div className="space-y-4">
                {investments.map((inv) => (
                  <div key={inv.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{inv.symbol}</p>
                        <p className="text-sm text-gray-600">{inv.investmentType}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">{parseFloat(inv.currentValue).toLocaleString()} UZS</p>
                        <p className={`text-sm ${parseFloat(inv.gainLoss) >= 0 ? "text-green-600" : "text-red-600"}`}>
                          {parseFloat(inv.gainLoss) >= 0 ? "+" : ""}{parseFloat(inv.gainLoss).toLocaleString()} ({inv.gainLossPercent}%)
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
                {investments.length === 0 && (
                  <p className="text-center text-gray-500 py-8">Investitsiyalar yo'q</p>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Bills Tab */}
          <TabsContent value="bills">
            <Card className="p-6">
              <h3 className="text-lg font-bold mb-4">Mening To'lovlarim</h3>
              <div className="space-y-4">
                {bills.map((bill) => (
                  <div key={bill.id} className="p-4 border rounded-lg flex justify-between items-center">
                    <div>
                      <p className="font-semibold">{bill.provider}</p>
                      <p className="text-sm text-gray-600">{bill.billType}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold">{parseFloat(bill.billAmount).toLocaleString()} UZS</p>
                      <span className={`text-xs px-2 py-1 rounded ${bill.billStatus === "paid" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                        {bill.billStatus}
                      </span>
                    </div>
                  </div>
                ))}
                {bills.length === 0 && (
                  <p className="text-center text-gray-500 py-8">To'lovlar yo'q</p>
                )}
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Modals */}
      <TransferModal open={transferOpen} onOpenChange={setTransferOpen} />
      <DepositModal open={depositOpen} onOpenChange={setDepositOpen} accounts={accounts} />
      <LoanModal open={loanOpen} onOpenChange={setLoanOpen} />
      <BillModal open={billOpen} onOpenChange={setBillOpen} />
      <InvestmentModal open={investmentOpen} onOpenChange={setInvestmentOpen} />
    </DashboardLayout>
  );
}
