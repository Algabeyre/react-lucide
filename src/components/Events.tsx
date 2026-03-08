import { Calendar, Clock, MapPin, Users } from 'lucide-react';

const Events = () => {
  const events = [
    {
      id: 1,
      title: 'Quran Study Circle',
      date: 'Every Saturday',
      time: '10:00 AM - 12:00 PM',
      location: 'Main Prayer Hall',
      description: 'Join us for weekly Quran study and tafsir sessions. All levels welcome.',
      attendees: '15-25',
      color: 'emerald',
    },
    {
      id: 2,
      title: 'Youth Basketball Night',
      date: 'Every Friday',
      time: '7:00 PM - 9:00 PM',
      location: 'Community Gym',
      description: 'Sports and recreation for youth ages 12-18. Building character through teamwork.',
      attendees: '20-30',
      color: 'blue',
    },
    {
      id: 3,
      title: 'Sisters Halaqa',
      date: 'Every Wednesday',
      time: '7:00 PM - 8:30 PM',
      location: 'Sisters Prayer Area',
      description: 'Weekly Islamic knowledge sessions exclusively for sisters in our community.',
      attendees: '10-20',
      color: 'purple',
    },
    {
      id: 4,
      title: 'Family Potluck Dinner',
      date: 'Last Sunday of Month',
      time: '6:00 PM - 8:00 PM',
      location: 'Community Hall',
      description: 'Bring your favorite dish and join us for a community dinner and fellowship.',
      attendees: '50-80',
      color: 'amber',
    },
    {
      id: 5,
      title: 'Arabic Language Classes',
      date: 'Every Tuesday & Thursday',
      time: '6:00 PM - 7:30 PM',
      location: 'Education Room',
      description: 'Learn to read, write, and speak Arabic. Beginner and intermediate levels.',
      attendees: '12-18',
      color: 'rose',
    },
    {
      id: 6,
      title: 'Community Food Drive',
      date: 'March 22, 2024',
      time: '9:00 AM - 2:00 PM',
      location: 'Parking Lot',
      description: 'Help us collect food donations for local families in need. Volunteers welcome.',
      attendees: 'Open to all',
      color: 'green',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, string> = {
      emerald: 'bg-emerald-500',
      blue: 'bg-blue-500',
      purple: 'bg-purple-500',
      amber: 'bg-amber-500',
      rose: 'bg-rose-500',
      green: 'bg-green-500',
    };
    return colors[color] || 'bg-gray-500';
  };

  return (
    <section id="events" className="py-20 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
            Upcoming Events
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join us for various programs and activities that strengthen our community and faith
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {events.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
            >
              <div className={`${getColorClasses(event.color)} h-2`} />
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{event.title}</h3>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="w-5 h-5 mr-3 text-emerald-600" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="w-5 h-5 mr-3 text-emerald-600" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-5 h-5 mr-3 text-emerald-600" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Users className="w-5 h-5 mr-3 text-emerald-600" />
                    <span>{event.attendees} participants</span>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed mb-4">{event.description}</p>

                <button className="w-full bg-emerald-600 text-white py-3 rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                  Register / Learn More
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-emerald-100 inline-block">
            <p className="text-gray-700">
              Want to organize an event or have a suggestion?{' '}
              <a href="#contact" className="text-emerald-600 font-semibold hover:underline">
                Contact us
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;
