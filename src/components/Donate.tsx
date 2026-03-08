import { Heart, Home, BookOpen, Users, DollarSign, CreditCard } from 'lucide-react';

const Donate = () => {
  const causes = [
    {
      icon: Home,
      title: 'Masjid Operations',
      description: 'Help cover utilities, maintenance, and daily operational costs',
      suggested: '$50',
    },
    {
      icon: BookOpen,
      title: 'Education Programs',
      description: 'Support Islamic education classes and weekend school',
      suggested: '$75',
    },
    {
      icon: Users,
      title: 'Community Services',
      description: 'Fund social programs, food drives, and community outreach',
      suggested: '$100',
    },
  ];

  const amounts = ['25', '50', '100', '250', '500', 'Custom'];

  return (
    <section id="donate" className="py-20 bg-gradient-to-br from-emerald-600 via-emerald-700 to-emerald-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <Heart className="w-16 h-16 mx-auto mb-6 text-emerald-200" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Support Masjid Bilal</h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-4">
            Your generous donations help keep our masjid thriving and our community strong
          </p>
          <div className="text-emerald-200 italic">
            "The example of those who spend their wealth in the way of Allah is like a seed of grain that sprouts seven ears"
            <span className="block text-sm mt-2">Surah Al-Baqarah, 2:261</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {causes.map((cause) => {
            const Icon = cause.icon;
            return (
              <div
                key={cause.title}
                className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all"
              >
                <Icon className="w-12 h-12 mb-4 text-emerald-200" />
                <h3 className="text-2xl font-bold mb-3">{cause.title}</h3>
                <p className="text-emerald-100 mb-4">{cause.description}</p>
                <div className="text-emerald-200 font-semibold">
                  Suggested: ${cause.suggested}
                </div>
              </div>
            );
          })}
        </div>

        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              Make a Donation
            </h3>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                Select Amount
              </label>
              <div className="grid grid-cols-3 gap-4">
                {amounts.map((amount) => (
                  <button
                    key={amount}
                    className="py-3 px-4 border-2 border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all"
                  >
                    {amount === 'Custom' ? amount : `$${amount}`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-gray-700 font-semibold mb-3">
                Donation Frequency
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button className="py-3 px-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                  One-Time
                </button>
                <button className="py-3 px-4 border-2 border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-600 hover:text-white transition-all">
                  Monthly
                </button>
              </div>
            </div>

            <button className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 text-white py-4 rounded-lg font-bold text-lg hover:from-emerald-700 hover:to-emerald-800 transition-all shadow-lg flex items-center justify-center space-x-2">
              <CreditCard className="w-6 h-6" />
              <span>Proceed to Payment</span>
            </button>

            <div className="mt-6 text-center text-sm text-gray-600">
              <p>All donations are tax-deductible. Tax ID: XX-XXXXXXX</p>
            </div>
          </div>

          <div className="bg-emerald-50 p-6 border-t border-emerald-100">
            <h4 className="font-semibold text-gray-800 mb-3 flex items-center justify-center">
              <DollarSign className="w-5 h-5 mr-2 text-emerald-600" />
              Other Ways to Donate
            </h4>
            <div className="space-y-2 text-gray-700 text-sm">
              <p><span className="font-semibold">Zelle:</span> donate@masjidbilal.org</p>
              <p><span className="font-semibold">Mail Check to:</span> Masjid Bilal, 123 Community Ave, City, ST 12345</p>
              <p><span className="font-semibold">In Person:</span> Visit during office hours</p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-emerald-100 text-lg">
            May Allah accept your donation and multiply your rewards. Jazakum Allahu Khairan!
          </p>
        </div>
      </div>
    </section>
  );
};

export default Donate;
