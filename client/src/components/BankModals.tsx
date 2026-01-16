import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

interface TransferModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TransferModal({ open, onOpenChange }: TransferModalProps) {
  const [toUserId, setToUserId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");

  const transferMutation = trpc.transaction.create.useMutation({
    onSuccess: () => {
      toast.success("Pul muvaffaqiyatli o'tkazildi!");
      setToUserId("");
      setAmount("");
      setDescription("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message || "O'tkazma xatosi");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!toUserId || !amount) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    transferMutation.mutate({
      toUserId: parseInt(toUserId),
      amount,
      description,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Pul o'tkazish</DialogTitle>
          <DialogDescription>
            Boshqa foydalanuvchiga pul o'tkazing
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="toUserId">Qabul qiluvchi ID</Label>
            <Input
              id="toUserId"
              type="number"
              placeholder="Foydalanuvchi ID"
              value={toUserId}
              onChange={(e) => setToUserId(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="amount">Miqdor (UZS)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Miqdor kiriting"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="description">Izoh</Label>
            <Input
              id="description"
              placeholder="Izoh (ixtiyoriy)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-green-600 hover:bg-green-700"
            disabled={transferMutation.isPending}
          >
            {transferMutation.isPending ? "Yuborilmoqda..." : "O'tkazish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface DepositModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  accounts: any[];
}

export function DepositModal({ open, onOpenChange, accounts }: DepositModalProps) {
  const [accountId, setAccountId] = useState("");
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("12");
  const [term, setTerm] = useState("12");

  const depositMutation = trpc.deposit.create.useMutation({
    onSuccess: () => {
      toast.success("Omonat muvaffaqiyatli ochildi!");
      setAccountId("");
      setAmount("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message || "Omonat xatosi");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountId || !amount) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    depositMutation.mutate({
      accountId: parseInt(accountId),
      depositAmount: amount,
      interestRate: rate,
      depositTerm: parseInt(term),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Omonat Ochish</DialogTitle>
          <DialogDescription>
            Yangi omonat hisob ochib, foiz daromad olish
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="account">Hisob</Label>
            <Select value={accountId} onValueChange={setAccountId}>
              <SelectTrigger>
                <SelectValue placeholder="Hisob tanlang" />
              </SelectTrigger>
              <SelectContent>
                {accounts.map((acc) => (
                  <SelectItem key={acc.id} value={acc.id.toString()}>
                    {acc.accountNumber} - {acc.balance} UZS
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="amount">Omonat Miqdori (UZS)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Miqdor kiriting"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="rate">Foiz Stavkasi (% yillik)</Label>
            <Input
              id="rate"
              type="number"
              placeholder="12"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="term">Muddat (oylar)</Label>
            <Select value={term} onValueChange={setTerm}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6">6 oy</SelectItem>
                <SelectItem value="12">12 oy</SelectItem>
                <SelectItem value="24">24 oy</SelectItem>
                <SelectItem value="36">36 oy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={depositMutation.isPending}
          >
            {depositMutation.isPending ? "Ochilmoqda..." : "Omonat Ochish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface LoanModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LoanModal({ open, onOpenChange }: LoanModalProps) {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("15");
  const [term, setTerm] = useState("12");
  const [monthlyPayment, setMonthlyPayment] = useState("0");

  const loanMutation = trpc.loan.create.useMutation({
    onSuccess: () => {
      toast.success("Qarz ariza yuborildi!");
      setAmount("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message || "Qarz xatosi");
    },
  });

  const calculatePayment = (principal: number, annualRate: number, months: number) => {
    const monthlyRate = annualRate / 100 / 12;
    const payment = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    setMonthlyPayment(payment.toLocaleString("uz-UZ", { maximumFractionDigits: 0 }));
  };

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAmount(val);
    if (val) {
      calculatePayment(parseFloat(val), parseFloat(rate), parseInt(term));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount) {
      toast.error("Qarz miqdorini kiriting");
      return;
    }
    loanMutation.mutate({
      loanAmount: amount,
      interestRate: rate,
      loanTerm: parseInt(term),
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Qarz Olish</DialogTitle>
          <DialogDescription>
            Qarz ariza yuborib, pul olish
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="amount">Qarz Miqdori (UZS)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Miqdor kiriting"
              value={amount}
              onChange={handleAmountChange}
            />
          </div>
          <div>
            <Label htmlFor="rate">Foiz Stavkasi (% yillik)</Label>
            <Input
              id="rate"
              type="number"
              placeholder="15"
              value={rate}
              onChange={(e) => {
                setRate(e.target.value);
                if (amount) calculatePayment(parseFloat(amount), parseFloat(e.target.value), parseInt(term));
              }}
            />
          </div>
          <div>
            <Label htmlFor="term">Muddat (oylar)</Label>
            <Select value={term} onValueChange={(val) => {
              setTerm(val);
              if (amount) calculatePayment(parseFloat(amount), parseFloat(rate), parseInt(val));
            }}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="6">6 oy</SelectItem>
                <SelectItem value="12">12 oy</SelectItem>
                <SelectItem value="24">24 oy</SelectItem>
                <SelectItem value="36">36 oy</SelectItem>
                <SelectItem value="60">60 oy</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-gray-600">Oylik To'lov</p>
            <p className="text-2xl font-bold text-blue-600">{monthlyPayment} UZS</p>
          </div>
          <Button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700"
            disabled={loanMutation.isPending}
          >
            {loanMutation.isPending ? "Yuborilmoqda..." : "Qarz Ariza Yuborish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface BillModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function BillModal({ open, onOpenChange }: BillModalProps) {
  const [billType, setBillType] = useState("electricity");
  const [provider, setProvider] = useState("");
  const [amount, setAmount] = useState("");

  const billMutation = trpc.bill.create.useMutation({
    onSuccess: () => {
      toast.success("To'lov muvaffaqiyatli qilindi!");
      setProvider("");
      setAmount("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message || "To'lov xatosi");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!provider || !amount) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    billMutation.mutate({
      billType: billType as any,
      provider,
      billAmount: amount,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>To'lov Qilish</DialogTitle>
          <DialogDescription>
            Utility bills va boshqa to'lovlarni qiling
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="billType">To'lov Turi</Label>
            <Select value={billType} onValueChange={setBillType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="electricity">Elektr</SelectItem>
                <SelectItem value="water">Suv</SelectItem>
                <SelectItem value="internet">Internet</SelectItem>
                <SelectItem value="mobile">Mobil</SelectItem>
                <SelectItem value="insurance">Sug'urta</SelectItem>
                <SelectItem value="other">Boshqa</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="provider">Provayder</Label>
            <Input
              id="provider"
              placeholder="Provayder nomi"
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="amount">Miqdor (UZS)</Label>
            <Input
              id="amount"
              type="number"
              placeholder="Miqdor kiriting"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700"
            disabled={billMutation.isPending}
          >
            {billMutation.isPending ? "Qilinmoqda..." : "To'lovni Qilish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface InvestmentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InvestmentModal({ open, onOpenChange }: InvestmentModalProps) {
  const [type, setType] = useState("stocks");
  const [symbol, setSymbol] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");

  const investMutation = trpc.investment.create.useMutation({
    onSuccess: () => {
      toast.success("Investitsiya muvaffaqiyatli qo'shildi!");
      setSymbol("");
      setQuantity("");
      setPrice("");
      onOpenChange(false);
    },
    onError: (error) => {
      toast.error(error.message || "Investitsiya xatosi");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!symbol || !quantity || !price) {
      toast.error("Barcha maydonlarni to'ldiring");
      return;
    }
    investMutation.mutate({
      investmentType: type as any,
      symbol,
      quantity,
      purchasePrice: price,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Investitsiya Qo'shish</DialogTitle>
          <DialogDescription>
            Qiymatlı qog'ozlar va aktsiyalarga investitsiya qiling
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="type">Investitsiya Turi</Label>
            <Select value={type} onValueChange={setType}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="stocks">Aktsiyalar</SelectItem>
                <SelectItem value="bonds">Obligatsiyalar</SelectItem>
                <SelectItem value="mutual_funds">Investitsiya Fondlari</SelectItem>
                <SelectItem value="crypto">Kriptovalyuta</SelectItem>
                <SelectItem value="gold">Oltin</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="symbol">Simvol</Label>
            <Input
              id="symbol"
              placeholder="AAPL, GOOGL va boshqalar"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="quantity">Miqdor</Label>
            <Input
              id="quantity"
              type="number"
              placeholder="Miqdor"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="price">Narxi (UZS)</Label>
            <Input
              id="price"
              type="number"
              placeholder="Narxi"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
          </div>
          <Button
            type="submit"
            className="w-full bg-amber-600 hover:bg-amber-700"
            disabled={investMutation.isPending}
          >
            {investMutation.isPending ? "Qo'shilmoqda..." : "Investitsiya Qo'shish"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
