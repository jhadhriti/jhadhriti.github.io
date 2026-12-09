export interface HeroResult {
  metric: string;
  label: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  context?: string;
  role?: string;
  dates?: string;
  category: string;
  intro: string;
  description: string;
  measuredResults?: string;
  tags: string[];
  link: string;
  image: string;
  imageAlt?: string;
}

export interface MoreWorkItem {
  id: string;
  title: string;
  context: string;
  description: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ResearchEntry {
  id: string;
  title: string;
  context: string;
  dates: string;
  supervisors: string[];
  summary: string;
  finding: string;
}

export type SectionId = 'home' | 'about' | 'projects' | 'skills' | 'research' | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface SiteContent {
  site: {
    name: string;
    title: string;
    heroLine: string;
    pageTitle: string;
    metaDescription: string;
    siteUrl: string;
    ogImage: string;
    cvFile: string;
  };
  ui: {
    skipToContent: string;
    navLabel: string;
    mobileMenuOpenLabel: string;
    mobileMenuCloseLabel: string;
    navItems: NavItem[];
    hero: {
      resultsLabel: string;
      exploreCta: string;
      contactCta: string;
      downloadCvCta: string;
      observatoryLabel: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      educationLabel: string;
      overviewLabel: string;
      courseworkLabel: string;
      leadershipLabel: string;
      photoAlt: string;
    };
    projects: {
      eyebrow: string;
      heading: string;
      measuredResultsLabel: string;
      viewProjectLabel: string;
      moreWorkHeading: string;
      artworkLabelPrefix: string;
    };
    skills: {
      eyebrow: string;
      heading: string;
    };
    research: {
      eyebrow: string;
      heading: string;
      supervisorsLabel: string;
      findingLabel: string;
      interestsLabel: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      prompt: string;
      emailLabel: string;
      linkedinLabel: string;
      githubLabel: string;
    };
    footer: {
      note: string;
    };
  };
  results: HeroResult[];
  about: {
    education: string;
    intro: string;
    coursework: string[];
    leadership: string[];
    photo: string;
  };
  projects: ProjectItem[];
  moreWork: MoreWorkItem[];
  skills: SkillGroup[];
  research: {
    entries: ResearchEntry[];
    interests: string;
  };
  contact: {
    email: string;
    linkedin: string;
    github: string;
  };
  verifyBeforePublish: string[];
}

export const siteContent: SiteContent = {
  site: {
    name: 'Dhriti Jha',
    title: 'Space Science Engineer & AI/ML Developer',
    heroLine:
      'B.Tech, Space Science & Engineering, IIT Indore (2023-2027). Seeking an entry-level generalist, systems-level role across ML/computer vision, satellite data and embedded hardware.',
    pageTitle: 'Dhriti Jha | Space Science Engineer & AI/ML Developer',
    metaDescription:
      'Portfolio of Dhriti Jha: satellite imagery, computer vision and space systems projects.',
    siteUrl: 'TODO: https://username.github.io',
    ogImage: 'TODO: add to public/ and set path',
    cvFile: 'TODO: add PDF to public/ and set path (hides the Download CV button until set)',
  },
  ui: {
    skipToContent: 'Skip to main content',
    navLabel: 'Primary navigation',
    mobileMenuOpenLabel: 'Open navigation menu',
    mobileMenuCloseLabel: 'Close navigation menu',
    navItems: [
      { id: 'home', label: 'Home' },
      { id: 'about', label: 'About' },
      { id: 'projects', label: 'Projects' },
      { id: 'skills', label: 'Skills' },
      { id: 'research', label: 'Research' },
      { id: 'contact', label: 'Contact' },
    ],
    hero: {
      resultsLabel: 'Selected results',
      exploreCta: 'Explore Projects',
      contactCta: 'Get in Touch',
      downloadCvCta: 'Download CV',
      observatoryLabel: 'Observatory dome and telescope on a mountain ridge beneath a moonlit sky',
    },
    about: {
      eyebrow: 'Background',
      heading: 'About',
      educationLabel: 'Education',
      overviewLabel: 'Overview',
      courseworkLabel: 'Coursework',
      leadershipLabel: 'Leadership',
      photoAlt: 'Portrait of Dhriti Jha',
    },
    projects: {
      eyebrow: 'Selected Work',
      heading: 'Projects',
      measuredResultsLabel: 'Measured results',
      viewProjectLabel: 'View repository',
      moreWorkHeading: 'More work',
      artworkLabelPrefix: 'Abstract geometric artwork for',
    },
    skills: {
      eyebrow: 'Capabilities',
      heading: 'Skills',
    },
    research: {
      eyebrow: 'Scientific Inquiry',
      heading: 'Research',
      supervisorsLabel: 'Supervisors',
      findingLabel: 'Key finding',
      interestsLabel: 'Research interests',
    },
    contact: {
      eyebrow: 'Correspondence',
      heading: 'Contact',
      prompt: 'Open to entry-level roles across satellite imagery, space systems, computer vision and embedded ML.',
      emailLabel: 'Email',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
    },
    footer: {
      note: 'Dhriti Jha · Space Science & Engineering, IIT Indore',
    },
  },
  results: [
    {
      metric: '0.635 mAP@50',
      label: 'Lunar crater detection on Chandrayaan-2 OHRC imagery',
    },
    {
      metric: '~3.8x lower inference latency',
      label: 'TensorRT FP16 drone CV pipeline',
    },
    {
      metric: 'Top 37 nationwide',
      label: 'ISRO Robotics Championship 2025 qualification round',
    },
  ],
  about: {
    education:
      'B.Tech, Space Science & Engineering (Discipline of Astronomy, Astrophysics and Space Engineering), Indian Institute of Technology Indore, 2023-2027',
    intro: 'TODO: 2-3 sentences, to be written with Dhriti',
    coursework: [
      'Remote Sensing',
      'Satellite Imaging',
      'Space Informatics',
      'Space Instrument Design',
      'Space Orbits & Dynamics',
      'GNC',
      'Signals & Communication',
      'Radioware & Antenna Theory',
      'Radiative Transfer',
      'Data Analytics & Visualisation for Space',
    ],
    leadership: [
      'Team Lead, MarsXplorers (ISRO Robotics Championship 2025)',
      'Mentor, Student Mentorship Program, IIT Indore (Aug 2024-present)',
    ],
    photo: 'TODO: path to profile photo',
  },
  projects: [
    {
      id: 'aeronica',
      title: 'Aeronica',
      role: 'AI/ML & Computer Vision Internship',
      dates: 'May-Jul 2026',
      category: 'Computer vision and deployment',
      intro:
        'Solely built a drone analytics platform for automated irrigation-canal inspection.',
      description:
        'Trained YOLO-OBB and SegFormer models on drone imagery. Developed GPS-aware multi-object tracking (Kalman filter, re-identification) with anomaly detection. Cut inference latency about 3.8x with TensorRT FP16 and deployed via Flask for cloud-based field analysis.',
      measuredResults: '',
      tags: ['YOLO-OBB', 'SegFormer', 'TensorRT FP16', 'Kalman filter', 'Flask'],
      image: '',
      link: '',
    },
    {
      id: 'lunar-crater-detection',
      title: 'Lunar Crater Detection & Classification Pipeline',
      context: 'Satellite Imaging course project',
      dates: 'Feb-May 2026',
      category: 'Satellite imagery',
      intro: 'Automated crater detection on Chandrayaan-2 OHRC imagery.',
      description:
        'YOLOv11s detector reaching 0.635 mAP@50 and 0.407 mAP@50-95 on 128 unseen images. An iterative pseudo-labeling pipeline scaled annotations from 100 to about 850 images with little manual labeling. Crater depth and d/D estimated from imaging metadata and shadow geometry.',
      measuredResults: '',
      tags: ['YOLOv11s', 'Chandrayaan-2 OHRC', 'pseudo-labeling', 'shadow geometry'],
      link: 'TODO: GitHub repo URL',
      image: 'TODO: detection output',
    },
    {
      id: 'sarica',
      title: 'SARICA',
      context: 'Smart India Hackathon proposal',
      dates: 'Sept-Oct 2024',
      category: 'Remote sensing',
      intro: 'SAR-to-optical image translation.',
      description:
        'Built two versions of a model that translates SAR imagery to optical and the reverse, and proposed a variant for live SAR feeds.',
      measuredResults: 'TODO: add metric and dataset',
      tags: ['SAR', 'optical imagery', 'deep learning'],
      link: '',
      image: 'TODO: add project image',
    },
    {
      id: 'marsxplorers-drone',
      title: 'MarsXplorers Drone',
      role: 'Team Lead',
      context: 'ISRO Robotics Championship 2025',
      dates: 'Dec 2024-Jun 2025',
      category: 'Robotics and systems',
      intro:
        'An autonomous drone for Martian terrain, built under Prof. Abhirup Datta and Prof. IA Palani, IIT Indore.',
      description:
        'Led planning and resource inventory, and set up simulation support for testing configuration and software. Built a No-GPS quadcopter with visual navigation and safe-spot recognition. Top 37 nationwide in the qualification round.',
      measuredResults: '',
      tags: ['ArduPilot', 'ROS', 'Gazebo', 'visual navigation'],
      link: '',
      image: 'TODO: add project image',
    },
    {
      id: 'moon-surface-mapper',
      title: 'Moon Surface Mapper',
      context: 'Inter IIT Tech Meet, IIT Bombay',
      dates: 'Dec 2024',
      role: 'TODO: Member vs Navigator',
      category: 'Space data',
      intro: 'Mapping heavy elements on the Moon from XRF data.',
      description:
        'Classified heavy elements from XRF spectra using Gaussian fits on FITS data, and contributed to a lunar map of resource-rich areas.',
      measuredResults: '',
      tags: ['XRF', 'FITS', 'Astropy'],
      link: '',
      image: 'TODO: add project image',
    },
  ],
  moreWork: [
    {
      id: 'irrigation-line-follower',
      title: 'Irrigation Line Follower Robot',
      context: 'Makerspace course project, Feb-Apr 2024',
      description:
        'Designed and simulated circuits (Tina TI), built an IR-sensor line follower, fabricated the PCB in EasyEDA.',
    },
    {
      id: 'celestial-seeker',
      title: 'Celestial Seeker',
      context: 'VSSC internship selection project, Dec 2024',
      description:
        "Processed FITS imagery with Astropy and predicted the Moon's orbit from TLE data in Python.",
    },
  ],
  skills: [
    {
      category: 'Languages',
      items: ['Python', 'C/C++', 'Verilog'],
    },
    {
      category: 'AI / ML and computer vision',
      items: ['PyTorch', 'OpenCV', 'YOLO', 'SegFormer', 'TensorRT', 'scikit-learn'],
    },
    {
      category: 'Space science and remote sensing',
      items: [
        'Astropy',
        'SciPy',
        'FITS processing',
        'SAR/optical imagery',
        'TLE-based prediction',
      ],
    },
    {
      category: 'Robotics and hardware',
      items: ['ROS', 'Gazebo', 'ArduPilot', 'FPGA', 'PCB design (EasyEDA)'],
    },
  ],
  research: {
    entries: [
      {
        id: 'ionospheric-solar-flares',
        title: 'Ionospheric Response to Solar Flares: A Three-Dimensional Investigation',
        context: 'B.Tech Project',
        dates: 'Aug 2026-present',
        supervisors: [
          'Prof. Abhirup Datta (IIT Indore)',
          'Prof. Yasuhide Hobara (UEC, Tokyo)',
        ],
        summary:
          'Part I analyses the F-region response using TEC data. Part II studies the D-region response using VLF signals from the NWC transmitter (19.8 kHz).',
        finding: 'TODO: one-sentence key finding',
      },
    ],
    interests: 'TODO: 1-2 lines on research interests',
  },
  contact: {
    email: 'sse230021007@iiti.ac.in',
    linkedin: 'https://www.linkedin.com/in/dhriti-jha-75bbb9285',
    github: 'TODO: https://github.com/username',
  },
  verifyBeforePublish: [
    'Crater project dates (Feb-April vs Feb-May 2026)',
    '"Top 37" claim and its source',
    'Moon Surface Mapper role (Member vs Navigator)',
    'SARICA metrics and dataset',
    'BTP finding',
  ],
};

