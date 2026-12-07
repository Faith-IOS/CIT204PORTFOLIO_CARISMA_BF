/**
 * Clean, curated portfolio project catalog.
 * Each project displays its preview image, title, concise description,
 * and actions to preview inline or open the full app.
 */

export const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'housing', label: 'Housing & Booking' },
  { id: 'events', label: 'Events & Hospitality' },
  { id: 'community', label: 'Community & Pets' },
  { id: 'academic', label: 'Academic & Campus' },
  { id: 'creative', label: 'Games & Web Design' },
];

export const PROJECTS = [
  {
    id: 'bbs',
    title: 'Boarding House Booking System',
    category: 'housing',
    categoryLabel: 'Housing & Booking',
    accent: 'lavender',
    image: './assets/previews/preview_bbs_1796657207110.jpg',
    imageAlt: 'Preview of the Boarding House Booking System interface',
    liveUrl: './apps/bbs.html',
    embedUrl: './apps/bbs.html',
    description:
      'A student dormitory booking platform for browsing approved boarding houses, checking bed availability, submitting room requests, and managing landlord approvals.',
  },
  {
    id: 'boardinghouse',
    title: 'Boarding House Management System',
    category: 'housing',
    categoryLabel: 'Housing & Booking',
    accent: 'blush',
    image: './assets/previews/preview_boardinghouse_1796657208035.jpg',
    imageAlt: 'Preview of the Boarding House Management System dashboard',
    liveUrl: './apps/boardinghouse.html',
    embedUrl: './apps/boardinghouse.html',
    description:
      'A landlord dashboard for organizing rooms, registering tenants, tracking monthly rent payments, and resolving maintenance requests.',
  },
  {
    id: 'event_management',
    title: 'Event & Catering Management System',
    category: 'events',
    categoryLabel: 'Events & Hospitality',
    accent: 'peach',
    image: './assets/previews/preview_events_1796657208411.jpg',
    imageAlt: 'Preview of the Event and Catering Management System interface',
    liveUrl: './apps/event_management.html',
    embedUrl: './apps/event_management.html',
    description:
      'An all-in-one event planner for pairing venues, themes, and services with catering menus and live food order tracking.',
  },
  {
    id: 'furever_pawmily',
    title: 'FurEver Pawmily Pet Adoption',
    category: 'community',
    categoryLabel: 'Community & Pets',
    accent: 'sage',
    image: './assets/previews/preview_pawmily_1796657208100.jpg',
    imageAlt: 'Preview of the FurEver Pawmily pet adoption portal',
    liveUrl: './apps/furever_pawmily.html',
    embedUrl: './apps/furever_pawmily.html',
    description:
      'A warm pet adoption and rehoming space with pet health profiles, adoption requests, digital agreements, and owner-adopter messaging.',
  },
  {
    id: 'online_enrollment',
    title: 'Online Student Enrollment System',
    category: 'academic',
    categoryLabel: 'Academic & Campus',
    accent: 'sky',
    image: './assets/previews/preview_enrollment_1796657209033.jpg',
    imageAlt: 'Preview of the Online Student Enrollment System portal',
    liveUrl: './apps/online_enrollment.html',
    embedUrl: './apps/online_enrollment.html',
    description:
      'A campus enrollment portal for managing student profiles, subject registrations, payment confirmations, and enrollment records.',
  },
  {
    id: 'vehicle_db',
    title: 'Vehicle Registration & Parking Slot System',
    category: 'academic',
    categoryLabel: 'Academic & Campus',
    accent: 'butter',
    image: './assets/previews/preview_vehicle_1796657209734.jpg',
    imageAlt: 'Preview of the Vehicle Registration and Parking Slot System',
    liveUrl: './apps/vehicle_db.html',
    embedUrl: './apps/vehicle_db.html',
    description:
      'A campus vehicle portal featuring live parking slot reservations, vehicle pass registration, and sticker renewal tracking.',
  },
  {
    id: 'flappybird',
    title: 'Pixel Flapper Arcade Game',
    category: 'creative',
    categoryLabel: 'Games & Web Design',
    accent: 'sage',
    image: './assets/previews/preview_flappybird.svg',
    imageAlt: 'Pixel art preview of Pixel Flapper arcade game',
    liveUrl: './apps/flappybird.html',
    embedUrl: './apps/flappybird.html',
    description:
      'A retro 2D pixel-art arcade game built on HTML5 Canvas with gravity physics, timed pipe obstacles, and live score tracking.',
  },
  {
    id: 'portfolio',
    title: 'Creative Developer Portfolio (v1)',
    category: 'creative',
    categoryLabel: 'Games & Web Design',
    accent: 'lavender',
    image: '/projects/portfolio/assets/images/project_canvas.png',
    imageAlt: 'Preview of the Creative Developer Portfolio v1 website',
    liveUrl: './apps/portfolio.html',
    embedUrl: '/projects/portfolio/',
    description:
      'A multi-theme developer portfolio showcasing smooth canvas particle motion, switchable color palettes, and responsive project cards.',
  },
];
