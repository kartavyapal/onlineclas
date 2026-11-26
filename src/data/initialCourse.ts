import { CourseLesson } from '../types/course';

export const INITIAL_LESSONS: CourseLesson[] = [
  {
    id: 'lesson-2-distributed-systems',
    order: 1,
    title: 'Distributed Web Systems Architecture',
    subtitle:
      'Load balancing, API gateways, Redis caching, and replicated database clusters',
    durationLabel: '00:15 · Lecture Module',
    videoUrl: '/videos/lesson-2-distributed-systems.mp4',
    posterUrl: '/src/assets/images/lesson_distributed_systems_1795703753698.jpg',
    sourceType: 'builtin',
    topicContext:
      'End-to-end distributed web traffic flow through Load Balancer, API Gateway, application microservices, Redis caching, and primary/replica database nodes.',
    keyTopics: [
      'Client HTTPS requests and Load Balancer traffic distribution',
      'API Gateway authentication, rate limiting, and routing',
      'Replicated App Services and Redis TTL cache layer',
      'Primary write database, read replicas, and analytics warehouse',
    ],
    personalNotes: '',
    completed: false,
  },
  {
    id: 'lesson-3-battery-chemistry',
    order: 2,
    title: 'Lithium-Ion Battery Electrochemistry',
    subtitle:
      'Anode and cathode intercalation, separator ion transport, charge and discharge cycles',
    durationLabel: '00:15 · Lecture Module',
    videoUrl: '/videos/lesson-3-battery-chemistry.mp4',
    posterUrl: '/src/assets/images/lesson_battery_chemistry_1795703754213.jpg',
    sourceType: 'builtin',
    topicContext:
      'Lithium-Ion battery cell structure showing copper/aluminum current collectors, graphite anode, polymer separator with electrolyte, LiCoO2 cathode, and Li+ ion flow.',
    keyTopics: [
      'Graphite anode and LiCoO2 cathode intercalation mechanics',
      'Polymer separator with liquid electrolyte ion transport',
      'Discharge cycle powering an external 3.7V load',
      'Charge cycle driven by an external 4.2V power source',
    ],
    personalNotes: '',
    completed: false,
  },
];

export const ACADEMY_SEAL_PATH =
  '/src/assets/images/academy_seal_emblem_1795703753202.jpg';
