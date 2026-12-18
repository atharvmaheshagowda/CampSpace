const {
  User,
  Product,
  Event,
  EventRegistration,
  Resource,
  Booking,
  Club,
} = require('../models');

/**
 * Ensures demo credentials used on LoginPage ('student_demo@campus.edu' / 'organizer_demo@campus.edu')
 * and showcase records exist without overwriting or duplicating existing database records.
 */
const ensureDemoSeed = async () => {
  try {
    let organizer = await User.findOne({ email: 'organizer_demo@campus.edu' });
    if (!organizer) {
      organizer = await User.create({
        name: 'Atharv Mahesha Gowda',
        email: 'organizer_demo@campus.edu',
        password: 'password123',
        role: 'organizer',
      });
    }

    let student = await User.findOne({ email: 'student_demo@campus.edu' });
    if (!student) {
      student = await User.create({
        name: 'Bharath S Adiga',
        email: 'student_demo@campus.edu',
        password: 'password123',
        role: 'student',
      });
    }

    const [prodCount, eventCount, resCount, clubCount] = await Promise.all([
      Product.countDocuments(),
      Event.countDocuments(),
      Resource.countDocuments(),
      Club.countDocuments(),
    ]);

    if (prodCount === 0) {
      await Product.insertMany([
        {
          title: 'Campbell Biology 12th Edition',
          description:
            'Required textbook for BIO 101 and 102. Minimal pencil notes in first 2 chapters, otherwise pristine condition.',
          price: 65,
          category: 'Textbooks',
          condition: 'Like New',
          location: 'Science Library - 2nd Floor',
          images: ['https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=60'],
          seller: student._id,
          status: 'ACTIVE',
        },
        {
          title: 'Apple iPad Air (5th Gen, 64GB WiFi) + Apple Pencil',
          description:
            'Space Gray iPad Air with M1 chip. Comes with Apple Pencil 2nd generation, magnetic folio case, and original charger.',
          price: 420,
          category: 'Electronics',
          condition: 'Like New',
          location: 'Engineering Building B Lobby',
          images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=60'],
          seller: organizer._id,
          status: 'ACTIVE',
        },
        {
          title: 'Ergonomic Mesh Swivel Desk Chair',
          description:
            'Breathable high-back mesh chair with adjustable lumbar support and flip-up armrests. Great for dorm study setups.',
          price: 45,
          category: 'Furniture',
          condition: 'Good',
          location: 'North Residential Village',
          images: ['https://images.unsplash.com/photo-1580481077197-2856f685c4cf?w=800&auto=format&fit=crop&q=60'],
          seller: organizer._id,
          status: 'ACTIVE',
        },
        {
          title: 'TI-84 Plus CE Color Graphing Calculator',
          description:
            'Rose Gold graphing calculator approved for calculus and engineering exams. Rechargeable battery with cable included.',
          price: 75,
          category: 'Electronics',
          condition: 'Good',
          location: 'Campus Center Food Court',
          images: ['https://images.unsplash.com/photo-1594980596870-8aa52a78d8cd?w=800&auto=format&fit=crop&q=60'],
          seller: student._id,
          status: 'ACTIVE',
        },
        {
          title: 'Campus Oversized Champion Hoodie (Size L)',
          description: 'Heavyweight fleece pullover hoodie in navy blue. Clean, worn only a few times.',
          price: 30,
          category: 'Clothing',
          condition: 'Like New',
          location: 'South Campus Quad',
          images: ['https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=60'],
          seller: organizer._id,
          status: 'ACTIVE',
        },
        {
          title: 'Compact 3.2 Cu. Ft. Mini Fridge with Freezer',
          description: 'Quiet double-door dorm mini fridge, cleaned and defrosted, ready for pickup.',
          price: 90,
          category: 'Dorm & Housing',
          condition: 'Good',
          location: 'Oak Hall Dormitory',
          images: ['https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=60'],
          seller: student._id,
          status: 'ACTIVE',
        },
      ]);
    }

    if (eventCount === 0) {
      const now = Date.now();
      const day = 24 * 60 * 60 * 1000;
      const createdEvents = await Event.insertMany([
        {
          title: 'HackCampus 2026: 24-Hour AI & Robotics Hackathon',
          description:
            'Build impactful software and robotics prototypes with fellow engineers, mentored by industry practitioners and CSE faculty.',
          category: 'Tech & Hackathons',
          date: new Date(now + 5 * day),
          startTime: '09:00',
          endTime: '21:00',
          location: 'JIT Auditorium & Innovation Block',
          organizer: organizer._id,
          maximumParticipants: 250,
          currentParticipants: 1,
          status: 'ACTIVE',
        },
        {
          title: 'Full-Stack MERN & Cloud Deployment Workshop',
          description:
            'Hands-on technical seminar covering JWT security, MongoDB indexing, and scalable REST architecture.',
          category: 'Workshop & Seminar',
          date: new Date(now + 9 * day),
          startTime: '14:00',
          endTime: '17:00',
          location: 'CSE Seminar Hall 2',
          organizer: organizer._id,
          maximumParticipants: 120,
          currentParticipants: 0,
          status: 'ACTIVE',
        },
        {
          title: 'Sunset Acoustic Jam & Open Mic Night',
          description:
            'An evening of live student acoustic performances and community talent under the campus quad lanterns.',
          category: 'Arts & Performance',
          date: new Date(now + 2 * day),
          startTime: '17:30',
          endTime: '20:30',
          location: 'South Quad Open Amphitheater',
          organizer: organizer._id,
          maximumParticipants: 180,
          currentParticipants: 0,
          status: 'ACTIVE',
        },
      ]);

      await EventRegistration.create({
        event: createdEvents[0]._id,
        user: student._id,
        status: 'REGISTERED',
      });
    }

    if (resCount === 0) {
      const seededResources = await Resource.insertMany([
        {
          name: 'Main Auditorium',
          description: 'Equipped with dual laser projectors, surround sound, and stage lighting for conferences.',
          category: 'Room',
          location: 'Academic Block A, Ground Floor',
          capacity: 400,
          facilities: ['Dual Projectors', 'Surround Audio', 'Stage Lighting', 'AC'],
          status: 'Available',
          createdBy: organizer._id,
        },
        {
          name: 'Robotics & IoT Prototyping Lab',
          description: 'Equipped with 3D printers, oscilloscopes, soldering stations, and embedded kits.',
          category: 'Laboratory',
          location: 'Science & Tech Wing, Room 302',
          capacity: 35,
          facilities: ['3D Printers', 'Oscilloscopes', 'Soldering Stations', 'High-Speed WiFi'],
          status: 'Available',
          createdBy: organizer._id,
        },
        {
          name: 'Sony Cinema Line FX3 Camera Kit',
          description: 'Full-frame 4K camera kit with 24-70mm GM lens, wireless mic, and carbon tripod.',
          category: 'Equipment',
          location: 'Media Desk, Ground Floor',
          capacity: 1,
          facilities: ['24-70mm Lens', 'Wireless Mic', 'Carbon Tripod'],
          status: 'Available',
          createdBy: organizer._id,
        },
        {
          name: 'Indoor Badminton & Squash Court',
          description: 'Wooden sprung indoor court available for student recreation and tournaments.',
          category: 'Sports',
          location: 'Student Athletic Center',
          capacity: 20,
          facilities: ['Wooden Flooring', 'Locker Rooms', 'Scoreboard'],
          status: 'Available',
          createdBy: organizer._id,
        },
      ]);

      if ((await Booking.countDocuments()) === 0) {
        await Booking.create({
          resource: seededResources[0]._id,
          user: student._id,
          date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          startTime: '14:00',
          endTime: '16:00',
          purpose: 'Department Project Rehearsal & Slide Check',
          status: 'Pending',
        });
      }
    }

    if (clubCount === 0) {
      await Club.insertMany([
        {
          name: 'JIT Open Source & Developer Guild',
          description: 'Building open-source web, AI, and systems software while mentoring peers on Git and MERN.',
          category: 'Technology',
          coordinator: organizer._id,
          members: [organizer._id, student._id],
          createdBy: organizer._id,
        },
        {
          name: 'Campus Shutterbugs Photography Club',
          description: 'Student photography collective covering hackathons, fests, and portrait workshops.',
          category: 'Arts',
          coordinator: organizer._id,
          members: [organizer._id],
          createdBy: organizer._id,
        },
        {
          name: 'Model United Nations & Debate Society',
          description: 'Public speaking, policy debate, and inter-collegiate parliamentary simulations.',
          category: 'Social',
          coordinator: organizer._id,
          members: [organizer._id, student._id],
          createdBy: organizer._id,
        },
      ]);
    }

    console.log('[AutoSeed] Demo credentials & showcase data verified (student_demo@campus.edu / organizer_demo@campus.edu).');
  } catch (err) {
    console.warn('[AutoSeed] Skipped or partial seed notice:', err.message);
  }
};

module.exports = ensureDemoSeed;
