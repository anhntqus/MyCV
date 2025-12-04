import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      name: 'Anh Nguyen',
      title: 'Full Stack Developer',
      contact: 'Contact Information',
      education: 'Education',
      skills: 'Technical Skills',
      experience: 'Professional Experience',
      projects: 'Projects',
      connect: "Let's Connect",
      sendEmail: 'Send Email',
      demo: 'WebApp Demo',
      projectName: 'Project',
      technologies: 'Technologies',
      description: 'Description',
      note: 'Note: This project is currently under development.',
      light_dark_mode: 'Light/Dark Mode',
      link: 'Link',
      location: 'Location',
      home: 'Home',
      language: 'Language',




      section1: 'Introduction',
      section_section1_line_1: 'Hello. My name is Anh Nguyen. I have a foundational background of over a decade in developing enterprise software solutions, primarily using C#.NET, Java, and SQL, which has helped me build a solid system architecture mindset. I am currently focused on expanding my expertise into the modern web development landscape. Through my personal project, IWLink, I have gained considerable proficiency in building user interfaces with ReactJS and developing robust APIs with ASP.NET Core. I am eager for the opportunity to apply this combination of foundational knowledge and updated web skills toward developing stable and highly scalable applications.',

      section2: 'Technical Skills',
      section_section2_line_1: 'Languages & Frameworks: C#.NET, Java, Python, SQL, JavaScript, HTML, CSS, ReactJS, Material UI.',
      section_section2_line_2: 'Databases: SQL Server.',
      section_section2_line_3: 'Tools & Platforms: Visual Studio, VSCode, Cursor, Git, Microsoft Visual SourceSafe.',

      section3: 'Professional Experience',
      section_section3_line_2: 'Associate in Transportation Operations Management',
      section_section3_line_3: 'Coordinated and managed high-volume yard and dock operations, demonstrating strong organizational skills and the ability to thrive under pressure.',
      section_section3_line_4: 'Ensured efficient trailer movements and on-time workflow completion, contributing to improved logistical productivity.',
      section_section3_line_7: 'Software Engineer',
      section_section3_line_8: 'Developed and maintained robust HR and Sales Management software, serving major Japanese clients including Toyota, Kumon, and Denso.',
      section_section3_line_9: 'Spearheaded the full development lifecycle from requirements gathering to deployment, ensuring successful project delivery and client satisfaction.',
      section_section3_line_10: 'Engineered and optimized database systems using SQL Server for high-performance data operations.',
      section_section3_line_13: 'Software Engineer',
      section_section3_line_14: 'Built and deployed mission-critical Accounting and Sales software for enterprise clients, including NYK Line and Castrol.',
      section_section3_line_15: 'Managed the entire software stack, from back-end development to front-end user interface design, ensuring seamless integration and functionality.',

      section4: 'Education',
      section_section4_line_1: 'Central Pennsylvania\'s Community College',
      section_section4_line_2: '• Associate Degree in Web Development & Design (In Progress)',
      section_section4_line_3: '',
      section_section4_line_4: 'Industrial University of Ho Chi Minh City',
      section_section4_line_5: '• Bachelor\'s Degree in Computer Science (2016)',
      section_section4_line_6: '• Associate Degree in Computer Science (2008)',
      section_section4_line_7: '• Associate Degree in Software Technology (2005)',

      section5: 'Project',
      section_section5_line_1: 'HR & Payroll Software: Delivered for Toyota, Kumon, Kubota, Shiseido, Rohto and others.',
      section_section5_line_2: 'Accounting System: Built and deployed for NYK Line Vietnam.',
      section_section5_line_3: 'Sales Management App: Rolled out for Castrol Vietnam operations.',


      section_education_line_1:
        'Associate Degree in Web Development & Design – Central Pennsylvania’s Community College (Present)',
      section_education_line_2:
        'Bachelor’s Degree in Computer Science – Industrial University of Ho Chi Minh City (2016)',
      section_education_line_3:
        'Associate Degree in Computer Science – Industrial University of Ho Chi Minh City (2008)',
      section_education_line_4:
        'Associate Degree in Software Technology – Industrial University of Ho Chi Minh City (2005)',
      section_skills_line_1:
        'Languages & Tools: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        'Collaboration: Effective team player and independent worker',
      section_skills_line_3:
        'Adaptability: Multitasker, works well under pressure',
      section_skills_line_4: 'Execution: Detail-oriented and result-driven',

      section_experience_amazon_2: 'Amazon - Associate in Transportation Operations Management Team',
      section_experience_amazon_2_detail: 'August 2022 – Present',
      section_experience_amazon_2_line_1: 'Coordinated trailer movements and ensured timely workflows.',
      section_experience_amazon_2_line_2: 'Managed yard traffic, communication, and dock operations.',
      section_experience_amazon_2_line_3: 'Operated CMVs efficiently in various logistics operations.',

      section_experience_amazon_1: 'Amazon - Learning Ambassador',
      section_experience_amazon_1_detail: 'November 2020 – August 2022',
      section_experience_amazon_1_line_1: 'Trained and mentored new employees in key warehouse tasks.',
      section_experience_amazon_1_line_2: 'Earned Forklift certification and Learning Ambassador recognition.',


      section_experience_mankichi_1: 'Mankichi Software - Software Engineer',
      section_experience_mankichi_1_detail: 'July 2010 – March 2017',
      section_experience_mankichi_1_line_1: 'Developed HR and Sales Management software for Japanese firms.',
      section_experience_mankichi_1_line_2: 'Used Visual Studio, SQL Server, Android Studio in development.',
      section_experience_mankichi_1_line_3: 'Managed clients and ensured successful project delivery.',

      section_experience_hqsoft_1: 'HQSoft - Software Engineer',
      section_experience_hqsoft_1_detail: 'May 2007 – July 2010',
      section_experience_hqsoft_1_line_1: 'Built Accounting and Sales software for major clients like NYK Line, Castrol.',
      section_experience_hqsoft_1_line_2: 'Handled SQL Server integration and deployment.',

      section_project_line_1: 'HR & Payroll Software: Delivered for Toyota, Kumon, Kubota, Shiseido, Rohto and others.',
      section_project_line_2: 'Accounting System: Built and deployed for NYK Line Vietnam.',
      section_project_line_3: 'Sales Management App: Rolled out for Castrol Vietnam operations.',

      section_connect_line_1: 'If you are interested in collaboration or hiring, feel free to reach out!',
      section_connect_yourmessage: 'Your message',

      section_demoApp_line_1: 'Building an enterprise-grade HR, Timekeeping, and Payroll management system',
      section_demoApp_line_2: 'Architecture includes modular front-end (React + MUI) and scalable backend API (.NET 8)',
      section_demoApp_line_3: 'Uses Stored Procedures for high-performance database operations',

    },
  },
  vi: {
    translation: {
      "name": "Anh Nguyen",
      "title": "Lập Trình Viên Full Stack",
      "contact": "Thông Tin Liên Hệ",
      "education": "Học Vấn",
      "skills": "Kỹ Năng Kỹ Thuật",
      "experience": "Kinh Nghiệm Chuyên Môn",
      "projects": "Dự Án",
      "connect": "Hãy Kết Nối",
      "sendEmail": "Gửi Email",
      "demo": "Demo Ứng Dụng Web",
      "projectName": "Dự Án",
      "technologies": "Công Nghệ",
      "description": "Mô Tả",
      "note": "Lưu ý: Dự án này hiện đang được phát triển.",
      "light_dark_mode": "Chế Độ Sáng/Tối",
      "link": "Đường Dẫn",
      "location": "Địa Điểm",
      "home": "Trang Chủ",
      "language": "Ngôn Ngữ",
      "section1": "Giới Thiệu",
      "section_section1_line_1": "Xin chào. Tên tôi là Anh Nguyen. Tôi có nền tảng hơn một thập kỷ trong việc phát triển các giải pháp phần mềm cho doanh nghiệp, chủ yếu sử dụng C#.NET, Java và SQL, điều này đã giúp tôi xây dựng được tư duy kiến trúc hệ thống vững chắc. Hiện tại, tôi đang tập trung mở rộng chuyên môn vào lĩnh vực phát triển web hiện đại. Thông qua dự án cá nhân của mình, IWLink, tôi đã đạt được trình độ thành thạo đáng kể trong việc xây dựng giao diện người dùng với ReactJS và phát triển API mạnh mẽ với ASP.NET Core. Tôi mong muốn có cơ hội áp dụng sự kết hợp giữa kiến thức nền tảng và các kỹ năng web cập nhật này để phát triển các ứng dụng ổn định và có khả năng mở rộng cao.",
      "section2": "Kỹ Năng Kỹ Thuật",
      "section_section2_line_1": "Ngôn Ngữ & Framework: C#.NET, Java, Python, SQL, JavaScript, HTML, CSS, ReactJS, Material UI.",
      "section_section2_line_2": "Cơ Sở Dữ Liệu: SQL Server.",
      "section_section2_line_3": "Công Cụ & Nền Tảng: Visual Studio, VSCode, Cursor, Git, Microsoft Visual SourceSafe.",
      "section3": "Kinh Nghiệm Chuyên Môn",
      "section_section3_line_2": "Cộng Tác Viên Quản Lý Vận Hành Giao Thông Vận Tải",
      "section_section3_line_3": "Phối hợp và quản lý các hoạt động bãi xe và bến bốc dỡ có khối lượng lớn, thể hiện kỹ năng tổ chức mạnh mẽ và khả năng làm việc hiệu quả dưới áp lực.",
      "section_section3_line_4": "Đảm bảo việc di chuyển rơ-moóc hiệu quả và hoàn thành quy trình công việc đúng hạn, góp phần cải thiện năng suất hậu cần.",
      "section_section3_line_7": "Kỹ Sư Phần Mềm",
      "section_section3_line_8": "Phát triển và duy trì phần mềm Quản lý Nhân sự và Bán hàng mạnh mẽ, phục vụ các khách hàng lớn của Nhật Bản bao gồm Toyota, Kumon và Denso.",
      "section_section3_line_9": "Đảm nhận toàn bộ vòng đời phát triển từ thu thập yêu cầu đến triển khai, đảm bảo dự án được bàn giao thành công và sự hài lòng của khách hàng.",
      "section_section3_line_10": "Thiết kế và tối ưu hóa hệ thống cơ sở dữ liệu sử dụng SQL Server cho các hoạt động dữ liệu hiệu suất cao.",
      "section_section3_line_13": "Kỹ Sư Phần Mềm",
      "section_section3_line_14": "Xây dựng và triển khai phần mềm Kế toán và Bán hàng quan trọng cho các khách hàng doanh nghiệp, bao gồm NYK Line và Castrol.",
      "section_section3_line_15": "Quản lý toàn bộ stack phần mềm, từ phát triển back-end đến thiết kế giao diện người dùng front-end, đảm bảo tích hợp và chức năng liền mạch.",
      "section4": "Học Vấn",
      "section_section4_line_1": "Trường Cao đẳng Cộng đồng Central Pennsylvania",
      "section_section4_line_2": "• Bằng Cao đẳng Phát triển & Thiết kế Web (Đang theo học)",
      "section_section4_line_3": "",
      "section_section4_line_4": "Trường Đại học Công nghiệp Thành phố Hồ Chí Minh",
      "section_section4_line_5": "• Bằng Cử nhân Khoa học Máy tính (2016)",
      "section_section4_line_6": "• Bằng Cao đẳng Khoa học Máy tính (2008)",
      "section_section4_line_7": "• Bằng Cao đẳng Công nghệ Phần mềm (2005)",
      "section5": "Dự Án",
      "section_section5_line_1": "Phần mềm Nhân sự & Tiền lương: Đã cung cấp cho Toyota, Kumon, Kubota, Shiseido, Rohto và các công ty khác.",
      "section_section5_line_2": "Hệ thống Kế toán: Đã xây dựng và triển khai cho NYK Line Việt Nam.",
      "section_section5_line_3": "Ứng dụng Quản lý Bán hàng: Đã triển khai cho các hoạt động của Castrol Việt Nam.",
      "section_education_line_1": "Bằng Cao đẳng Phát triển & Thiết kế Web – Trường Cao đẳng Cộng đồng Central Pennsylvania (Hiện tại)",
      "section_education_line_2": "Bằng Cử nhân Khoa học Máy tính – Trường Đại học Công nghiệp Thành phố Hồ Chí Minh (2016)",
      "section_education_line_3": "Bằng Cao đẳng Khoa học Máy tính – Trường Đại học Công nghiệp Thành phố Hồ Chí Minh (2008)",
      "section_education_line_4": "Bằng Cao đẳng Công nghệ Phần mềm – Trường Đại học Công nghiệp Thành phố Hồ Chí Minh (2005)",
      "section_skills_line_1": "Ngôn Ngữ & Công Cụ: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript",
      "section_skills_line_2": "Làm Việc Nhóm: Là người chơi nhóm hiệu quả và người làm việc độc lập",
      "section_skills_line_3": "Khả Năng Thích Ứng: Có khả năng đa nhiệm, làm việc tốt dưới áp lực",
      "section_skills_line_4": "Khả Năng Thực Thi: Định hướng chi tiết và hướng đến kết quả",
      "section_experience_amazon_2": "Amazon - Cộng Tác Viên trong Nhóm Quản Lý Vận Hành Giao Thông Vận Tải",
      "section_experience_amazon_2_detail": "Tháng 8 năm 2022 – Hiện tại",
      "section_experience_amazon_2_line_1": "Phối hợp di chuyển rơ-moóc và đảm bảo quy trình công việc kịp thời.",
      "section_experience_amazon_2_line_2": "Quản lý giao thông bãi xe, liên lạc và vận hành bến bốc dỡ.",
      "section_experience_amazon_2_line_3": "Vận hành CMV hiệu quả trong các hoạt động hậu cần khác nhau.",
      "section_experience_amazon_1": "Amazon - Đại Sứ Học Tập (Learning Ambassador)",
      "section_experience_amazon_1_detail": "Tháng 11 năm 2020 – Tháng 8 năm 2022",
      "section_experience_amazon_1_line_1": "Đào tạo và cố vấn cho nhân viên mới về các nhiệm vụ kho hàng chính.",
      "section_experience_amazon_1_line_2": "Đạt chứng chỉ Lái xe Nâng và được công nhận là Đại sứ Học tập (Learning Ambassador).",
      "section_experience_mankichi_1": "Mankichi Software - Kỹ Sư Phần Mềm",
      "section_experience_mankichi_1_detail": "Tháng 7 năm 2010 – Tháng 3 năm 2017",
      "section_experience_mankichi_1_line_1": "Phát triển phần mềm Quản lý Nhân sự và Bán hàng cho các công ty Nhật Bản.",
      "section_experience_mankichi_1_line_2": "Sử dụng Visual Studio, SQL Server, Android Studio trong phát triển.",
      "section_experience_mankichi_1_line_3": "Quản lý khách hàng và đảm bảo bàn giao dự án thành công.",
      "section_experience_hqsoft_1": "HQSoft - Kỹ Sư Phần Mềm",
      "section_experience_hqsoft_1_detail": "Tháng 5 năm 2007 – Tháng 7 năm 2010",
      "section_experience_hqsoft_1_line_1": "Xây dựng phần mềm Kế toán và Bán hàng cho các khách hàng lớn như NYK Line, Castrol.",
      "section_experience_hqsoft_1_line_2": "Xử lý tích hợp và triển khai SQL Server.",
      "section_project_line_1": "Phần mềm Nhân sự & Tiền lương: Đã cung cấp cho Toyota, Kumon, Kubota, Shiseido, Rohto và các công ty khác.",
      "section_project_line_2": "Hệ thống Kế toán: Đã xây dựng và triển khai cho NYK Line Việt Nam.",
      "section_project_line_3": "Ứng dụng Quản lý Bán hàng: Đã triển khai cho các hoạt động của Castrol Việt Nam.",
      "section_connect_line_1": "Nếu bạn quan tâm đến việc hợp tác hoặc tuyển dụng, đừng ngần ngại liên hệ!",
      "section_connect_yourmessage": "Tin nhắn của bạn",
      "section_demoApp_line_1": "Xây dựng một hệ thống quản lý Nhân sự, Chấm công và Tiền lương cấp doanh nghiệp",
      "section_demoApp_line_2": "Kiến trúc bao gồm giao diện người dùng mô-đun (React + MUI) và API backend có khả năng mở rộng (.NET 8)",
      "section_demoApp_line_3": "Sử dụng Stored Procedures cho các hoạt động cơ sở dữ liệu hiệu suất cao"
    },
  },
  ja: {
    translation: {
      name: 'アン・グエン',
      title: 'フルスタック開発者',
      contact: '連絡先情報',
      education: '学歴',
      skills: '技術スキル',
      experience: '職務経験',
      projects: 'プロジェクト',
      connect: 'つながりましょう',
      sendEmail: 'メールを送信',
      demo: 'ウェブアプリデモ',
      projectName: 'プロジェクト',
      technologies: 'テクノロジー',
      description: '説明',
      note: '注: このプロジェクトは現在開発中です。',
      light_dark_mode: 'ライト/ダークモード',
      link: 'リンク',
      location: '場所',
      home: 'ホーム',
      language: '言語',
      section_education_line_1:
        'セントラルペンシルバニアコミュニティカレッジ',
      section_education_line_2:
        '• ウェブ開発＆デザイン準学士号 (在学中)',
      section_education_line_3:
        '',
      section_education_line_4:
        'ホーチミン市工業大学',
      section_education_line_5:
        '• コンピューターサイエンス学士号 (2016年)',
      section_education_line_6:
        '• コンピューターサイエンス準学士号 (2008年)',
      section_education_line_7:
        '• ソフトウェアテクノロジー準学士号 (2005年)',


    },
  },
  es: {
    translation: {
      name: 'Anh Nguyen',
      title: 'Desarrollador Full Stack',
      contact: 'Información de Contacto',
      education: 'Educación',
      skills: 'Habilidades Técnicas',
      experience: 'Experiencia Profesional',
      projects: 'Proyectos',
      connect: 'Conectemos',
      sendEmail: 'Enviar correo electrónico',
      demo: 'Demo de Aplicación Web',
      projectName: 'Proyecto',
      technologies: 'Tecnologías',
      description: 'Descripción',
      note: 'Nota: Este proyecto se encuentra actualmente en desarrollo.',
      light_dark_mode: 'Modo Claro/Oscuro',
      link: 'Enlace',
      location: 'Ubicación',
      home: 'Inicio',
      language: 'Idioma',
      section_education_line_1:
        'Central Pennsylvania\'s Community College',
      section_education_line_2:
        '• Grado Asociado en Desarrollo y Diseño Web (En Progreso)',
      section_education_line_3:
        '',
      section_education_line_4:
        'Universidad Industrial de la Ciudad Ho Chi Minh',
      section_education_line_5:
        '• Licenciatura en Ciencias de la Computación (2016)',
      section_education_line_6:
        '• Grado Asociado en Ciencias de la Computación (2008)',
      section_education_line_7:
        '• Grado Asociado en Tecnología de Software (2005)',


    },
  },
  fr: {
    translation: {
      name: 'Anh Nguyen',
      title: 'Développeur Full Stack',
      contact: 'Coordonnées',
      education: 'Éducation',
      skills: 'Compétences Techniques',
      experience: 'Expérience Professionnelle',
      projects: 'Projets',
      connect: 'Connectons-nous',
      sendEmail: 'Envoyer un e-mail',
      demo: 'Démo Application Web',
      projectName: 'Projet',
      technologies: 'Technologies',
      description: 'Description',
      note: 'Note: Ce projet est actuellement en cours de développement.',
      light_dark_mode: 'Mode Clair/Sombre',
      link: 'Lien',
      location: 'Emplacement',
      home: 'Accueil',
      language: 'Langue',
      section_education_line_1:
        'Central Pennsylvania\'s Community College',
      section_education_line_2:
        '• Diplôme d\'associé en développement et conception web (En cours)',
      section_education_line_3:
        '',
      section_education_line_4:
        'Université Industrielle de Hô Chi Minh-Ville',
      section_education_line_5:
        '• Licence en informatique (2016)',
      section_education_line_6:
        '• Diplôme d\'associé en informatique (2008)',
      section_education_line_7:
        '• Diplôme d\'associé en technologie logicielle (2005)',


    },
  },

  ko: {
    translation: {
      name: '안 응우옌',
      title: '풀 스택 개발자',
      contact: '연락처 정보',
      education: '학력',
      skills: '기술 스킬',
      experience: '전문 경력',
      projects: '프로젝트',
      connect: '연결하기',
      sendEmail: '이메일 보내기',
      demo: '웹 앱 데모',
      projectName: '프로젝트',
      technologies: '기술',
      description: '설명',
      note: '참고: 이 프로젝트는 현재 개발 중입니다.',
      light_dark_mode: '라이트/다크 모드',
      link: '링크',
      location: '위치',
      home: '홈',
      language: '언어',
      section_education_line_1:
        'Central Pennsylvania Community College',
      section_education_line_2:
        '• 웹 개발 및 디자인 준학사 학위 (재학 중)',
      section_education_line_3:
        '',
      section_education_line_4:
        '호치민 시 산업 대학교',
      section_education_line_5:
        '• 컴퓨터 과학 학사 학위 (2016년)',
      section_education_line_6:
        '• 컴퓨터 과학 준학사 학위 (2008년)',
      section_education_line_7:
        '• 소프트웨어 기술 준학사 학위 (2005년)',


    },
  },

  zh: {
    translation: {
      name: '阮氏英',
      title: '全栈开发人员',
      contact: '联系方式',
      education: '教育背景',
      skills: '技术技能',
      experience: '专业经验',
      projects: '项目',
      connect: '联系我们',
      sendEmail: '发送电子邮件',
      demo: 'Web应用演示',
      projectName: '项目',
      technologies: '技术',
      description: '描述',
      note: '注意：此项目目前正在开发中。',
      light_dark_mode: '亮/暗模式',
      link: '链接',
      location: '地点',
      home: '首页',
      language: '语言',
      section_education_line_1:
        '宾夕法尼亚中部社区学院',
      section_education_line_2:
        '• 网页开发与设计副学士学位 (在读)',
      section_education_line_3:
        '',
      section_education_line_4:
        '胡志明市工业大学',
      section_education_line_5:
        '• 计算机科学学士学位 (2016年)',
      section_education_line_6:
        '• 计算机科学副学士学位 (2008年)',
      section_education_line_7:
        '• 软件技术副学士学位 (2005年)',


    },
  },

  hi: {
    translation: {
      name: 'एन्ह गुयेन',
      title: 'फुल स्टैक डेवलपर',
      contact: 'संपर्क जानकारी',
      education: 'शिक्षा',
      skills: 'तकनीकी कौशल',
      experience: 'पेशेवर अनुभव',
      projects: 'परियोजनाएं',
      connect: 'आइए जुड़ें',
      sendEmail: 'ईमेल भेजें',
      demo: 'वेब ऐप डेमो',
      projectName: 'परियोजना',
      technologies: 'प्रौद्योगिकी',
      description: 'विवरण',
      note: 'नोट: यह परियोजना वर्तमान में विकास के अधीन है।',
      light_dark_mode: 'लाइट/डार्क मोड',
      link: 'लिंक',
      location: 'स्थान',
      home: 'होम',
      language: 'भाषा',
      section_education_line_1:
        'सेंट्रल पेंसिल्वेनिया कम्युनिटी कॉलेज',
      section_education_line_2:
        '• वेब डेवलपमेंट और डिज़ाइन में एसोसिएट डिग्री (प्रगति में)',
      section_education_line_3:
        '',
      section_education_line_4:
        'हो ची मिन्ह सिटी औद्योगिक विश्वविद्यालय',
      section_education_line_5:
        '• कंप्यूटर विज्ञान में स्नातक की डिग्री (2016)',
      section_education_line_6:
        '• कंप्यूटर विज्ञान में एसोसिएट डिग्री (2008)',
      section_education_line_7:
        '• सॉफ्टवेयर टेक्नोलॉजी में एसोसिएट डिग्री (2005)',


    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
