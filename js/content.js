/* ==========================================================================
   CONTENT — the only file you need to edit to personalise the site.
   Each section below is labelled. Keep the commas and quotes, and
   leave a field as '' to hide it (the site never shows a broken link).
   ========================================================================== */
(function () {
  'use strict';

  window.PORTFOLIO_CONTENT = {

    /* ======================================================================
       SITE
       closing = the line shown above the footer.
       ====================================================================== */
    site: { closing: 'Design with clarity. Development with purpose.' },

    /* ======================================================================
       PROFILE (hero, About and contact)
       bio = one string per paragraph.
       photo / resumeUrl = a file path or a full link.
       ====================================================================== */
    profile: {
      name: 'Carlos Benedict Blanco',
      title: 'Graphic Designer & Web Developer',
      roles: ['Graphic Designer', 'Web Developer', 'Web Designer', 'UI/UX Designer'],
      intro: 'I’m Carlos Benedict Blanco, an Information Systems student at Mapúa Malayan Colleges ' +
        'Mindanao, Web Designer/Developer, and Graphic Designer passionate about blending ' +
        'creativity and technology to create meaningful digital experiences.',
      bio: [
        'I am Carlos Benedict Blanco, an Information Systems student at Mapúa Malayan Colleges ' +
          'Mindanao and a creative individual with a passion for turning ideas into meaningful ' +
          'visual and digital experiences. My journey into creativity and technology began in Grade ' +
          '7, driven by an early enthusiasm for computers and curiosity about what could be created ' +
          'with them. During that time, I started exploring graphic design and learning how to ' +
          'code, gradually developing an interest in understanding how code works, reading and ' +
          'interpreting it, and discovering how technology can bring ideas to life. What began as ' +
          'simple curiosity eventually grew into a lasting passion that continues to shape my ' +
          'creative and technical pursuits.',
        'As an Information Systems student, I bring together creativity and technology, applying ' +
          'both perspectives to design and development. I am particularly drawn to the balance ' +
          'between simplicity, depth, and visual storytelling, believing that effective designs are ' +
          'not necessarily the most complex, but those that communicate with intention. I enjoy ' +
          'exploring different creative disciplines, particularly 3D art and minimalist design, ' +
          'while experimenting with forms, dimensions, and digital experiences. Through continuous ' +
          'learning and experimentation, I strive to refine my skills and develop a creative ' +
          'approach that bridges aesthetics and functionality. Ultimately, I aspire to create work ' +
          'that is thoughtful, distinctive, and meaningful.'
      ],
      location: 'Davao City, Philippines',
      email: 'carlosbenedictblanco@gmail.com',
      photo: 'assets/me.jpg',
      resumeUrl: 'https://drive.google.com/file/d/1gPyfSSGoMM3-f_-ByTICI1CO6F1qQnOP/view?usp=sharing'
    },

    /* ======================================================================
       GREETINGS (rotating word in the hero)
       ====================================================================== */
    greetings: [
      { text: 'Hello', lang: 'English' },
      { text: 'Hola', lang: 'Spanish' },
      { text: 'Bonjour', lang: 'French' },
      { text: 'Ciao', lang: 'Italian' },
      { text: 'こんにちは', lang: 'Japanese · Konnichiwa' },
      { text: '你好', lang: 'Chinese · Nǐ hǎo' },
      { text: 'Kamusta', lang: 'Filipino' },
      { text: 'Mabuhay', lang: 'Filipino' }
    ],

    /* ======================================================================
       TECH STACK (floating logos and the scrolling bar)
       icon must be a key in js/tech-icons.js, for example:
       html5, css, javascript, typescript, react, node, next, tailwind, python,
       figma, git, photoshop, illustrator, rust, csharp, cplusplus, canva.
       Leave icon out to show a plain text tile.
       ====================================================================== */
    techStack: [
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'next' },
      { name: 'TypeScript', icon: 'typescript' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Figma', icon: 'figma' },
      { name: 'Photoshop', icon: 'photoshop' },
      { name: 'Illustrator', icon: 'illustrator' },
      { name: 'Node.js', icon: 'node' },
      { name: 'HTML', icon: 'html5' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'Git', icon: 'git' },
      { name: 'Python', icon: 'python' },
      { name: 'Rust', icon: 'rust' },
      { name: 'C#', icon: 'csharp' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'Canva', icon: 'canva' }
    ],

    /* ======================================================================
       SOCIAL LINKS
       icon = logo to show (linkedin or facebook).
       ====================================================================== */
    socials: [
      {
        label: 'LinkedIn',
        url: 'https://www.linkedin.com/in/carlos-benedict-blanco-b802182b8/',
        icon: 'linkedin'
      },
      {
        label: 'Facebook',
        url: 'https://www.facebook.com/profile.php?id=61584933262722',
        icon: 'facebook'
      }
    ],

    /* ======================================================================
       SKILLS (one card per group)
       ====================================================================== */
    skills: [
      {
        group: 'Web Development',
        icon: 'code',
        items: ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js']
      },
      {
        group: 'UI/UX Design',
        icon: 'pen',
        items: ['Wireframing', 'Prototyping', 'Figma', 'Visual Research']
      },
      {
        group: 'Graphic Design',
        icon: 'palette',
        items: ['Photoshop', 'Illustrator', 'Canva', 'Adobe Dimension', 'Figma']
      },
      {
        group: 'Programming',
        icon: 'terminal',
        items: ['Python', 'JavaScript', 'Rust', 'C++', 'C#']
      },
      {
        group: 'Tools & Technologies',
        icon: 'tool',
        items: ['Git', 'AWS']
      }
    ],

    /* ======================================================================
       WORK / ORGANIZATION EXPERIENCE (newest first)
       ====================================================================== */
    experience: [
      {
        org: 'College of Engineering and Architecture (CEA)',
        logo: 'assets/logos/CEA.png',
        role: 'Student Assistant',
        period: '31 Jan 2025 - 16 July 2026',
        summary: 'Provided administrative and clerical support to the College of Engineering and ' +
          'Architecture, assisting professors and department personnel with daily academic and ' +
          'office operations. Helped manage documents, organize records, prepare administrative ' +
          'materials, and facilitate departmental tasks while developing strong organizational, ' +
          'communication, and coordination skills.',
        responsibilities: [
          'Administrative and Clerical Support',
          'Faculty and Professor Assistance',
          'Document Preparation and Management',
          'Records Organization and Filing',
          'Departmental Coordination',
          'Office Operations and Administrative Support'
        ],
        achievements: [
          'Provided consistent administrative support to professors and department personnel',
          'Assisted in managing academic documents, records, and office files',
          'Supported the preparation and organization of departmental materials',
          'Contributed to the smooth and efficient daily operations of the department'
        ]
      },
      {
        org: 'Land Transportation Franchising and Regulatory Board',
        logo: 'assets/logos/LTFRB.png',
        role: 'IT Intern',
        period: '15 Aug 2026 - 13 Nov 2026',
        summary: 'Completed an IT internship at LTFRB Davao, gaining practical experience in web ' +
          'development, data management, and government operations. Collaborated with government ' +
          'personnel while developing technical, communication, and teamwork skills.',
        responsibilities: [
          'Frontend Web Development',
          'System Design and Enhancement',
          'Data Encoding and Management',
          'Data Cleaning and Validation',
          'Government Records Management',
          'Team Collaboration and Communication'
        ],
        achievements: [
          'Contributed to the development of the Inspection Record System',
          'Led frontend development tasks for the Verification Update module',
          'Supported the digitization and organization of government records',
          'Gained hands-on experience in government IT operations and public service'
        ]
      },
      {
        org: 'Information Systems Student Association',
        logo: 'assets/logos/ISSA.png',
        role: 'Creative Head',
        period: '11 Feb 2026 - 13 Oct 2026',
        summary: 'Led the creative team of the Information Systems Student Association, overseeing design ' +
          'projects, coordinating creative efforts, and ensuring consistent visual branding across ' +
          'events, campaigns, and organizational activities',
        responsibilities: [
          'Creative Direction',
          'Team Leadership',
          'Innovation and Ideation',
          'Project Management',
          'Collaboration and Communication',
          'Content Development, and Design Execution'
        ],
        achievements: [
          'Designed the official ISSA logo',
          'Led the team in shaping the organization’s vision and branding',
          'Established the ISSA organization',
          'Successfully launched an AWS workshop',
          'Organized and conducted an AWS workshop hosted by ISSA.'
        ]
      },
      {
        org: 'DurianPy',
        logo: 'assets/logos/durianpy.png',
        role: 'Creative/Web Designer',
        period: '25 Feb 2025 – 20 Dec 2025',
        summary: 'Served as a volunteer creative at DurianPy, designing social media graphics and ' +
          'promotional materials while assisting in websitedesign and development to strengthen the ' +
          'organizations digital presence.',
        responsibilities: [
          'Graphic Design and Visual Content',
          'Web Design and Development',
          'Collaboration and Communication',
          'Branding and Identity',
          'Innovation and Creativity'
        ],
        achievements: [
          'Successfully designed social media graphics and promotional meterials that enhanced ' +
            'DurianPys online presence and engagement.',
          'Contributed to the design and development of the DurianPy website, improving user ' +
            'experience and visual appeal.'
        ]
      },
      {
        org: 'Computer Students Society',
        logo: 'assets/logos/CSS.png',
        role: 'Creative Head',
        period: '08 Oct 2024 - 20 Aug 2025',
        summary: 'Served as Creative Head of the Computing Student Society, leading creative initiatives, ' +
          'overseeing visual content production,and managing graphic design materials to strengthen ' +
          'the organizations branding and communications.',
        responsibilities: [
          'Creative Direction',
          'Team Leadership',
          'Innovation and Ideation',
          'Project Management',
          'Collaboration and Communication',
          'Content Development, and Design Execution'
        ],
        achievements: [
          'Successfully led the creative team in producing visually compelling content for the ' +
            'Computing Student Society, enhancing the organizations branding and communication ' +
            'efforts.',
          'Implemented innovative design strategies that improved the overall visual identity of ' +
            'the Computing Student Society.'
        ]
      },
      {
        org: 'PyCon PH',
        logo: 'assets/logos/pyconf.png',
        role: 'Creatives',
        period: '05 Sep 2024 - 24 Aug 2025',
        summary: 'Served as a volunteer creative, producing graphic designs and visual content for events, ' +
          'promotional materials, and organizational initiatives while supporting creative ' +
          'communication and branding efforts.',
        responsibilities: [
          'Graphic Design and Visual Content',
          'Collaboration and Communication',
          'Branding and Identity',
          'Innovation and Creativity'
        ],
        achievements: [
          'Successfully created visually appealing graphic designs and visual content that enhanced ' +
            'the overall branding and communication efforts of PyCon PH.',
          'Contributed to the development of promotional materials that effectively communicated ' +
            'event information and attracted a wider audience.'
        ]
      },
      {
        org: 'Association of proactive innovators (API)',
        logo: 'assets/logos/API.png',
        role: 'Creatives',
        period: '11 Jun 2024 - 08 Oct 2024',
        summary: 'Served as a member of the Creative Committee of the Association of Proactive Innovators ' +
          '(API), contributing graphic designs and visual materials for organizational events, ' +
          'activities, and promotions.',
        responsibilities: [
          'Graphic Design and Visual Content',
          'Collaboration and Communication',
          'Branding and Identity',
          'Innovation and Creativity'
        ],
        achievements: [
          'Successfully contributed to the creation of visually appealing graphic designs and ' +
            'visual materials that enhanced the overall branding and communication efforts of the ' +
            'Association of Proactive Innovators (API).',
          'Assisted in the development of promotional materials that effectively communicated event ' +
            'information and attracted a wider audience.',
          'Participated in the API team to assist tech support for the organization, ensuring ' +
            'smooth operations and effective communication within the team.'
        ]
      }
    ],

    /* ======================================================================
       CERTIFICATES (each folder opens a window of certificates)
       id = short name with no spaces, description = one line shown on the folder.
       thumb = image in assets/certs/, verifyUrl = optional credential link.
       ====================================================================== */
    certificates: [
      {
        id: 'aws',
        name: 'Amazon Web Services',
        description: 'Training badges from AWS Academy in cloud architecture, cloud foundations and generative AI.',
        items: [
          {
            title: 'AWS Academy Graduate - Cloud Architecting - Training Badge',
            issuer: 'Amazon Web Services Training and Certification',
            date: 'October 26, 2025',
            thumb: 'assets/certs/aws-cloud-architecting.png',
            verifyUrl: 'https://www.credly.com/badges/6d793530-70b4-40f8-a619-cf8dc3f94553/public_url'
          },
          {
            title: 'AWS Academy Graduate - Cloud Foundations - Training Badge',
            issuer: 'Amazon Web Services Training and Certification',
            date: 'June 19, 2025',
            thumb: 'assets/certs/aws-cloud-foundations.png',
            verifyUrl: 'https://www.credly.com/badges/f9583b30-77b6-47a9-84b2-768a8c0038c3/public_url'
          },
          {
            title: 'AWS Academy Graduate - Generative AI Foundations - Training Badge',
            issuer: 'Amazon Web Services Training and Certification',
            date: 'February 18, 2026',
            thumb: 'assets/certs/aws-generative-ai-foundations.png',
            verifyUrl: 'https://www.credly.com/badges/b8a68af2-e091-45c8-bf06-5c1c8cee134f/public_url'
          }
        ]
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity Certificate',
        description: 'Cisco Networking Academy certificate covering the fundamentals of cybersecurity.',
        items: [
          {
            title: 'Introduction to Cybersecurity',
            issuer: 'CISCO',
            date: 'March 02, 2026',
            thumb: 'assets/certs/cybersecurity-introduction.png',
            verifyUrl: 'https://www.credly.com/badges/7312cab5-fc54-486f-a8cc-920a50d4a72b/public_url'
          }
        ]
      },
      {
        id: 'iot',
        name: 'Introduction to IoT',
        description: 'Cisco Networking Academy certificate on connected devices, sensors and the Internet of Things.',
        items: [
          {
            title: 'Introduction to IoT',
            issuer: 'CISCO',
            date: 'March 02, 2026',
            thumb: 'assets/certs/introduction-to-iot.png',
            verifyUrl: 'https://www.credly.com/badges/7c4d9538-e258-448a-867f-19451ab94742/public_url'
          }
        ]
      },
      {
        id: 'coursera',
        name: 'Coursera Certificates',
        description: 'Courses in project management, UX design, innovation, networking and enterprise architecture.',
        items: [
          {
            title: 'Foundations of Project Management',
            issuer: 'Coursera',
            date: 'September 28, 2025',
            thumb: 'assets/certs/coursera-project-management.png',
            verifyUrl: 'https://coursera.org/share/6d92738de13707e0c19219f1f287186b'
          },
          {
            title: 'TOGAF 10 Foundation',
            issuer: 'Coursera',
            date: 'December 21, 2026',
            thumb: 'assets/certs/coursera-togaf-10-foundation.png',
            verifyUrl: 'https://coursera.org/share/f7d0d41b8a6e6476e4910e4530ef7054'
          },
          {
            title: 'Introduction to User Experience Design',
            issuer: 'Coursera',
            date: 'May 21, 2026',
            thumb: 'assets/certs/coursera-introduction-to-user-experience-design.png',
            verifyUrl: 'https://coursera.org/share/6e34229a5f1340b921810b28cde61333'
          },
          {
            title: 'Input and Interaction',
            issuer: 'Coursera',
            date: 'May 3, 2026',
            thumb: 'assets/certs/coursera-input-and-interaction.png',
            verifyUrl: 'https://coursera.org/share/de57dc99ebc8cfc1df9f945ae43e0a16'
          },
          {
            title: 'Introduction to Networking and Storage',
            issuer: 'Coursera',
            date: 'November 12, 2025',
            thumb: 'assets/certs/coursera-introduction-to-networking-and-storage.png',
            verifyUrl: 'https://coursera.org/share/d6661b9cca695f63b8196ebbb1a9de57'
          },
          {
            title: 'Innovation Management',
            issuer: 'Coursera',
            date: 'October 29, 2025',
            thumb: 'assets/certs/coursera-innovation-management.png',
            verifyUrl: 'https://coursera.org/share/fc6297a3b9a5ec1e0fbe402082f19f57'
          },
          {
            title: 'Business Analysis & Process Management',
            issuer: 'Coursera',
            date: 'October 25, 2025',
            thumb: 'assets/certs/coursera-business-analysis-and-process-management.png',
            verifyUrl: 'https://coursera.org/share/dbc7c4675d36ec838e792fee1e1199d5'
          },
          {
            title: 'Computing, Ethics, and Society Foundations',
            issuer: 'Coursera',
            date: 'October 20, 2025',
            thumb: 'assets/certs/coursera-computing-ethics-and-society-foundations.png',
            verifyUrl: 'https://coursera.org/share/81affb82c82e3eba5eedc84bea7bf363'
          },
          {
            title: 'Project Initiation: Starting a Successful Project',
            issuer: 'Coursera',
            date: 'September 29, 2025',
            thumb: 'assets/certs/coursera-project-initiation-starting-a-successful-project.png',
            verifyUrl: 'https://coursera.org/share/868f75f05c62d547dd974d2e7dd6d004'
          }
        ]
      },
      {
        id: 'photoshop',
        name: 'Adobe Photoshop',
        description: 'LinkedIn Learning certificate in Photoshop essentials for editing and design.',
        items: [
          {
            title: 'Photoshop 2022 Essential Training',
            issuer: 'LinkedIn Learning',
            date: 'Dec 04, 2024',
            thumb: 'assets/certs/adobe-photoshop-2022-essential-training.png',
            verifyUrl: 'https://www.linkedin.com/learning/certificates/21d3642cdd12de9a83f61daf8ec7872ab0dfc84ed8f46fdae5dae98c011509fb?trk=share_certificate'
          }
        ]
      },
      {
        id: 'research',
        name: 'Research Paper Acceptance',
        description:
          'Acceptance notices for our paper on integrating Design Science Research and Agile methodology ' +
          'for enrollment system development, accepted at CCCIS 2026 and ICSIE 2027.',
        items: [
          {
            title: 'CCCIS 2026: Notification of Acceptance',
            issuer: 'International Conference on Computer Communication and Information Systems (CCCIS 2026)',
            date: 'Melaka, Malaysia · September 25-27, 2026',
            thumb: 'assets/certs/cccis-2026-notification-of-acceptance.png',
            pdf: 'assets/certs/cccis-2026-notification-of-acceptance.pdf',
            verifyUrl: 'https://www.cccis.org/'
          },
          {
            title: 'ICSIE 2027: Notification of Acceptance',
            issuer: 'International Conference on Software and Information Engineering (ICSIE 2027)',
            date: 'Tokyo, Japan · January 15-17, 2027',
            thumb: 'assets/certs/icsie-2027-notification-of-acceptance.png',
            pdf: 'assets/certs/icsie-2027-notification-of-acceptance.pdf',
            verifyUrl: 'https://www.icsie.org/index.html'
          }
        ]
      }
    ],

    /* ======================================================================
       BADGES (the two featured badge cards)
       ====================================================================== */
    badges: [
      {
        id: 'microsoft',
        title: 'Microsoft Badge',
        issuer: 'Microsoft',
        image: 'assets/badges/microsoft.png',
        verifyUrl: 'https://www.credly.com/badges/c9fbc569-7970-4ef9-aec9-bb1d379b61d4/public_url'
      },
      {
        id: 'genai',
        title: 'Generative AI Practitioner Badge',
        issuer: 'Amazon Web Services Training and Certification',
        image: 'assets/badges/AWS.png',
        verifyUrl: 'https://www.credly.com/badges/b8a68af2-e091-45c8-bf06-5c1c8cee134f/public_url'
      }
    ],

    /* ======================================================================
       PROJECT FILTERS (main categories and their sub-categories)
       ====================================================================== */
    projectCategories: [
      {
        id: 'graphic',
        label: 'Graphic Design',
        subs: [
          'Branding & Visual Identity',
          'Social Media Graphics',
          'Posters & Publications',
          'Marketing Materials',
          'Creative Campaigns'
        ]
      },
      {
        id: 'web',
        label: 'Website Development',
        subs: ['Personal Websites', 'Web Applications', 'UI/UX Projects', 'Academic Projects', 'Other Development Projects']
      }
    ],

    /* ======================================================================
       PROJECTS
       thumb = the design image (the card automatically uses a light copy from assets/thumbs/, see tools/build-thumbs.py).
       pages = optional list of { src, label } for designs with several images (brochure spreads, infographic sections...).
       repo / live / figma = optional links (leave out to hide).
       Tags: tools first, then format, purpose and style (for example: Figma, Poster, Event Promotion).
       ====================================================================== */
    projects: [
      /* ---- Graphic Design ---- */
      {
        category: 'graphic',
        sub: 'Branding & Visual Identity',
        title: 'ISSA ACQUAINTANCE PARTY',
        description: 'A Wild West-inspired visual identity for the ISSA Acquaintance Party, bringing the ' +
          'spirit of the frontier to life through western-inspired typography, rustic elements, and ' +
          'cowboy aesthetics.',
        tags: ['Adobe Photoshop', 'Adobe Illustrator', 'Poster', 'Event Promotion', 'Western Theme'],
        thumb: 'assets/poster/issa-acquaintance-party-thumb.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'Minds in Motion (Information Systems)',
        description: 'A bold 3D-typography poster for Minds in Motion 2025, spotlighting the Information ' +
          'Systems program with the rallying line “Code. Connect. Conquer.”',
        tags: ['Adobe Dimension', 'Adobe Illustrator', 'Poster', 'Event Promotion', '3D Typography'],
        thumb: 'assets/poster/MIM.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'Minds in Motion (Computer Science)',
        description: 'A clean, airy poster for the Computer Science track of Minds in Motion 2025, built ' +
          'around a keyboard floating in soap bubbles for a playful, modern feel.',
        tags: ['Adobe Dimension', 'Adobe Illustrator', 'Adobe Photoshop', 'Poster', 'Event Promotion'],
        thumb: 'assets/poster/MIM(CS).png'
      },
      {
        category: 'graphic',
        sub: 'Social Media Graphics',
        title: 'CCIS: GENERAL ASSEMBLY 2024',
        description: 'A vibrant illustrated announcement for the CCIS General Assembly 2024, showing students ' +
          'in motion against a futuristic campus skyline.',
        tags: ['Canva', 'Adobe Illustrator', 'Social Media', 'Announcement', 'Illustration'],
        thumb: 'assets/poster/CCIS-General-Assembly-2024.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'CCIS Week: Love between the lines',
        description: 'A playful, code-inspired heart made of wireframe lines for CCIS Week 2025, blending ' +
          'romance and programming under the theme “Love Between the Lines.”',
        tags: ['Adobe Illustrator', 'Figma', 'Social Media', 'Event Promotion', 'Pixel Typography'],
        thumb: 'assets/poster/CCIS-Week-Love-between-the-lines.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'CCIS Week: Love between the lines (Draft)',
        description: 'An early concept for CCIS Week 2025 featuring a glowing stage and spotlights, exploring ' +
          'a dramatic, showbiz take on the “Love Between the Lines” theme.',
        tags: ['Canva', 'Adobe Photoshop', 'Social Media', 'Concept Draft', 'Event Promotion'],
        thumb: 'assets/poster/CCIS-Week-Love-between-the-lines-draft.png'
      },
      {
        category: 'graphic',
        sub: 'Social Media Graphics',
        title: 'DurainPy: She Builds with Python',
        description: 'A bright, scrapbook-style speaker announcement for DurianPy’s “She Builds with Python” ' +
          'event, celebrating women in tech with a warm, welcoming look.',
        tags: ['Figma', 'Adobe Illustrator', 'Social Media', 'Speaker Announcement', 'Community Event'],
        thumb: 'assets/poster/DurainPy-She-Builds-with-Python.png',
        figma: 'https://www.figma.com/design/0oBsZ0Ot1CukSzXIu4fhAo/DurianPy---March-meetup?node-id=0-1&t=DVG2mRsCa93m1e1Z-1'
      },
      {
        category: 'graphic',
        sub: 'Social Media Graphics',
        title: 'CCIS 2024: General Assembly',
        description: 'A sleek widescreen banner for the CCIS General Assembly 2024, using a bright futuristic ' +
          'scene to set the tone for the event’s theme of innovation.',
        tags: ['Canva', 'Banner', 'Announcement', 'Event Promotion', 'Futuristic'],
        thumb: 'assets/poster/CCIS-2024-General-Assembly.png'
      },
      {
        category: 'graphic',
        sub: 'Posters & Publications',
        title: 'CEA: Engage',
        description: 'A cinematic environmental-awareness poster for CEA Engage’s tree planting drive, pairing ' +
          'a lush tree-on-globe visual with a clear call to climate action.',
        tags: ['Canva', 'Poster', 'Awareness Campaign', 'Photo Manipulation'],
        thumb: 'assets/poster/CEA-Engage.png'
      },
      {
        category: 'graphic',
        sub: 'Social Media Graphics',
        title: 'CCIS: Foundation Week',
        description: 'A festive, color-rich design for CCIS Foundation Week, drawing on traditional patterns ' +
          'and banners to capture the energy of the celebration.',
        tags: ['Adobe Illustrator', 'Social Media', 'Event Promotion', 'Festive Theme'],
        thumb: 'assets/poster/CCIS-Foundation-Week.png'
      },
      {
        category: 'graphic',
        sub: 'Social Media Graphics',
        title: 'API: Hack the system',
        description: 'A neon, terminal-style banner promoting an offensive security and ethical hacking ' +
          'session, designed to feel immediately technical and high-energy.',
        tags: ['Canva', 'Banner', 'Event Promotion', 'Cybersecurity', 'Neon Glow'],
        thumb: 'assets/poster/API-Hack-the-system.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'API Shirt Design',
        description: 'A striking shirt design for the Association of Proactive Innovators, combining a bold ' +
          'portrait with layered “Innovators” typography and a retro-futuristic palette.',
        tags: ['Adobe Illustrator', 'Adobe Photoshop', 'Apparel', 'Merchandise', 'Typography'],
        thumb: 'assets/poster/API-Shirt-Design.png'
      },
      {
        category: 'graphic',
        sub: 'Branding & Visual Identity',
        title: 'Association of proactive innovators PFP',
        description: 'A glowing circular profile picture for the Association of Proactive Innovators’ C++ Lab, ' +
          'built around a circuit-brain emblem and a digital-age theme.',
        tags: ['Canva', 'Profile Picture', 'Branding', 'Neon Glow'],
        thumb: 'assets/poster/Association-of-proactive-innovators-PFP.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'PyConf Shirt Design',
        description: 'A retro wireframe shirt design for PyConf Mini Davao 2024, pairing a warped grid map of ' +
          'Mindanao with bold, playful lettering in purple and yellow.',
        tags: ['Canva', 'Apparel', 'Merchandise', 'Event Promotion', 'Retro Grid'],
        thumb: 'assets/poster/PyConf-Shirt-Design.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'CCIS Shirt Design',
        description: 'A bold, glitch-inspired shirt design for the Computer Student Society, with ' +
          'neon-gradient lettering that gives the organization a confident, high-tech identity.',
        tags: ['Adobe Illustrator', 'Adobe Photoshop', 'Apparel', 'Merchandise', 'Branding'],
        thumb: 'assets/poster/CCIS-Shirt-Design.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'Passion Project',
        description: 'A personal product-photography style piece featuring a strawberry frappuccino with ' +
          'dynamic splashes and floating fruit for a fresh, eye-catching look.',
        tags: ['Adobe Photoshop', 'Product Ad', 'Photo Manipulation', 'Personal Project'],
        thumb: 'assets/poster/Passion-Project.png'
      },
      {
        category: 'graphic',
        sub: 'Posters & Publications',
        title: 'Passion Project 2',
        description: 'A personal magazine-style cover on medical biotechnology, mixing glowing bubbles, hands ' +
          'and capsules into a vivid, futuristic editorial layout.',
        tags: ['Adobe Illustrator', 'Canva', 'Magazine Cover', 'Editorial Layout', 'Personal Project'],
        thumb: 'assets/poster/Passion-Project-2.png'
      },
      {
        category: 'graphic',
        sub: 'Branding & Visual Identity',
        title: 'ISSA: Logo',
        description: 'A crest-style logo for the Information Systems Student Association, combining a ' +
          'circuit-board shield with the tagline “Shaping Future of Information Systems.”',
        tags: ['Canva', 'Adobe Illustrator', 'Logo Design', 'Branding', 'Emblem'],
        thumb: 'assets/poster/ISSA-Logo.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'DurianPy 2025: Theme Explanation',
        description: 'An explainer slide for PyCon Davao 2025, unpacking the theme “Panaghiusa” (unity) with a ' +
          'friendly layout rooted in Davao’s local landmarks.',
        tags: ['Figma', 'Adobe Illustrator', 'Social Media', 'Event Promotion', 'Explainer Graphic'],
        thumb: 'assets/poster/DurianPy-2025-Panaghiusa.png'
      },
      {
        category: 'graphic',
        sub: 'Creative Campaigns',
        title: 'DurianPy 2025: Introduction',
        description: 'An introduction slide for PyCon Davao 2025 that pairs a Mount Apo-inspired landscape ' +
          'with a Python mascot and a clear two-day program overview.',
        tags: ['Figma', 'Adobe Illustrator', 'Social Media', 'Event Promotion', 'Illustration'],
        thumb: 'assets/poster/DurianPy-2025-Introduction.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'PyCon Davao 2025 Merch',
        description: 'A coordinated merch set for PyCon Davao 2025 “Panaghiusa”: a T-shirt, lanyard and ' +
          'participant wristbands that carry one warm, pattern-rich identity from badge to ' +
          'wardrobe.',
        tags: ['Figma', 'Adobe Illustrator', 'Merchandise', 'Branding', 'Event Promotion'],
        thumb: 'assets/merch/Pycon-Davao-Merch-2025-T-Shirt-Design.png',
        pages: [
          { src: 'assets/merch/Pycon-Davao-Merch-2025-T-Shirt-Design.png', label: 'T-shirt' },
          { src: 'assets/merch/Pycon-Davao-Merch-2025-Lanyard-Design.png', label: 'Lanyard' },
          {
            src: 'assets/merch/Pycon-Davao-Merch-2025-Wristband-Design.png',
            label: 'Wristbands'
          }
        ],
        figma: 'https://www.figma.com/design/IgjiRP1ZqZurmVD8Mz0sgW/Pycon-Davao---Merch-2025?node-id=1-10160&t=I12FblBEf6BCCpgA-1'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'ISSA Program Fair: Flyer Design',
        description: 'A bright, print-ready flyer introducing Information Systems at Mapúa Malayan Colleges ' +
          'Mindanao, with circular photo frames, a plain-language definition of the program and a ' +
          'QR code to learn more.',
        tags: ['Figma', 'Adobe Illustrator', 'Flyer', 'Marketing Collateral', 'Event Promotion'],
        thumb: 'assets/merch/ISSA-Program-Fair-Flyer-Design.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'ISSA Program Fair: Flyer Design 2026',
        description: 'A bold blue flyer for the ISSA Program Fair 2026, pairing hexagon photo frames with the ' +
          'tagline “Innovate, Analyze, Transform” and a QR code that invites students to join.',
        tags: ['Figma', 'Adobe Illustrator', 'Flyer', 'Marketing Collateral', 'Event Promotion'],
        thumb: 'assets/merch/ISSA-Program-Fair-Flyer-Design-2026.png'
      },
      {
        category: 'graphic',
        sub: 'Marketing Materials',
        title: 'ISSA Program Fair: Brochure 2026',
        description: 'A tri-fold brochure for the ISSA Program Fair 2026 that walks prospective students ' +
          'through what Information Systems is, why study it and where it leads, in a bold red and ' +
          'navy layout with real student photos.',
        tags: ['Figma', 'Adobe Illustrator', 'Brochure', 'Marketing Collateral', 'Print Design'],
        thumb: 'assets/merch/ISSA-Program-Fair-Brochure-2026.png',
        pages: [
          { src: 'assets/merch/ISSA-Program-Fair-Brochure-2026.png', label: 'Mockup' },
          { src: 'assets/merch/3 Outside spread.png', label: 'Outside spread' },
          { src: 'assets/merch/2 Inside spread.png', label: 'Inside spread' }
        ]
      },
      {
        category: 'graphic',
        sub: 'Posters & Publications',
        title: 'Greek Civilizations Infographic',
        description: 'A richly illustrated infographic on ancient Greece, from the four types of government to ' +
          'the three architectural orders, set on parchment tones with classical motifs.',
        tags: ['Figma', 'Adobe Illustrator', 'Infographic', 'Education', 'Illustration'],
        thumb: 'assets/merch/Inforgraphics.png',
        pages: [
          { src: 'assets/merch/Inforgraphics.png', label: 'Front' },
          { src: 'assets/merch/BACK INFOG.png', label: 'Back' },
          { src: 'assets/merch/credit infog.png', label: 'Credits' }
        ]
      },

      /* ---- Website Development ---- */
      {
        category: 'web',
        sub: 'Personal Websites',
        title: 'HLC: Enrollment System',
        description: 'The system was developed using HTML, CSS, and JavaScript for the frontend, Node.js with ' +
          'the Express framework for the backend, and MySQL for the database. It was deployed on an ' +
          'AWS EC2 instance running Ubuntu, with Nginx as the web server and PM2 as the process ' +
          'manager.',
        tags: ['Vanilla HTML', 'CSS', 'JavaScript', 'Node.js with Express', 'MySQL', 'Nginx', 'PM2', 'AWS EC2'],
        thumb: 'assets/websites/hlc-enrollment-system.png',
        repo: 'https://github.com/cblb4/K-10-Enrollement-System.git',
        live: 'https://heartworks-enrollment.duckdns.org/auth.html'
      },
      {
        category: 'web',
        sub: 'Web Applications',
        title: 'LTFRB System',
        description: 'Frontend UI/UX design for an internal records management and IRS system, a joint project ' +
          'of the LTFRB and DOTr, built on Django with HTMX and an SQL database for local ' +
          'deployment. Due to confidentiality and data privacy requirements, the live system is not ' +
          'public, so only the UI/UX design is shown here.',
        tags: ['Django', 'HTMX', 'CSS', 'SQL', 'UI/UX Design'],
        thumb: 'assets/websites/ltfrb-system.png',
        figma: 'https://www.figma.com/design/oeLM1Xjx9d2zPnMKN3MOG3/Frontend-Design?node-id=383-2257&t=0OuLLIDtzEU8aPYq-1'
      },
      {
        category: 'web',
        sub: 'UI/UX Projects',
        title: 'AFC: POS',
        description: 'This website is a point-of-sale (POS) system for AFC Rescue Traders that brings the ' +
          'business daily sales operations into one platform. It allows staff to manage products, ' +
          'record customer orders, and maintain customer information, while a central dashboard ' +
          'provides a searchable overview of business activity. The system was built with HTML, ' +
          'CSS, and JavaScript for the frontend, PHP for the backend, and MySQL for the database.',
        tags: ['Vanilla HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL'],
        thumb: 'assets/websites/afc-pos.png',
        repo: 'https://github.com/cblb4/AFC---Rescue-Traders.git'
      },
      {
        category: 'web',
        sub: 'Academic Projects',
        title: 'Cafe Management System',
        description: 'This desktop application is a café management and point-of-sale (POS) system for Don ' +
          'Macchiatos that brings product, staff, and order management into one platform. ' +
          'Administrators can manage products and user accounts and view a dashboard showing the ' +
          'total number of cashiers, todays income, and total income. Cashiers can select menu ' +
          'items, process orders and payments, and generate receipts. The system was built with C# ' +
          'and Windows Forms on .NET Framework 4.8, with Microsoft SQL Server as the database.',
        tags: ['C#', '.NET Framework 4.8', 'Windows Forms', 'Microsoft SQL Server'],
        thumb: 'assets/websites/cafe-management-system.png',
        repo: 'https://github.com/cblb4/cafemanage.git'
      },
      {
        category: 'web',
        sub: 'Other Development Projects',
        title: 'DurianPy: Website',
        description: 'This project is a website design for DurianPy, the Python user group in Davao City. It ' +
          'gives the community a central place to promote events, welcome new members, and connect ' +
          'with speakers, venue hosts, and sponsors. The design covers the landing, About Us, Code ' +
          'of Conduct, Events, Sponsors, Host a Meetup, Give a Talk, and Contact pages, with mobile ' +
          'layouts for several of them. It uses a dark green and yellow theme inspired by the ' +
          'durian, supported by a design system of colors, gradients, typography, and reusable ' +
          'components. The interface was designed entirely in Figma.',
        tags: ['Figma', 'UI/UX design', 'Website Design', 'Community Website', 'Design System'],
        thumb: 'assets/websites/durianpy-website.png',
        figma: 'https://www.figma.com/design/WsnOfLCNdQH7NBuAntGsTA/DurianPy---Website--Draft-?node-id=288-791&t=8XALKaaxg0EWof8v-1'
      },
      {
        category: 'web',
        sub: 'UI/UX Projects',
        title: 'PyCon Davao 2025: Landing Page',
        description:
          'A landing page design for PyCon Davao 2025, Mindanao’s largest Python summit. The hero pairs the ' +
          'snake-and-durian PyCon wordmark with Mount Apo and the Davao durian monument, with a clear ' +
          'headline, a friendly mascot, and an early-bird tickets button, all in a warm purple and orange ' +
          'palette that makes the event feel local and welcoming.',
        tags: ['Figma', 'UI/UX Design', 'Landing Page', 'Event Website', 'Community Event'],
        thumb: 'assets/websites/pycon-davao-2025-landing-page.png',
        figma: ''   // paste the Figma link between the quotes
      }
    ],

    /* ======================================================================
       EDUCATION (newest first)
       ====================================================================== */
    education: [
      {
        school: 'Mapua Malayan Colleges Mindanao',
        logo: 'assets/logos/mapua-logo.png',
        program: 'Bachelor of Science in Information Systems',
        years: '2023 - Graduating: May 2027',
        achievements: ['To be announced']
      },
      {
        school: 'Mapua Malayan Colleges Mindanao',
        logo: 'assets/logos/mapua-logo.png',
        program: 'Accountancy, Business, and Management (ABM)',
        years: 'Graduated: June 2023',
        achievements: ['High Honors']
      },
      {
        school: 'San Pedro Colleges Mindanao',
        logo: 'assets/logos/san-pedro-logo.png',
        program: 'Junior High School',
        years: 'Graduated: July 2022',
        achievements: ['High Honors']
      },
      {
        school: 'Heartworks Learning Center',
        logo: 'assets/logos/heartworks-logo.png',
        program: 'Elementary - Grade 6',
        achievements: ['With Honors']
      }
    ],
  };
})();
