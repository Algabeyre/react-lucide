import { Sunrise, Sun, Sunset, Moon, Star } from 'lucide-react';

const PrayerTimes = () => {
  const prayers = [
    { name: 'Fajr', time: '5:30 AM', iqamah: '5:45 AM', icon: Star, gradient: 'from-indigo-500 to-purple-600' },
    { name: 'Dhuhr', time: '1:15 PM', iqamah: '1:30 PM', icon: Sun, gradient: 'from-yellow-400 to-orange-500' },
    { name: 'Asr', time: '4:45 PM', iqamah: '5:00 PM', icon: Sunrise, gradient: 'from-orange-400 to-red-500' },
    { name: 'Maghrib', time: '7:30 PM', iqamah: '7:35 PM', icon: Sunset, gradient: 'from-red-400 to-pink-500' },
    { name: 'Isha', time: '9:00 PM', iqamah: '9:15 PM', icon: Moon, gradient: 'from-blue-500 to-indigo-600' },
  ];

  return (
    <section id="prayer-times" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
            Prayer Times
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Daily prayer times at Masjid Bilal. Join us for congregational prayers.
          </p>
          <div className="mt-4 inline-block bg-emerald-100 text-emerald-800 px-6 py-2 rounded-full text-sm font-medium">
            Updated for Local Time
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {prayers.map((prayer) => {
            const Icon = prayer.icon;
            return (
              <div
                key={prayer.name}
                className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-105 transition-all duration-300 border border-gray-100"
              >
                <div className={`bg-gradient-to-br ${prayer.gradient} p-6 text-white`}>
                  <Icon className="w-12 h-12 mx-auto mb-3 opacity-90" />
                  <h3 className="text-2xl font-bold text-center">{prayer.name}</h3>
                </div>
                <div className="p-6 text-center">
                  <div className="mb-4">
                    <p className="text-sm text-gray-500 mb-1">Adhan</p>
                    <p className="text-2xl font-bold text-gray-800">{prayer.time}</p>
                  </div>
                  <div className="border-t border-gray-200 pt-4">
                    <p className="text-sm text-gray-500 mb-1">Iqamah</p>
                    <p className="text-xl font-semibold text-emerald-600">{prayer.iqamah}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center bg-white rounded-xl p-6 shadow-lg border border-emerald-100">
          <p className="text-gray-700">
            <span className="font-semibold text-emerald-700">Note:</span> Prayer times may vary slightly.
            Please arrive a few minutes early. Jummah prayer is at 1:30 PM every Friday.
          </p>
        </div>
      </div>
    </section>
  );
};

export default PrayerTimes;
