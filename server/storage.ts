import { type User, type InsertUser, type Course, type Enrollment, type CartItem, type CourseModule, type ModuleProgress } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User operations
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Course operations
  getAllCourses(): Promise<Course[]>;
  getCourse(id: string): Promise<Course | undefined>;
  getCoursesByIds(ids: string[]): Promise<Course[]>;
  
  // Enrollment operations
  createEnrollment(enrollment: { userId: string; courseId: string }): Promise<Enrollment>;
  getUserEnrollments(userId: string): Promise<Enrollment[]>;
  
  // Cart operations
  addToCart(cartItem: { userId: string; courseId: string }): Promise<CartItem>;
  getCartItems(userId: string): Promise<CartItem[]>;
  removeFromCart(userId: string, courseId: string): Promise<void>;
  clearCart(userId: string): Promise<void>;
  
  // Course Module operations
  getCourseModules(courseId: string): Promise<CourseModule[]>;
  getModule(moduleId: string): Promise<CourseModule | undefined>;
  
  // Module Progress operations
  updateModuleProgress(progress: { userId: string; moduleId: string; completed: boolean }): Promise<ModuleProgress>;
  getUserModuleProgress(userId: string, courseId: string): Promise<ModuleProgress[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private courses: Map<string, Course>;
  private enrollments: Map<string, Enrollment>;
  private cartItems: Map<string, CartItem>;
  private courseModules: Map<string, CourseModule>;
  private moduleProgress: Map<string, ModuleProgress>;

  constructor() {
    this.users = new Map();
    this.courses = new Map();
    this.enrollments = new Map();
    this.cartItems = new Map();
    this.courseModules = new Map();
    this.moduleProgress = new Map();
    
    // Initialize with course data
    this.initializeCourses();
    this.initializeModules();
  }

  private initializeCourses() {
    const courses: Course[] = [
      {
        id: "ccna",
        title: "Cisco CCNA: Complete Networking Fundamentals",
        instructor: "Dr. Sarah Johnson",
        description: "Master networking essentials and become a certified Cisco professional",
        price: "1599.00",
        originalPrice: "299.00",
        rating: "4.8",
        reviewCount: 2341,
        studentCount: 12456,
        duration: "45 hours",
        thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop",
        provider: "Cisco",
        providerIcon: "network-wired",
        badge: "Top Selling",
        videoPathTamil: "/assets/videos/ccna_tamil.mp4",
        videoPathEnglish: "/assets/videos/ccna_english.mp4",
        syllabus: JSON.stringify([
          { title: "Network Fundamentals", lectures: 8, duration: "2.5 hrs" },
          { title: "IP Addressing & Subnetting", lectures: 10, duration: "3.2 hrs" },
          { title: "Cisco Router Configuration", lectures: 12, duration: "4 hrs" },
          { title: "VLANs & Trunking", lectures: 9, duration: "3 hrs" },
          { title: "Dynamic Routing Protocols", lectures: 11, duration: "3.5 hrs" }
        ]),
        features: JSON.stringify([
          "45 hours on-demand video",
          "25 downloadable resources",
          "Full lifetime access",
          "Access on mobile and TV",
          "Certificate of completion"
        ]),
        whatYoullLearn: JSON.stringify([
          "Understand networking fundamentals and OSI model",
          "Configure and troubleshoot Cisco routers",
          "Master subnetting and IP addressing",
          "Implement VLANs and inter-VLAN routing",
          "Configure dynamic routing protocols",
          "Prepare for CCNA certification exam"
        ])
      },
      {
        id: "ccnp",
        title: "Cisco CCNP: Advanced Routing & Switching",
        instructor: "Michael Chen",
        description: "Take your networking skills to the professional level",
        price: "1599.00",
        originalPrice: "499.00",
        rating: "5.0",
        reviewCount: 1892,
        studentCount: 8934,
        duration: "60 hours",
        thumbnail: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&h=400&fit=crop",
        provider: "Cisco",
        providerIcon: "network-wired",
        badge: "New",
        videoPathTamil: "/assets/videos/ccnp_tamil.mp4",
        videoPathEnglish: "/assets/videos/ccnp_english.mp4",
        syllabus: JSON.stringify([
          { title: "Advanced Routing Technologies", lectures: 15, duration: "5 hrs" },
          { title: "Enterprise Network Design", lectures: 12, duration: "4 hrs" },
          { title: "Network Troubleshooting", lectures: 10, duration: "3.5 hrs" },
          { title: "Security & QoS", lectures: 8, duration: "3 hrs" }
        ]),
        features: JSON.stringify([
          "60 hours on-demand video",
          "30 downloadable resources",
          "Full lifetime access",
          "Advanced lab simulations",
          "CCNP certification preparation"
        ]),
        whatYoullLearn: JSON.stringify([
          "Advanced routing protocols and technologies",
          "Enterprise network design principles",
          "Network troubleshooting methodologies",
          "Security implementation and QoS",
          "Preparation for CCNP certification"
        ])
      },
      {
        id: "cisco-security",
        title: "Cisco Security Essentials: Complete Guide",
        instructor: "Jennifer Martinez",
        description: "Master network security fundamentals",
        price: "1599.00",
        originalPrice: null,
        rating: "4.9",
        reviewCount: 1567,
        studentCount: 7823,
        duration: "38 hours",
        thumbnail: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=400&fit=crop",
        provider: "Cisco",
        providerIcon: "shield-alt",
        badge: null,
        videoPathTamil: "/assets/videos/cisco_security_tamil.mp4",
        videoPathEnglish: "/assets/videos/cisco_security_english.mp4",
        syllabus: JSON.stringify([
          { title: "Security Fundamentals", lectures: 8, duration: "2.5 hrs" },
          { title: "Firewall Technologies", lectures: 10, duration: "3.5 hrs" },
          { title: "VPN Implementation", lectures: 7, duration: "2.8 hrs" },
          { title: "Threat Detection & Response", lectures: 9, duration: "3.2 hrs" }
        ]),
        features: JSON.stringify([
          "38 hours on-demand video",
          "Security lab environments",
          "Real-world scenarios",
          "Industry best practices",
          "Certification preparation"
        ]),
        whatYoullLearn: JSON.stringify([
          "Network security fundamentals",
          "Firewall configuration and management",
          "VPN technologies and implementation",
          "Threat detection and incident response",
          "Security best practices and compliance"
        ])
      },
      {
        id: "palo-alto",
        title: "Palo Alto Networks: Firewall & Security",
        instructor: "Robert Williams",
        description: "Next-generation firewall expertise",
        price: "1599.00",
        originalPrice: "599.00",
        rating: "4.9",
        reviewCount: 2103,
        studentCount: 9876,
        duration: "52 hours",
        thumbnail: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&h=400&fit=crop",
        provider: "Palo Alto",
        providerIcon: "fire",
        badge: "Top Selling",
        videoPathTamil: "/assets/videos/palo_alto_tamil.mp4",
        videoPathEnglish: "/assets/videos/palo_alto_english.mp4",
        syllabus: JSON.stringify([
          { title: "NGFW Fundamentals", lectures: 12, duration: "4 hrs" },
          { title: "Security Policies", lectures: 10, duration: "3.5 hrs" },
          { title: "Threat Prevention", lectures: 8, duration: "3 hrs" },
          { title: "Advanced Features", lectures: 9, duration: "3.2 hrs" }
        ]),
        features: JSON.stringify([
          "52 hours comprehensive training",
          "Hands-on lab exercises",
          "Real firewall configurations",
          "Advanced threat prevention",
          "Expert instructor support"
        ]),
        whatYoullLearn: JSON.stringify([
          "Palo Alto NGFW configuration",
          "Security policy management",
          "Threat prevention techniques",
          "Advanced security features",
          "Best practices and optimization"
        ])
      },
      {
        id: "checkpoint",
        title: "Check Point: Security Administration",
        instructor: "Emily Davis",
        description: "Enterprise security management",
        price: "1599.00",
        originalPrice: null,
        rating: "4.7",
        reviewCount: 1234,
        studentCount: 5678,
        duration: "42 hours",
        thumbnail: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=400&fit=crop",
        provider: "Check Point",
        providerIcon: "check-circle",
        badge: null,
        videoPathTamil: "/assets/videos/checkpoint_tamil.mp4",
        videoPathEnglish: "/assets/videos/checkpoint_english.mp4",
        syllabus: JSON.stringify([
          { title: "Check Point Architecture", lectures: 8, duration: "2.8 hrs" },
          { title: "SmartConsole Management", lectures: 10, duration: "3.5 hrs" },
          { title: "Policy Management", lectures: 9, duration: "3.2 hrs" },
          { title: "Advanced Security", lectures: 7, duration: "2.5 hrs" }
        ]),
        features: JSON.stringify([
          "42 hours detailed training",
          "SmartConsole hands-on",
          "Policy configuration labs",
          "Enterprise scenarios",
          "Check Point certification prep"
        ]),
        whatYoullLearn: JSON.stringify([
          "Check Point architecture and components",
          "SmartConsole administration",
          "Security policy creation and management",
          "Advanced security features",
          "Troubleshooting and optimization"
        ])
      },
      {
        id: "fortinet-nse",
        title: "Fortinet NSE: Network Security Expert",
        instructor: "David Thompson",
        description: "Become a Fortinet certified professional",
        price: "1599.00",
        originalPrice: "499.00",
        rating: "4.8",
        reviewCount: 987,
        studentCount: 4321,
        duration: "48 hours",
        thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=400&fit=crop",
        provider: "Fortinet",
        providerIcon: "lock",
        badge: "New",
        videoPathTamil: "/assets/videos/fortinet_nse_tamil.mp4",
        videoPathEnglish: "/assets/videos/fortinet_nse_english.mp4",
        syllabus: JSON.stringify([
          { title: "Fortinet Security Fabric", lectures: 10, duration: "3.5 hrs" },
          { title: "FortiGate Administration", lectures: 12, duration: "4 hrs" },
          { title: "Network Security", lectures: 8, duration: "2.8 hrs" },
          { title: "NSE Certification Path", lectures: 6, duration: "2.2 hrs" }
        ]),
        features: JSON.stringify([
          "48 hours comprehensive course",
          "NSE certification pathway",
          "Hands-on FortiGate labs",
          "Security Fabric overview",
          "Expert guidance and support"
        ]),
        whatYoullLearn: JSON.stringify([
          "Fortinet Security Fabric concepts",
          "FortiGate firewall administration",
          "Network security implementation",
          "NSE certification preparation",
          "Best practices and troubleshooting"
        ])
      },
      {
        id: "fortigate",
        title: "FortiGate Firewall: Advanced Configuration",
        instructor: "Lisa Anderson",
        description: "FortiGate firewall mastery",
        price: "1599.00",
        originalPrice: null,
        rating: "4.8",
        reviewCount: 1456,
        studentCount: 6789,
        duration: "40 hours",
        thumbnail: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&h=400&fit=crop",
        provider: "Fortinet",
        providerIcon: "shield-virus",
        badge: null,
        videoPathTamil: "/assets/videos/fortigate_tamil.mp4",
        videoPathEnglish: "/assets/videos/fortigate_english.mp4",
        syllabus: JSON.stringify([
          { title: "FortiGate Basics", lectures: 8, duration: "2.8 hrs" },
          { title: "Security Policies", lectures: 10, duration: "3.5 hrs" },
          { title: "VPN Configuration", lectures: 7, duration: "2.5 hrs" },
          { title: "Advanced Features", lectures: 9, duration: "3.2 hrs" }
        ]),
        features: JSON.stringify([
          "40 hours focused training",
          "Practical configurations",
          "VPN implementation",
          "Advanced security features",
          "Real-world scenarios"
        ]),
        whatYoullLearn: JSON.stringify([
          "FortiGate firewall fundamentals",
          "Security policy configuration",
          "VPN setup and management",
          "Advanced security features",
          "Performance optimization"
        ])
      }
    ];

    courses.forEach(course => {
      this.courses.set(course.id, course);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.email === email);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { 
      ...insertUser, 
      id, 
      password: insertUser.password ?? null,
      createdAt: new Date() 
    };
    this.users.set(id, user);
    return user;
  }

  async getAllCourses(): Promise<Course[]> {
    return Array.from(this.courses.values());
  }

  async getCourse(id: string): Promise<Course | undefined> {
    return this.courses.get(id);
  }

  async getCoursesByIds(ids: string[]): Promise<Course[]> {
    return ids.map(id => this.courses.get(id)).filter(Boolean) as Course[];
  }

  async createEnrollment(enrollment: { userId: string; courseId: string }): Promise<Enrollment> {
    const id = randomUUID();
    const newEnrollment: Enrollment = {
      ...enrollment,
      id,
      enrolledAt: new Date(),
      completed: false
    };
    this.enrollments.set(id, newEnrollment);
    return newEnrollment;
  }

  async getUserEnrollments(userId: string): Promise<Enrollment[]> {
    return Array.from(this.enrollments.values()).filter(e => e.userId === userId);
  }

  async addToCart(cartItem: { userId: string; courseId: string }): Promise<CartItem> {
    const id = randomUUID();
    const newCartItem: CartItem = {
      ...cartItem,
      id,
      addedAt: new Date()
    };
    this.cartItems.set(id, newCartItem);
    return newCartItem;
  }

  async getCartItems(userId: string): Promise<CartItem[]> {
    return Array.from(this.cartItems.values()).filter(item => item.userId === userId);
  }

  async removeFromCart(userId: string, courseId: string): Promise<void> {
    const itemToRemove = Array.from(this.cartItems.entries()).find(
      ([_, item]) => item.userId === userId && item.courseId === courseId
    );
    if (itemToRemove) {
      this.cartItems.delete(itemToRemove[0]);
    }
  }

  async clearCart(userId: string): Promise<void> {
    const userItems = Array.from(this.cartItems.entries()).filter(
      ([_, item]) => item.userId === userId
    );
    userItems.forEach(([id, _]) => this.cartItems.delete(id));
  }

  private initializeModules() {
    const allCourses = Array.from(this.courses.keys());
    
    allCourses.forEach(courseId => {
      for (let i = 1; i <= 20; i++) {
        const moduleId = `${courseId}-module-${i}`;
        const module: CourseModule = {
          id: moduleId,
          courseId: courseId,
          moduleNumber: i,
          title: `Module ${i}: ${this.getModuleTitle(courseId, i)}`,
          videoPathEnglish: `/assets/videos/${courseId}/module${i}_en.mp4`,
          videoPathTamil: `/assets/videos/${courseId}/module${i}_ta.mp4`,
          duration: `${15 + Math.floor(Math.random() * 30)} min`
        };
        this.courseModules.set(moduleId, module);
      }
    });
  }

  private getModuleTitle(courseId: string, moduleNumber: number): string {
    const titles: Record<string, string[]> = {
      'ccna': [
        'Introduction to Networking', 'OSI Model Deep Dive', 'TCP/IP Fundamentals', 'IP Addressing Basics',
        'Subnetting Techniques', 'Router Basics', 'Switch Configuration', 'VLAN Implementation',
        'Inter-VLAN Routing', 'Routing Protocols Overview', 'RIP Configuration', 'OSPF Fundamentals',
        'EIGRP Setup', 'ACL Implementation', 'NAT Configuration', 'WAN Technologies',
        'Network Security Basics', 'Troubleshooting Methods', 'IPv6 Introduction', 'CCNA Exam Preparation'
      ],
      'ccnp': [
        'CCNP Overview', 'Advanced Routing Concepts', 'EIGRP Advanced', 'OSPF Advanced',
        'BGP Fundamentals', 'Route Redistribution', 'Path Control', 'Enterprise Network Design',
        'Layer 3 Redundancy', 'Infrastructure Services', 'Network Assurance', 'Infrastructure Automation',
        'SD-Access Fundamentals', 'SD-WAN Overview', 'Network Programmability', 'Python for Network Engineers',
        'REST APIs', 'NETCONF/RESTCONF', 'Troubleshooting Complex Networks', 'CCNP Exam Tips'
      ],
      'cisco-security': [
        'Security Fundamentals', 'Network Security Concepts', 'AAA Overview', 'Firewall Technologies',
        'ASA Configuration', 'VPN Fundamentals', 'Site-to-Site VPN', 'Remote Access VPN',
        'IPS/IDS Systems', 'Threat Detection', 'Security Policies', 'Access Control',
        'Cryptography Basics', 'PKI Infrastructure', 'Email Security', 'Web Security',
        'Endpoint Protection', 'Security Monitoring', 'Incident Response', 'Security Best Practices'
      ],
      'palo-alto': [
        'NGFW Introduction', 'Palo Alto Architecture', 'Initial Configuration', 'Security Policies',
        'NAT Implementation', 'App-ID Technology', 'User-ID Features', 'Content-ID Overview',
        'Threat Prevention', 'URL Filtering', 'SSL Decryption', 'VPN Configuration',
        'GlobalProtect Setup', 'High Availability', 'Panorama Management', 'Logging & Reporting',
        'Advanced Features', 'WildFire Integration', 'Troubleshooting', 'Best Practices'
      ],
      'checkpoint': [
        'Check Point Overview', 'Architecture Components', 'SmartConsole Basics', 'Security Gateway',
        'Security Management', 'Policy Installation', 'NAT Configuration', 'VPN Communities',
        'Remote Access VPN', 'Advanced VPN', 'Threat Prevention', 'IPS Configuration',
        'Application Control', 'URL Filtering', 'Anti-Bot & Anti-Virus', 'Identity Awareness',
        'ClusterXL', 'Logging & Monitoring', 'Troubleshooting Tools', 'Check Point Best Practices'
      ],
      'fortinet-nse': [
        'Fortinet Overview', 'Security Fabric Concept', 'FortiGate Architecture', 'Basic Configuration',
        'Security Policies', 'NAT & Virtual IPs', 'User Authentication', 'SSL VPN',
        'IPsec VPN', 'High Availability', 'Routing Fundamentals', 'FortiGuard Services',
        'Web Filtering', 'Application Control', 'IPS Configuration', 'Antivirus Setup',
        'Logging & Reporting', 'FortiAnalyzer', 'NSE Certification Path', 'Exam Preparation'
      ],
      'fortigate': [
        'FortiGate Introduction', 'Initial Setup', 'Interface Configuration', 'Routing Setup',
        'Policy Objects', 'IPv4 Policies', 'IPv6 Policies', 'NAT Techniques',
        'SSL-VPN Configuration', 'IPsec VPN Setup', 'SD-WAN Features', 'Security Profiles',
        'Web Filtering', 'Application Control', 'IPS & Antivirus', 'SSL Inspection',
        'HA Configuration', 'Logging Setup', 'Performance Tuning', 'Advanced Troubleshooting'
      ]
    };
    
    return titles[courseId]?.[moduleNumber - 1] || `Advanced Topic ${moduleNumber}`;
  }

  async getCourseModules(courseId: string): Promise<CourseModule[]> {
    return Array.from(this.courseModules.values())
      .filter(m => m.courseId === courseId)
      .sort((a, b) => a.moduleNumber - b.moduleNumber);
  }

  async getModule(moduleId: string): Promise<CourseModule | undefined> {
    return this.courseModules.get(moduleId);
  }

  async updateModuleProgress(progress: { userId: string; moduleId: string; completed: boolean }): Promise<ModuleProgress> {
    const existingProgress = Array.from(this.moduleProgress.values()).find(
      p => p.userId === progress.userId && p.moduleId === progress.moduleId
    );

    if (existingProgress) {
      existingProgress.completed = progress.completed;
      existingProgress.lastWatchedAt = new Date();
      return existingProgress;
    }

    const id = randomUUID();
    const newProgress: ModuleProgress = {
      id,
      userId: progress.userId,
      moduleId: progress.moduleId,
      completed: progress.completed,
      lastWatchedAt: new Date()
    };
    this.moduleProgress.set(id, newProgress);
    return newProgress;
  }

  async getUserModuleProgress(userId: string, courseId: string): Promise<ModuleProgress[]> {
    const courseModuleIds = Array.from(this.courseModules.values())
      .filter(m => m.courseId === courseId)
      .map(m => m.id);
    
    return Array.from(this.moduleProgress.values()).filter(
      p => p.userId === userId && courseModuleIds.includes(p.moduleId)
    );
  }
}

export const storage = new MemStorage();
