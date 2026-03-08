import { Megaphone, Calendar, Info, AlertCircle } from 'lucide-react';

const Announcements = () => {
  const announcements = [
    {
      id: 1,
      title: 'Ramadan Schedule 2024',
      date: 'March 10, 2024',
      description: 'Taraweeh prayers will begin on March 11th at 8:30 PM. Iftar will be provided daily. Please sign up to volunteer or donate for iftar.',
      type: 'important',
      icon: Calendar,
    },
    {
      id: 2,
      title: 'Weekend Islamic School Registration',
      date: 'March 5, 2024',
      description: 'Registration is now open for the Spring semester of our weekend Islamic school for children ages 5-15. Classes start March 20th.',
      type: 'info',
      icon: Info,
    },
    {
      id: 3,
      title: 'Community Cleanup Day',
      date: 'March 1, 2024',
      description: 'Join us for a community service day on March 15th at 9:00 AM. We will be cleaning the masjid and surrounding neighborhood.',
      type: 'event',
      icon: Megaphone,
    },
    {
      id: 4,
      title: 'Parking Lot Closure',
      date: 'February 28, 2024',
      description: 'The main parking lot will be closed for repairs on March 8th-9th. Please use the overflow parking area on those days.',
      type: 'alert',
      icon: AlertCircle,
    },
  ];

  const getTypeStyles = (type: string) => {
    switch (type) {
      case 'important':
        return 'border-emerald-500 bg-emerald-50';
      case 'alert':
        return 'border-amber-500 bg-amber-50';
      case 'event':
        return 'border-blue-500 bg-blue-50';
      default:
        return 'border-gray-300 bg-gray-50';
    }
  };

  const getIconColor = (type: string) => {
    switch (type) {
      case 'important':
        return 'text-emerald-600';
      case 'alert':
        return 'text-amber-600';
      case 'event':
        return 'text-blue-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <section id="announcements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
            Announcements
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest news and important information from Masjid Bilal
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {announcements.map((announcement) => {
            const Icon = announcement.icon;
            return (
              <div
                key={announcement.id}
                className={`border-l-4 ${getTypeStyles(announcement.type)} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`${getIconColor(announcement.type)} mt-1`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {announcement.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">{announcement.date}</p>
                    <p className="text-gray-700 leading-relaxed">
                      {announcement.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 inline-block">
            <p className="text-emerald-800">
              <Megaphone className="inline w-5 h-5 mr-2" />
              Have an announcement to share? Contact the masjid office or email us at{' '}
              <a href="mailto:info@masjidbilal.org" className="font-semibold hover:underline">
                info@masjidbilal.org
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Announcements;
