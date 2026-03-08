import { Heart, Users, BookOpen, Handshake } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Faith & Devotion',
      description: 'Strengthening our connection with Allah through prayer, remembrance, and righteous deeds.',
    },
    {
      icon: Users,
      title: 'Community Unity',
      description: 'Building strong bonds of brotherhood and sisterhood among all members of our community.',
    },
    {
      icon: BookOpen,
      title: 'Islamic Education',
      description: 'Providing authentic Islamic knowledge for all ages through various educational programs.',
    },
    {
      icon: Handshake,
      title: 'Service & Outreach',
      description: 'Serving our local community and spreading the beautiful message of Islam.',
    },
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
            About Masjid Bilal
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Learn about our history, mission, and the values that guide our community
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <div>
              <h3 className="text-3xl font-bold text-emerald-800 mb-4">Our Story</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Founded in 1995, Masjid Bilal has been a cornerstone of Islamic faith and community
                service for nearly three decades. What began as a small gathering of families has
                grown into a vibrant community center serving hundreds of Muslims in our area.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Named after Bilal ibn Rabah (may Allah be pleased with him), the first muezzin of
                Islam, our masjid embodies his spirit of dedication, perseverance, and beautiful
                call to prayer that continues to inspire us daily.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Today, Masjid Bilal serves as a place of worship, learning, and community gathering,
                welcoming Muslims and non-Muslims alike to experience the peace and brotherhood that
                Islam promotes.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-3xl font-bold text-emerald-800 mb-4">Our Mission</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                To provide a welcoming space for worship, education, and community building that
                nurtures faith, promotes Islamic values, and serves the needs of our diverse Muslim
                community.
              </p>
              <div className="bg-emerald-50 border-l-4 border-emerald-600 p-4 rounded">
                <p className="text-emerald-800 italic">
                  "The believers, in their love, mercy, and kindness to one another are like a body:
                  if any part of it is ill, the whole body shares its sleeplessness and fever."
                  <span className="block text-sm mt-2 not-italic">- Prophet Muhammad (peace be upon him)</span>
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 rounded-2xl p-8 shadow-lg text-white">
              <h3 className="text-3xl font-bold mb-4">Our Vision</h3>
              <p className="leading-relaxed">
                To be a beacon of Islamic guidance, compassion, and excellence, fostering a
                generation of knowledgeable, practicing Muslims who positively contribute to
                society while maintaining their Islamic identity and values.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-emerald-900 mb-8 text-center">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-emerald-100 text-center"
                >
                  <div className="bg-emerald-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-800 mb-3">{value.title}</h4>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-emerald-100">
          <h3 className="text-3xl font-bold text-emerald-900 mb-6 text-center">Leadership</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                IM
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Imam Mohammed Ali</h4>
              <p className="text-emerald-600 font-semibold mb-2">Resident Imam</p>
              <p className="text-gray-600 text-sm">
                Leading our community with wisdom and compassion for over 10 years
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                AH
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Ahmed Hassan</h4>
              <p className="text-emerald-600 font-semibold mb-2">Board President</p>
              <p className="text-gray-600 text-sm">
                Dedicated to serving our community and managing masjid operations
              </p>
            </div>

            <div className="text-center">
              <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-4xl font-bold">
                FA
              </div>
              <h4 className="text-xl font-bold text-gray-800 mb-2">Fatima Ahmad</h4>
              <p className="text-emerald-600 font-semibold mb-2">Education Director</p>
              <p className="text-gray-600 text-sm">
                Overseeing our educational programs and youth development
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
