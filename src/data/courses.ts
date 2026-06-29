import { Course, Trainer, SuccessStory } from "../types";

export const COURSES: Course[] = [
  {
    id: "artificial-intelligence",
    title: "Artificial Intelligence",
    shortDescription: "Learn how intelligent machines think, make decisions, and work under complex real-world conditions.",
    description: "This comprehensive course is carefully divided into structured modules to take you from a basic understanding to building advanced autonomous intelligent systems.",
    image: "https://i.pinimg.com/736x/41/b7/05/41b7052345cf02c3dbc89e32336d738d.jpg",
    category: "AI & Tech",
    enrollmentCount: 650,
    trainerName: "Priya Sharma",
    modules: [
      {
        number: 1,
        title: "Introduction to Artificial Intelligence",
        description: "Understand fundamental concepts of AI, its history, objectives, and real-world applications. Learn how AI systems differ from traditional software programming paradigms."
      },
      {
        number: 2,
        title: "Intelligent Agents",
        description: "Study agent characteristics, types, environments, rational agency, PEAS representations, and how agents perceive and act within diverse environments."
      },
      {
        number: 3,
        title: "Problem Solving and Search Techniques",
        description: "Study key problem-solving methods including state space representation, uninformed searches (BFS, DFS), and informed heuristic algorithms like A* Search."
      },
      {
        number: 4,
        title: "Knowledge Representation",
        description: "Learn how human knowledge is structured for computers. Study propositional and predicate logic, semantic networks, frames, and production rule-based systems."
      },
      {
        number: 5,
        title: "Reasoning and Uncertainty",
        description: "Explore probabilistic reasoning techniques such as forward and backward chaining, Bayesian inference networks, and fuzzy logic controllers."
      },
      {
        number: 6,
        title: "Machine Learning Basics",
        description: "An introduction to machine learning concepts, detailing supervised, unsupervised, and reinforcement learning techniques with real datasets."
      }
    ]
  },
  {
    id: "web-development",
    title: "Web Development",
    shortDescription: "Become a professional full-stack web developer using HTML, CSS, JavaScript, responsive frameworks, and modern tools.",
    description: "Web Development is the foundation of digital experiences. This course helps learners build high-speed, interactive, and responsive websites from scratch.",
    image: "https://i.pinimg.com/736x/22/bc/8e/22bc8ebef610eb881071e1a7007a7a80.jpg",
    category: "Development",
    enrollmentCount: 1200,
    trainerName: "Priya Sharma",
    modules: [
      {
        number: 1,
        title: "Introduction to Web Development",
        description: "Deconstruct how websites work under the hood. Learn the roles of web browsers, web servers, HTTP/HTTPS, and distinguish between frontend and backend architectures."
      },
      {
        number: 2,
        title: "HTML - Structure of Web Pages",
        description: "Master document markups with HTML5. Construct tables, interactive forms, links, semantic components, and media integrations."
      },
      {
        number: 3,
        title: "CSS - Styling and Layout",
        description: "Style layouts gracefully with CSS3. Master selectors, color schemes, custom typography, the classic Box Model, Flexbox flexboards, CSS Grids, and media query breaks."
      },
      {
        number: 4,
        title: "JavaScript Fundamentals",
        description: "Inject logic and interactivity. Learn JS variables, control structures, functions, arrays, DOM operations, browser event listening, and debug scripts."
      },
      {
        number: 5,
        title: "Responsive Web Design",
        description: "Build interfaces that look seamless across desktop, tablet, and mobile screens. Master mobile-first workflows and Tailwind CSS fundamentals."
      },
      {
        number: 6,
        title: "Frontend Framework Basics",
        description: "Build scalable client-side programs. Understand single-page apps (SPAs), component-driven patterns, state mechanisms, and modern libraries."
      }
    ]
  },
  {
    id: "machine-learning",
    title: "Machine Learning",
    shortDescription: "Master the algorithms that learn from raw data to generate powerful predictions and automated actions.",
    description: "Deep dive into model creation, dataset pre-processing, training protocols, and evaluations of supervised and unsupervised learning.",
    image: "https://i.pinimg.com/736x/5b/10/93/5b1093e848ffd5b7c018c57fe300da8d.jpg",
    category: "Data Science",
    enrollmentCount: 520,
    trainerName: "Rahul Kumar",
    modules: [
      {
        number: 1,
        title: "Introduction to Machine Learning",
        description: "Examine core ML philosophies, historical progress, application spaces, and fundamental distinctions from classical algorithms."
      },
      {
        number: 2,
        title: "Types of Machine Learning",
        description: "Differentiate supervised learning, unsupervised clusters, semi-supervised techniques, and reinforcement paradigms with tangible case-studies."
      },
      {
        number: 3,
        title: "Data Collection and Preprocessing",
        description: "Learn clean-up procedures, resolving null entries, scaling variables, feature engineering, and splitting datasets into training and verification splits."
      },
      {
        number: 4,
        title: "Supervised Learning Algorithms",
        description: "Implement regression models (Linear/Logistic), Decision Trees, Random Forests, Support Vector Machines (SVM), and K-Nearest Neighbors (KNN)."
      },
      {
        number: 5,
        title: "Unsupervised Learning Algorithms",
        description: "Explore K-Means clustering, hierarchical clustering algorithms, and dimensionality reduction tools such as Principal Component Analysis (PCA)."
      },
      {
        number: 6,
        title: "Model Training and Evaluation",
        description: "Measure accuracy correctly using classification reports, confusion matrices, precision-recall graphs, cross-validations, and F1 indices."
      }
    ]
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    shortDescription: "Explore virtualization, cloud infrastructure design, multi-regional storage, and container architecture.",
    description: "Gain hands-on knowledge of public cloud environments, server deployments, databases, secure access protocols, and scaling designs.",
    image: "https://i.pinimg.com/1200x/01/c5/ec/01c5ecdf5e343bfe54218f87f7192c21.jpg",
    category: "Cloud Systems",
    enrollmentCount: 480,
    trainerName: "Priya Sharma",
    modules: [
      {
        number: 1,
        title: "Introduction to Cloud Computing",
        description: "Deconstruct cloud capabilities, cloud evolution models, services categories (IaaS, PaaS, SaaS), deployment typologies, and comparative advantages."
      },
      {
        number: 2,
        title: "Cloud Applications and Case Studies",
        description: "Study cloud systems implemented in health networks, educational portals, fast e-commerce setups, and financial entities."
      },
      {
        number: 3,
        title: "Virtualization and Cloud Architecture",
        description: "Understand Hypervisors, Virtual Machines, server images, software-defined networks, storage volumes, and gateway access models."
      },
      {
        number: 4,
        title: "Cloud Storage and Databases",
        description: "Deploy block storages, scalable object storage clusters (like S3), distributed databases, and high-availability backup replications."
      },
      {
        number: 5,
        title: "Cloud Security and Privacy",
        description: "Understand Identity & Access Management (IAM), network firewalls, encrypted vaults, transport security layer (TLS), and international compliances."
      },
      {
        number: 6,
        title: "Cloud Computing Architecture",
        description: "Study how front-end systems seamlessly integrate with back-end servers, scaling schedulers, load-balancers, and caching frameworks."
      }
    ]
  },
  {
    id: "blockchain-development",
    title: "Blockchain Development",
    shortDescription: "Design decentralized structures, secure transaction ledgers, smart contracts, and Web3 applications.",
    description: "Learn ledger operations, cryptography foundations, distributed consensus models, and solidity programming for Ethereum-based environments.",
    image: "https://i.pinimg.com/736x/5c/b4/48/5cb4487d7e7af63ee8943ccf99cd0935.jpg",
    category: "AI & Tech",
    enrollmentCount: 390,
    trainerName: "Souvik Bera",
    modules: [
      {
        number: 1,
        title: "Introduction to Blockchain Technology",
        description: "Study decentralization benefits, immutable ledgers, blocks structures, peer-to-peer (P2P) packet nodes, and the genesis of blockchain networks."
      },
      {
        number: 2,
        title: "Cryptography Basics",
        description: "Understand sha-256 cryptographic hashes, asymmetric cryptography (public/private key pairs), digital signing, and transaction verification blocks."
      },
      {
        number: 3,
        title: "Blockchain Architecture and Consensus",
        description: "Compare consensus schemes: Proof of Work (PoW), Proof of Stake (PoS), delegated proof nodes, fork resolutions, and network state synchronization."
      },
      {
        number: 4,
        title: "Smart Contracts",
        description: "Examine self-executing code. Write custom smart contracts on Ethereum, compile Solidity files, and understand EVM compilation loops."
      },
      {
        number: 5,
        title: "Decentralized Applications (DApps)",
        description: "Connect smart contract backends with responsive Web UI frameworks using web3 libraries, wallets integrations, and event listening."
      },
      {
        number: 6,
        title: "Blockchain Platforms and Tools",
        description: "Explore Hyperledger architectures, Binance Smart Chain ecosystems, Truffle suites, Hardhat testing frameworks, and Metamask wallets."
      }
    ]
  },
  {
    id: "data-science",
    title: "Data Science",
    shortDescription: "Combine statistical methods, computer science, and business analytics to extract insights from raw information.",
    description: "A comprehensive dive into exploratory data analysis, visualizations, hypothesis testing, SQL relational database querying, and data pipelines.",
    image: "https://i.pinimg.com/1200x/ff/fd/14/fffd14774d29d5abfe98c1b67cce874b.jpg",
    category: "Data Science",
    enrollmentCount: 850,
    trainerName: "Rahul Kumar",
    modules: [
      {
        number: 1,
        title: "Introduction to Data Science",
        description: "Define dataset life-cycles, standard analytics workflows, data scopes, and business value propositions."
      },
      {
        number: 2,
        title: "Data Querying and Relational Systems",
        description: "Query databases efficiently. Write clean SQL statements, complex table joins, grouping clauses, subqueries, and partition calculations."
      },
      {
        number: 3,
        title: "Exploratory Data Analysis (EDA)",
        description: "Utilize charts and measures to spot trends, anomalies, corelations, and distributions inside raw tabular records."
      },
      {
        number: 4,
        title: "Data Visualizations",
        description: "Build informative charts, scatter plots, line trends, and interactive dashboards to communicate data insights cleanly to non-technical stakeholders."
      },
      {
        number: 5,
        title: "Statistical Formulations",
        description: "Learn sample distributions, central limit theorem, hypothesis test structures (Z-tests, T-tests, ANOVA), and confidence ranges."
      },
      {
        number: 6,
        title: "Data Pipelines and Feature Engineering",
        description: "Build robust ingestion routines, handling format variations, automating transformations, and normalizing categorical values."
      }
    ]
  },
  {
    id: "deep-learning",
    title: "Deep Learning",
    shortDescription: "Build multi-layered neural networks, convolutional networks for vision, and recurrent networks for speech.",
    description: "Learn how backpropagation, weight optimizations, gradient descents, and neural layer configurations can identify intricate patterns in pixel or signal data.",
    image: "https://i.pinimg.com/736x/51/d9/6f/51d96f89134236e55af6ace1bae54163.jpg",
    category: "AI & Tech",
    enrollmentCount: 410,
    trainerName: "Rahul Kumar",
    modules: [
      {
        number: 1,
        title: "Introduction to Deep Learning",
        description: "Explore the deep learning paradigm, its evolution from traditional ML systems, and its profound impacts on computer vision, translation, and robotics."
      },
      {
        number: 2,
        title: "Neural Network Fundamentals",
        description: "Understand the mathematical model of a neuron, activation functions (ReLu, Sigmoid, Softmax), forward/backward propagation, and cross-entropy losses."
      },
      {
        number: 3,
        title: "Deep Neural Networks (DNN)",
        description: "Study layered neural nodes, matrix weight initializations, optimizer algorithms (SGD, Adam), learning rates, and strategies to prevent model overfitting."
      },
      {
        number: 4,
        title: "Convolutional Neural Networks (CNN)",
        description: "Understand spatial spatial feature maps, CNN kernels, max pooling blocks, deep image features extraction, and object recognition models."
      },
      {
        number: 5,
        title: "Recurrent Neural Networks (RNN)",
        description: "Master sequence inputs modeling. Implement standard RNN structures, Long Short-Term Memory (LSTM) cells, and Gated Recurrent Units (GRU)."
      },
      {
        number: 6,
        title: "Transfer Learning and Pre-trained Models",
        description: "Leverage massive pre-trained vision models (such as ResNet, VGG, Inception) and fine-tune them on specialized small-scale custom datasets."
      }
    ]
  },
  {
    id: "cyber-expert",
    title: "Cyber Expert",
    shortDescription: "Secure network boundaries, identify software vulnerabilities, and execute defensive countermeasures.",
    description: "This pathway explores ethical hacking protocols, operating systems protections, penetration testing, and web-application defensive configurations.",
    image: "https://i.pinimg.com/736x/b9/b4/a6/b9b4a61db4f7fcbee0825e84dff8ae07.jpg",
    category: "Security",
    enrollmentCount: 610,
    trainerName: "Puja Dutta",
    modules: [
      {
        number: 1,
        title: "Introduction to Cyber Security",
        description: "Examine security objectives (CIA Triad), digital threat typologies, ethical parameters, cyber legislation frameworks, and attack cases."
      },
      {
        number: 2,
        title: "Networking Fundamentals for Security",
        description: "Deconstruct packets flow across OSI layers. Study TCP/IP routing protocols, port scanner mechanisms, and network security firewalls."
      },
      {
        number: 3,
        title: "Linux and Windows Security",
        description: "Perform systems hardening. Control file system access, manage administrative credentials, configure secure logging, and audit processes."
      },
      {
        number: 4,
        title: "Ethical Hacking Fundamentals",
        description: "Execute ethical scanning methodologies. Learn reconnaissance techniques, vulnerability mapping, and penetration assessment protocols."
      },
      {
        number: 5,
        title: "Web Application Security",
        description: "Detect web security flaws. Diagnose SQL Injections, Cross-Site Scripting (XSS), request forged attacks, and secure configurations matching OWASP standards."
      },
      {
        number: 6,
        title: "Cyber Attacks and Defense Techniques",
        description: "Defend networks against malicious programs, phishing traps, ransomware scripts, and Distributed Denial of Service (DDoS) traffic spikes."
      }
    ]
  },
  {
    id: "iot",
    title: "IoT (Internet of Things)",
    shortDescription: "Connect physical devices to real-time wireless networks, cloud backends, and data triggers.",
    description: "Learn microcontroller programming (ESP32, Raspberry Pi), sensor integrations, wireless protocols (LoRa, MQTT), and real-time cloud data pipelines.",
    image: "https://i.pinimg.com/736x/0f/72/57/0f7257b8d0bfe488a1a15448981fee06.jpg",
    category: "AI & Tech",
    enrollmentCount: 450,
    trainerName: "Soumyajit Dutta",
    modules: [
      {
        number: 1,
        title: "Introduction to Internet of Things",
        description: "Understand IoT systems definitions, architectures, constraints, societal impacts, and use-cases in intelligent farming, smart cities, and medical monitors."
      },
      {
        number: 2,
        title: "IoT Architecture and Components",
        description: "Delineate edge nodes, gateways, database structures, interface layouts, and the hardware-to-cloud pathways."
      },
      {
        number: 3,
        title: "Sensors and Actuators",
        description: "Interface sensors measuring humidity, ambient light, motion, temperature, and configure physical actuators like servos, relays, and buzzers."
      },
      {
        number: 4,
        title: "Embedded Systems and Microcontrollers",
        description: "Program ESP32 / Arduino devices using C++ or MicroPython, control General Purpose Input Output (GPIO) lines, and manage analog-to-digital (ADC) conversions."
      },
      {
        number: 5,
        title: "Wireless Communication Technologies for IoT",
        description: "Understand wireless signal layouts: Wi-Fi endpoints, Bluetooth Low Energy (BLE), Zigbee mesh nodes, LoRa networks, and telemetry protocols like MQTT."
      },
      {
        number: 6,
        title: "Cloud and IoT Platforms",
        description: "Publish telemetry streams to cloud boards, parse payloads in real-time, trigger alerts, and leverage tools like AWS IoT, ThingSpeak, or Firebase databases."
      }
    ]
  }
];

export const TRAINERS: Trainer[] = [
  {
    name: "Priya Sharma",
    role: "Lead Full-Stack & AI Web Architect",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=compress&cs=tinysrgb&w=400",
    description: "Builds high-performance interactive interfaces, decentralized networks, and AI pipelines. Priya is a Google Developer Expert with 8+ years of developer mentoring experience."
  },
  {
    name: "Rahul Kumar",
    role: "Principal Data Scientist & ML Researcher",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=compress&cs=tinysrgb&w=400",
    description: "Extracts predictive value and clusters insights from high-scale database systems. Expert in machine learning models, statistical distributions, and model deployments."
  },
  {
    name: "Ranajit Das",
    role: "Senior Graphic Designer & UI/UX Specialist",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=compress&cs=tinysrgb&w=400",
    description: "Transforms technical specs into clean, high-fidelity user visual journeys. Ranajit specializes in responsive page layouts, behavioral visual triggers, and vector structures."
  },
  {
    name: "Soumyajit Dutta",
    role: "Embedded Systems & IoT Engineer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=compress&cs=tinysrgb&w=400",
    description: "Designs ultra-low power physical edge systems, sensor boards, and secure data telemetry pipelines. Passionate about linking edge computing and modern home automations."
  },
  {
    name: "Puja Dutta",
    role: "Cyber Security Threat Lead",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=compress&cs=tinysrgb&w=400",
    description: "Secures distributed microservices, executes ethical penetration assessments, audits network boundaries, and trains teams in proactive systems hardening."
  },
  {
    name: "Souvik Bera",
    role: "Blockchain Network Protocol Developer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=compress&cs=tinysrgb&w=400",
    description: "Deploys multi-tiered smart contracts, audited gas-optimized Solidity codes, decentralized consensus engines, and trustless system components."
  }
];

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    name: "Arjun Mehta",
    role: "Web Developer at InnovateTech",
    story: "Got hired as a Full-Stack Web Developer after masterfully building and showcasing five real-world React and Tailwind CSS projects on GitHub.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=compress&cs=tinysrgb&w=400"
  },
  {
    name: "Sara Khan",
    role: "Lead UI/UX Designer at Apex Studio",
    story: "Started a thriving design agency career by learning visual composition, typography, interactive animation paradigms, and advanced vector tools.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=compress&cs=tinysrgb&w=400"
  },
  {
    name: "Vivek Gupta",
    role: "Cyber Security Analyst at SafeNet",
    story: "Successfully pivoted from static support tasks to active threat assessment and penetration auditing after working through hands-on virtual labs.",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=compress&cs=tinysrgb&w=400"
  },
  {
    name: "Neha Singh",
    role: "Smart Contract Specialist at EtherLabs",
    story: "Earned her blockchain developer certification and immediately landed a remote Solidity development role building gas-efficient liquidity pools.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=compress&cs=tinysrgb&w=400"
  }
];
