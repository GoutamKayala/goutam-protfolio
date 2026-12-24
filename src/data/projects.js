/**
 * Centralized project catalog for Kayala Goutam's portfolio.
 * Add, edit, or remove projects directly in this file.
 * Keep every link, feature, and technology strictly factual and verified.
 *
 * @type {import('../../shared/types.ts').ProjectItem[]}
 */
export const PROJECTS = [
  {
    id: 'proj-parksmart',
    title: 'ParkSmart – Real-Time Smart Parking Management System',
    shortTitle: 'ParkSmart',
    subtitle: 'Real-Time Smart Parking & Reservation Platform',
    description:
      'Developed a full-stack smart parking management platform that enables real-time parking slot tracking, digital reservations, and automated parking management. Implemented QR-based digital tickets, downloadable PDF receipts, vehicle management, and an admin dashboard with occupancy analytics and revenue tracking.',
    longDescription:
      'ParkSmart streamlines parking operations by combining real-time slot synchronization via Socket.io with digital reservations, vehicle management, QR-based digital tickets, downloadable PDF receipts, automated reservation expiration, and an authenticated admin dashboard for occupancy analytics and revenue tracking.',
    problemStatement:
      'Traditional parking workflows rely on manual slot checks and paper slips, leading to congestion, booking conflicts, and limited visibility into live occupancy.',
    objectives: [
      'Provide real-time visibility into parking slot availability across users and administrators.',
      'Automate reservation lifecycles including expiration and digital ticket generation.',
      'Centralize vehicle records, occupancy analytics, and revenue tracking inside one dashboard.',
    ],
    category: 'Full Stack',
    categoryLabel: 'Full-Stack MERN Development',
    techStack: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Socket.io', 'JWT'],
    imageUrl: '',
    previewType: 'parksmart',
    liveUrl: '',
    githubUrl: 'https://github.com/GoutamKayala/ParkSmart',
    availabilityNote: '',
    featured: true,
    year: '2026',
    role: 'Full-Stack MERN Developer',
    highlights: [
      'Real-time parking availability.',
      'Digital parking reservations.',
      'QR-based tickets and PDF downloads.',
      'Vehicle and booking management.',
      'Admin dashboard and analytics.',
      'Automated reservation expiration.',
      'Real-time synchronization using Socket.io.',
    ],
  },
  {
    id: 'proj-civicconnect',
    title: 'CivicConnect – Android Application',
    shortTitle: 'CivicConnect',
    subtitle: 'Digital Platform for Civic Engagement & Community Interactions',
    description:
      'CivicConnect is an Android application designed to provide a digital platform for civic engagement and community-oriented interactions.',
    longDescription:
      'CivicConnect is structured as a mobile-first Android application created to give community members an accessible digital space for civic engagement and community-oriented interactions on mobile devices.',
    problemStatement:
      'Community members often lack a dedicated, straightforward mobile platform focused on civic engagement and local community interactions.',
    objectives: [
      'Offer an accessible Android mobile experience for civic engagement.',
      'Support organized, community-oriented interactions through a dedicated mobile interface.',
    ],
    category: 'Android Applications',
    categoryLabel: 'Android Application / Mobile Development',
    techStack: ['Android'],
    imageUrl: '',
    previewType: 'civicconnect',
    liveUrl: '',
    githubUrl: '',
    availabilityNote: 'No public live demo link available.',
    featured: true,
    year: '2026',
    role: 'Android Developer',
    highlights: [
      'Dedicated Android mobile application experience.',
      'Digital platform centered on civic engagement.',
      'Built to support community-oriented interactions.',
    ],
  },
  {
    id: 'proj-buildconnect',
    title: 'BuildConnect – Client & Worker Management Platform',
    shortTitle: 'BuildConnect',
    subtitle: 'Centralized Web Platform for Client & Worker Coordination',
    description:
      'BuildConnect is a web-based platform designed to streamline client and worker management through a centralized digital environment. It aims to simplify coordination, organize construction-related interactions, and provide an accessible platform for connecting clients and workers.',
    longDescription:
      'BuildConnect brings clients and workers into one centralized web environment to simplify day-to-day coordination, keep construction-related interactions organized, and offer an accessible platform for connecting both sides.',
    problemStatement:
      'Coordinating clients and workers across construction-related interactions can become fragmented when handled through disconnected channels.',
    objectives: [
      'Centralize client and worker management inside a single web platform.',
      'Simplify coordination and keep construction-related interactions organized.',
      'Provide an accessible environment for connecting clients and workers.',
    ],
    category: 'Full Stack',
    categoryLabel: 'Full-Stack Web Development',
    techStack: [],
    imageUrl: '',
    previewType: 'buildconnect',
    liveUrl: 'https://buildconnect-app-fy9q.onrender.com',
    githubUrl: '',
    availabilityNote: '',
    featured: true,
    year: '2026',
    role: 'Full-Stack Web Developer',
    highlights: [
      'Centralized digital environment for client and worker management.',
      'Designed to streamline ongoing coordination.',
      'Organizes construction-related interactions in one place.',
      'Accessible web platform connecting clients and workers.',
    ],
  },
];
