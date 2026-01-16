import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowRight, CreditCard, TrendingUp, PiggyBank, Shield, Zap, BarChart3 } from "lucide-react";
import { getLoginUrl } from "@/const";
import { useLocation } from "wouter";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-green-600" />
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
        {/* Header */}
        <header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-800 rounded-lg flex items-center justify-center text-white font-bold">
                RB
              </div>
              <h1 className="text-2xl font-bold text-gray-900">Royal Bank</h1>
            </div>
            <Button 
              onClick={() => navigate("/dashboard")}
              className="bg-green-600 hover:bg-green-700 text-white"
            >
              Dashboardga o'tish
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 py-16">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Xush kelibsiz, {user?.name}!
            </h2>
            <p className="text-xl text-gray-600">
              Royal Bank - zamonaviy bank xizmatlarining eng yaxshi variantı
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            <FeatureCard
              icon={<CreditCard className="w-8 h-8" />}
              title="Kartalar Boshqarish"
              description="Virtual va fizik kartalarni oson boshqaring, limitlarni o'rnating"
            />
            <FeatureCard
              icon={<TrendingUp className="w-8 h-8" />}
              title="Investitsiyalar"
              description="Qiymatlı qog'ozlar, aktsiyalar va boshqa investitsiyalarga pul qo'ying"
            />
            <FeatureCard
              icon={<PiggyBank className="w-8 h-8" />}
              title="Omonatlar"
              description="Yuqori foiz stavkasi bilan omonat ochib, pulni ko'paytirib chiqing"
            />
            <FeatureCard
              icon={<Shield className="w-8 h-8" />}
              title="Xavfsizlik"
              description="2FA, biometrik autentifikatsiya va 24/7 monitoring"
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Tez To'lovlar"
              description="Utility bills, internet, mobil va boshqa to'lovlarni tez qiling"
            />
            <FeatureCard
              icon={<BarChart3 className="w-8 h-8" />}
              title="Analytics"
              description="Batafsil statistika va xarajatlar tahlili"
            />
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-green-600 to-green-800 text-white rounded-lg p-12 text-center">
            <h3 className="text-3xl font-bold mb-4">Dashboardga o'tish</h3>
            <p className="text-lg mb-8 opacity-90">
              Barcha bank xizmatlarini bitta joyda boshqaring
            </p>
            <Button 
              onClick={() => navigate("/dashboard")}
              className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-3"
            >
              Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-600 to-green-800">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center font-bold text-green-600">
              RB
            </div>
            <h1 className="text-2xl font-bold text-white">Royal Bank</h1>
          </div>
          <Button 
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-white text-green-600 hover:bg-gray-100"
          >
            Kirish
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-4 py-20">
        <div className="text-center text-white mb-16">
          <h2 className="text-5xl font-bold mb-4">
            Zamonaviy Bank Xizmatları
          </h2>
          <p className="text-xl opacity-90 mb-8">
            Royal Bank bilan pul boshqarish oson va xavfsiz
          </p>
          <Button 
            onClick={() => window.location.href = getLoginUrl()}
            className="bg-white text-green-600 hover:bg-gray-100 font-semibold px-8 py-3 text-lg"
          >
            Boshlash
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <FeatureCard
            icon={<CreditCard className="w-8 h-8" />}
            title="Kartalar Boshqarish"
            description="Virtual va fizik kartalarni oson boshqaring"
            dark
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Investitsiyalar"
            description="Qiymatlı qog'ozlarga pul qo'ying"
            dark
          />
          <FeatureCard
            icon={<PiggyBank className="w-8 h-8" />}
            title="Omonatlar"
            description="Yuqori foiz stavkasi bilan omonat ochib chiqing"
            dark
          />
          <FeatureCard
            icon={<Shield className="w-8 h-8" />}
            title="Xavfsizlik"
            description="2FA va biometrik autentifikatsiya"
            dark
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8" />}
            title="Tez To'lovlar"
            description="Utility bills va boshqa to'lovlar"
            dark
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8" />}
            title="Analytics"
            description="Batafsil statistika va tahlil"
            dark
          />
        </div>
      </main>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  dark = false 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  dark?: boolean;
}) {
  return (
    <div className={`p-6 rounded-lg ${dark ? 'bg-white/10 backdrop-blur-md text-white' : 'bg-white text-gray-900'}`}>
      <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${dark ? 'bg-white/20' : 'bg-green-100'}`}>
        <div className={dark ? 'text-white' : 'text-green-600'}>
          {icon}
        </div>
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className={dark ? 'opacity-90' : 'text-gray-600'}>{description}</p>
    </div>
  );
}
