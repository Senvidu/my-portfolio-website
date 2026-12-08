import rustApiImg from '../assets/rust-contacts.svg'
import hopeBridgeImg from '../assets/HopeBridge.JPG'
import ticketingImg from '../assets/ticketing-system.png'

export const projects = [
  {
    id: 'rust-contacts-api',
    title: 'Rust Contact Management API',
    date: '2026',
    description:
      'Built a REST API with Rust, Axum and PostgreSQL. It separates request handling, business logic and data access, with SeaORM migrations and liveness and readiness endpoints.',
    tech: ['Rust', 'Axum', 'PostgreSQL', 'SeaORM'],
    image: rustApiImg,
    github: 'https://github.com/Senvidu/rcontact_v2',
    featured: true,
  },
  {
    id: 'hope-bridge',
    title: 'Hope Bridge',
    date: 'November 2024 — March 2025',
    description:
      'Developed a donation platform using Flutter and Spring Boot to connect donors, underprivileged individuals, and businesses for secure and transparent contributions.',
    tech: ['Flutter', 'Spring Boot', 'React'],
    image: hopeBridgeImg,
    github: 'https://github.com/Senvidu/CS-157_Repo',
    featured: false,
  },
  {
    id: 'ticketing-system',
    title: 'Real-time Ticketing System',
    date: 'November 2024 — December 2024',
    description:
      'Implemented a real-time ticketing system to manage and track ticket sales efficiently.',
    tech: ['Spring Boot', 'React'],
    image: ticketingImg,
    featured: false,
  },
]
