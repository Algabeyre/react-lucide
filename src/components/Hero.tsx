import { Clock, MapPin, Users } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-emerald-50">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30 30 0zm0 10L10 30l20 20 20-20L30 10z' fill='%23059669' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold text-emerald-900 mb-6">
            Masjid Bilal
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-2xl mx-auto leading-relaxed">
            A Community United in Faith, Prayer, and Service
          </p>
          <p className="text-lg text-emerald-700 mb-12 font-medium">
            "Indeed, the mosques are for Allah, so do not invoke anyone along with Allah"
            <span className="block text-sm text-gray-500 mt-2">Surah Al-Jinn, 72:18</span>
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-16">
            <a
              href="#prayer-times"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#prayer-times')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View Prayer Times
            </a>
            <a
              href="#donate"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#donate')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-8 py-4 bg-white text-emerald-600 rounded-lg font-semibold border-2 border-emerald-600 hover:bg-emerald-50 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Support Our Masjid
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-emerald-100">
              <Clock className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">5 Daily Prayers</h3>
              <p className="text-gray-600">Join us for congregational prayers throughout the day</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-emerald-100">
              <Users className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Community Programs</h3>
              <p className="text-gray-600">Educational classes, youth programs, and social events</p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border border-emerald-100">
              <MapPin className="w-12 h-12 text-emerald-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Open to All</h3>
              <p className="text-gray-600">Everyone is welcome to visit and pray with us</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
