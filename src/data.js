// Roadmap data — derived from the 18-phase MERN → System Design plan.
// Each phase belongs to a "track" (a theme), and is made of groups of checkable items.

export const TRACKS = [
  { id: 'foundations', name: 'Foundations', color: '#5B9DFF' },
  { id: 'performance', name: 'Performance & Delivery', color: '#A78BFA' },
  { id: 'distributed', name: 'Distributed Systems', color: '#FB7185' },
  { id: 'platform', name: 'Platform & Operations', color: '#E8B339' },
  { id: 'practice', name: 'Patterns & Practice', color: '#38C6D9' },
]

export const PHASES = [
  {
    id: 1,
    track: 'foundations',
    title: 'Networking Fundamentals',
    duration: '2–3 weeks',
    blurb: 'How a request actually travels before you design anything that depends on it.',
    groups: [
      { name: 'HTTP / HTTPS', items: ['Request / response cycle', 'Headers', 'Cookies', 'Sessions', 'JWT', 'Keep-Alive', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'] },
      { name: 'DNS', items: ['Domain → IP resolution flow'] },
      { name: 'TCP/IP', items: ['TCP handshake', 'UDP', 'Packets', 'Latency', 'MTU', 'Retransmission'] },
      { name: 'TLS / SSL', items: ['HTTPS = HTTP + TLS'] },
      { name: 'WebSocket (go deeper)', items: ['Handshake', 'Ping / Pong', 'Connection lifecycle', 'Scaling WebSockets'] },
    ],
  },
  {
    id: 2,
    track: 'foundations',
    title: 'Database Fundamentals',
    duration: '2–3 weeks',
    blurb: 'Most system design problems are secretly database problems.',
    groups: [
      { name: 'SQL — Indexes', items: ['B-Tree', 'Clustered index', 'Covering index'] },
      { name: 'SQL — Transactions (ACID)', items: ['Atomicity', 'Consistency', 'Isolation', 'Durability'] },
      { name: 'SQL — Isolation levels', items: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'] },
      { name: 'SQL — Locks', items: ['Row lock', 'Table lock', 'Deadlock'] },
      { name: 'NoSQL — MongoDB internals', items: ['Replica set', 'Primary / secondary', 'Election', 'Sharding', 'Write concern', 'Read preference'] },
    ],
  },
  {
    id: 3,
    track: 'foundations',
    title: 'Linux Fundamentals',
    duration: '1 week',
    blurb: 'Every backend system eventually runs on a Linux box you have to read.',
    groups: [
      { name: 'Process', items: ['ps', 'top', 'htop'] },
      { name: 'Memory', items: ['free -h'] },
      { name: 'Networking', items: ['netstat', 'ss', 'lsof'] },
      { name: 'Logs', items: ['tail -f'] },
      { name: 'Cron jobs', items: ['crontab'] },
    ],
  },
  {
    id: 4,
    track: 'performance',
    title: 'Caching',
    duration: '2 weeks',
    blurb: 'One of the highest-leverage topics in the whole roadmap.',
    groups: [
      { name: 'Redis — data structures', items: ['String', 'Hash', 'Set', 'Sorted Set', 'List'] },
      { name: 'Caching patterns', items: ['Cache-aside', 'Write-through', 'Write-behind', 'Read-through'] },
      { name: 'Eviction', items: ['LRU', 'LFU'] },
      { name: 'Redis extras', items: ['Pub/Sub', 'Streams', 'Distributed locks (SETNX)'] },
    ],
  },
  {
    id: 5,
    track: 'performance',
    title: 'API Design',
    duration: '1 week',
    blurb: 'Pick the right protocol for the right boundary.',
    groups: [
      { name: 'Protocols', items: ['REST — public APIs', 'GraphQL — flexible queries', 'gRPC — service-to-service'] },
    ],
  },
  {
    id: 6,
    track: 'performance',
    title: 'Scalability Basics',
    duration: '2 weeks',
    blurb: 'This is where real system design begins.',
    groups: [
      { name: 'Scaling models', items: ['Vertical scaling', 'Horizontal scaling'] },
      { name: 'CAP theorem (learn deeply)', items: ['Consistency', 'Availability', 'Partition tolerance'] },
    ],
  },
  {
    id: 7,
    track: 'performance',
    title: 'Load Balancing',
    duration: '1 week',
    blurb: 'Spreading load without losing track of where requests went.',
    groups: [
      { name: 'Why a load balancer', items: ['Distributing traffic across servers'] },
      { name: 'Algorithms', items: ['Round robin', 'Least connection', 'Weighted'] },
      { name: 'Technologies', items: ['Nginx', 'HAProxy'] },
    ],
  },
  {
    id: 8,
    track: 'performance',
    title: 'Reverse Proxy',
    duration: '1 week',
    blurb: 'Learn Nginx deeply — it sits in front of almost everything.',
    groups: [
      { name: 'Nginx topics', items: ['SSL termination', 'Rate limiting', 'Caching', 'Compression'] },
    ],
  },
  {
    id: 9,
    track: 'distributed',
    title: 'Message Queues',
    duration: '3 weeks',
    blurb: 'Extremely important — decoupling producers from consumers.',
    groups: [
      { name: 'Core concepts', items: ['Producer', 'Consumer', 'Broker', 'Topic', 'Partition', 'Offset'] },
      { name: 'RabbitMQ', items: ['Learn first'] },
      { name: 'Kafka (deeply)', items: ['Partitioning', 'Replication', 'ISR', 'Consumer group', 'Rebalancing', 'Ordering', 'Exactly-once'] },
    ],
  },
  {
    id: 10,
    track: 'distributed',
    title: 'Distributed Systems',
    duration: '4 weeks',
    blurb: 'Most interview questions trace back to this phase.',
    groups: [
      { name: 'Core mechanics', items: ['Replication', 'Sharding', 'Consistent hashing (mandatory)', 'Quorum', 'Leader election'] },
      { name: 'Consensus (basics)', items: ['Raft', 'Paxos'] },
    ],
  },
  {
    id: 11,
    track: 'distributed',
    title: 'Microservices',
    duration: '2 weeks',
    blurb: 'Knowing when *not* to split a monolith is part of the skill.',
    groups: [
      { name: 'Monolith vs. microservices', items: ['Trade-offs'] },
      { name: 'Problems to solve', items: ['Service discovery', 'Distributed transactions', 'Inter-service communication'] },
    ],
  },
  {
    id: 12,
    track: 'platform',
    title: 'Containerization',
    duration: '2 weeks',
    blurb: 'Docker, properly — not just `docker run`.',
    groups: [
      { name: 'Docker', items: ['Images', 'Containers', 'Volumes', 'Networks', 'Multi-stage builds', 'Docker Compose'] },
    ],
  },
  {
    id: 13,
    track: 'platform',
    title: 'Kubernetes',
    duration: '4 weeks',
    blurb: 'Must-learn for running containers at scale.',
    groups: [
      { name: 'Core objects', items: ['Pod', 'Deployment', 'Service', 'Ingress', 'ConfigMap', 'Secret'] },
      { name: 'Operations', items: ['HPA (autoscaling)', 'Rolling updates', 'Service discovery'] },
    ],
  },
  {
    id: 14,
    track: 'platform',
    title: 'Observability',
    duration: '2 weeks',
    blurb: 'Skipped by most candidates — a strong signal when you don\u2019t skip it.',
    groups: [
      { name: 'Logging', items: ['Elasticsearch', 'Logstash', 'Kibana'] },
      { name: 'Metrics & dashboards', items: ['Prometheus', 'Grafana'] },
      { name: 'Tracing', items: ['Jaeger', 'OpenTelemetry'] },
    ],
  },
  {
    id: 15,
    track: 'platform',
    title: 'Security',
    duration: '2 weeks',
    blurb: 'Auth, attacks, and the gateway that sits between them and you.',
    groups: [
      { name: 'Auth & identity', items: ['OAuth 2.0', 'OIDC', 'SAML'] },
      { name: 'Common attacks', items: ['CSRF', 'XSS', 'SQL injection'] },
      { name: 'Gateways', items: ['Rate limiting', 'API gateway (Kong / Nginx)'] },
    ],
  },
  {
    id: 16,
    track: 'platform',
    title: 'Cloud Fundamentals (AWS)',
    duration: '3 weeks',
    blurb: 'Pick one cloud and go deep — AWS recommended.',
    groups: [
      { name: 'Compute', items: ['EC2', 'ECS', 'EKS', 'Lambda'] },
      { name: 'Storage & data', items: ['S3', 'RDS', 'DynamoDB'] },
      { name: 'Messaging & delivery', items: ['SQS', 'SNS', 'CloudFront', 'Route 53'] },
    ],
  },
  {
    id: 17,
    track: 'practice',
    title: 'System Design Patterns',
    duration: '3 weeks',
    blurb: 'The reusable vocabulary that shows up in almost every design.',
    groups: [
      { name: 'Delivery & data flow', items: ['CDN', 'Caching', 'Queueing', 'Pub/Sub', 'Event-driven architecture'] },
      { name: 'Data & consistency patterns', items: ['CQRS', 'Event sourcing', 'Saga pattern'] },
      { name: 'Resilience patterns', items: ['Circuit breaker', 'Bulkhead', 'Retry', 'Idempotency'] },
    ],
  },
  {
    id: 18,
    track: 'practice',
    title: 'Design Popular Systems',
    duration: '8–10 weeks',
    blurb: 'Where everything above gets tested against a real prompt.',
    groups: [
      { name: 'Easy', items: ['URL shortener', 'Pastebin', 'Rate limiter', 'Notification system', 'Parking lot'] },
      { name: 'Medium', items: ['Chat application', 'Google Docs', 'YouTube', 'Dropbox', 'Email system'] },
      { name: 'Hard', items: ['WhatsApp', 'Uber', 'Netflix', 'Instagram', 'Twitter / X', 'Google Maps', 'Payment gateway'] },
    ],
  },
  {
    id: 19,
    track: 'practice',
    title: 'Technology Stack Checklist',
    duration: 'ongoing',
    blurb: 'The hands-on tools that back up every phase above.',
    groups: [
      { name: 'Must learn', items: ['Redis', 'PostgreSQL', 'Docker', 'Kafka', 'Nginx', 'Kubernetes', 'AWS', 'Prometheus', 'Grafana'] },
      { name: 'Good to learn', items: ['RabbitMQ', 'Elasticsearch', 'gRPC', 'OpenTelemetry', 'Terraform'] },
      { name: 'Advanced', items: ['Cassandra', 'DynamoDB', 'Apache Spark', 'Flink'] },
    ],
  },
]

export const RESOURCES = {
  books: [
    'Designing Data-Intensive Applications — the most important book on this list',
    'System Design Interview — An Insider\u2019s Guide',
  ],
  channels: ['Gaurav Sen (YouTube)', 'ByteByteGo'],
  monthPlan: [
    { month: 1, focus: 'Networking + Database Internals + Linux' },
    { month: 2, focus: 'Redis + API Design + Scalability + Nginx' },
    { month: 3, focus: 'Kafka + Distributed Systems' },
    { month: 4, focus: 'Docker + Kubernetes' },
    { month: 5, focus: 'AWS + Observability + Security' },
    { month: 6, focus: '20+ system design case studies + mock interviews' },
  ],
}
