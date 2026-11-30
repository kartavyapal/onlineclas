import { CourseLesson } from '../types/course';

export const DEFAULT_ANIMATED_VIDEO_URL =
  '/videos/gyana-pulse-animated-lecture.mp4';

export const INITIAL_LESSONS: CourseLesson[] = [
  {
    id: 'lesson-2-distributed-systems',
    order: 1,
    title: 'Distributed Web Systems Architecture',
    subtitle:
      'Load balancing, API gateways, Redis caching, and replicated database clusters',
    durationLabel: '32:00 Fun Animated + Voice',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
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
    durationLabel: '32:00 Fun Animated + Voice',
    videoUrl: DEFAULT_ANIMATED_VIDEO_URL,
    posterUrl: '',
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
