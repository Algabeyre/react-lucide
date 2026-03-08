import { Calendar, Clock, BookOpen, Users } from 'lucide-react';

const Jummah = () => {
  return (
    <section id="jummah" className="py-20 bg-gradient-to-br from-emerald-600 to-emerald-800 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Jummah Prayer</h2>
          <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
            Join us for the blessed Friday congregational prayer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <Calendar className="w-12 h-12 mb-4 text-emerald-200" />
            <h3 className="text-2xl font-bold mb-3">Every Friday</h3>
            <p className="text-emerald-100 leading-relaxed">
              Join your brothers and sisters in faith every Friday for Jummah prayer.
              All are welcome to attend.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <Clock className="w-12 h-12 mb-4 text-emerald-200" />
            <h3 className="text-2xl font-bold mb-3">Prayer Schedule</h3>
            <div className="space-y-2 text-emerald-100">
              <p><span className="font-semibold">First Khutbah:</span> 1:00 PM</p>
              <p><span className="font-semibold">Second Khutbah:</span> 1:30 PM</p>
              <p><span className="font-semibold">Salah:</span> Immediately after</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <BookOpen className="w-12 h-12 mb-4 text-emerald-200" />
            <h3 className="text-2xl font-bold mb-3">Weekly Khutbah Topics</h3>
            <p className="text-emerald-100 leading-relaxed">
              Our Imam delivers inspiring sermons covering various aspects of Islamic teachings,
              contemporary issues, and practical guidance for daily life.
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20">
            <Users className="w-12 h-12 mb-4 text-emerald-200" />
            <h3 className="text-2xl font-bold mb-3">Community Gathering</h3>
            <p className="text-emerald-100 leading-relaxed">
              Stay after prayer for community announcements and to connect with fellow members.
              Light refreshments are often provided.
            </p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-emerald-900/50 backdrop-blur-lg rounded-xl p-6 border border-emerald-500/30 inline-block">
            <p className="text-lg">
              <span className="font-semibold">Important:</span> Please arrive at least 15 minutes early
              to ensure you don't miss the khutbah. Latecomers should enter quietly.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Jummah;
