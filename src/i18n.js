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
      name: 'Nguyen Anh',
      title: 'Lập trình viên Full Stack',
      contact: 'Thông tin liên hệ',
      education: 'Học vấn',
      skills: 'Kỹ năng kỹ thuật',
      experience: 'Kinh nghiệm làm việc',
      projects: 'Dự án',
      connect: 'Kết nối với tôi',
      sendEmail: 'Gửi Email',
      demo: 'Demo ứng dụng Web',
      projectName: 'Dự án',
      technologies: 'Công nghệ',
      description: 'Mô tả',
      note: 'Lưu ý: Dự án này đang trong quá trình phát triển.',
      light_dark_mode: 'Chế Độ Sáng/Tối',
      link: 'Liên kết',
      location: 'Vị trí',
      home: 'Trang chủ',
      language: 'Ngôn ngữ',
      section_education_line_1:
        'Lập Trình & Thiết Kế Web (Cao Đẳng) – Central Pennsylvania’s Community College (Đang học)',
      section_education_line_2:
        'Khoa Học Máy Tính (Đại Học) – Đại Học Công Nghiệp Thành Phố Hồ Chính Minh (2016)',
      section_education_line_3:
        'Khoa Học Máy Tính (Cao Đẳng) – Đại Học Công Nghiệp Thành Phố Hồ Chính Minh (2008)',
      section_education_line_4:
        'Công Nghệ Phần Mềm (Cao Đẳng) – Đại Học Công Nghiệp Thành Phố Hồ Chính Minh (2005)',
      section_skills_line_1:
        'Ngôn ngữ lập trình: SQL, C#.NET, Java, JavaScript, Python, HTML, CSS, Material UI',
      section_skills_line_2:
        'Hợp tác: Làm việc nhóm hiệu quả và có khả năng làm việc độc lập',
      section_skills_line_3:
        'Khả năng thích ứng: Có thể làm nhiều việc cùng lúc, làm việc tốt dưới áp lực',
      section_skills_line_4:
        'Thực thi: Định hướng chi tiết và theo đuổi kết quả',
      section_experience_amazon_2: "Amazon - Nhân viên nhóm quản lý vận hành vận tải",
      section_experience_amazon_2_detail: "Tháng 8 năm 2022 – Hiện tại",
      section_experience_amazon_2_line_1: "Phối hợp các hoạt động di chuyển xe kéo và đảm bảo quy trình làm việc đúng thời hạn.",
      section_experience_amazon_2_line_2: "Quản lý lưu lượng sân bãi, liên lạc và các hoạt động tại cầu cảng.",
      section_experience_amazon_2_line_3: "Vận hành CMV hiệu quả trong các hoạt động logistics khác nhau.",

      section_experience_amazon_1: "Amazon - Đại sứ học tập",
      section_experience_amazon_1_detail: "Tháng 11 năm 2020 – Tháng 8 năm 2022",
      section_experience_amazon_1_line_1: "Đào tạo và hướng dẫn nhân viên mới về các nhiệm vụ kho hàng chính.",
      section_experience_amazon_1_line_2: "Đạt chứng nhận vận hành xe nâng và được công nhận là Đại sứ học tập.",

      section_experience_mankichi_1: "Mankichi Software - Kỹ sư phần mềm",
      section_experience_mankichi_1_detail: "Tháng 7 năm 2010 – Tháng 3 năm 2017",
      section_experience_mankichi_1_line_1: "Phát triển phần mềm quản lý nhân sự và bán hàng cho các công ty Nhật Bản.",
      section_experience_mankichi_1_line_2: "Sử dụng Visual Studio, SQL Server, Android Studio trong phát triển.",
      section_experience_mankichi_1_line_3: "Quản lý khách hàng và đảm bảo giao dự án thành công.",

      section_experience_hqsoft_1: "HQSoft - Kỹ sư phần mềm",
      section_experience_hqsoft_1_detail: "Tháng 5 năm 2007 – Tháng 7 năm 2010",
      section_experience_hqsoft_1_line_1: "Xây dựng phần mềm kế toán và bán hàng cho các khách hàng lớn như NYK Line, Castrol.",
      section_experience_hqsoft_1_line_2: "Xử lý tích hợp và triển khai SQL Server.",

      section_project_line_1: "Phần mềm HR & Tiền lương: Đã triển khai cho Toyota, Kumon, Kubota, Shiseido, Rohto và các công ty khác.",
      section_project_line_2: "Hệ thống kế toán: Đã xây dựng và triển khai cho NYK Line Việt Nam.",
      section_project_line_3: "Ứng dụng quản lý bán hàng: Đã triển khai cho các hoạt động của Castrol Việt Nam.",

      section_connect_line_1: "Nếu bạn quan tâm đến việc hợp tác hoặc tuyển dụng, đừng ngần ngại liên hệ nhé!",
      section_connect_yourmessage: "Tin nhắn của bạn",

      section_demoApp_line_1: "Xây dựng hệ thống quản lý Nhân sự, Chấm công và Tiền lương cấp doanh nghiệp",
      section_demoApp_line_2: "Kiến trúc bao gồm giao diện người dùng mô-đun (React + MUI) và API backend có khả năng mở rộng (.NET 8)",
      section_demoApp_line_3: "Sử dụng Stored Procedures cho các thao tác cơ sở dữ liệu hiệu suất cao",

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
        'ウェブ開発＆デザイン準学士号 – セントラルペンシルバニアコミュニティカレッジ (在学中)',
      section_education_line_2:
        'コンピューターサイエンス学士号 – ホーチミン市工業大学 (2016年)',
      section_education_line_3:
        'コンピューターサイエンス準学士号 – ホーチミン市工業大学 (2008年)',
      section_education_line_4:
        'ソフトウェアテクノロジー準学士号 – ホーチミン市工業大学 (2005年)',
      section_skills_line_1:
        '言語＆ツール: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        '協力: 効果的なチームプレーヤーであり、独立して作業できる',
      section_skills_line_3:
        '適応性: マルチタスクができ、プレッシャーの下でもうまく機能する',
      section_skills_line_4: '実行: 細部にこだわり、結果重視',

      section_experience_amazon_2: 'Amazon - 輸送業務管理チーム アソシエイト',
      section_experience_amazon_2_detail: '2022年8月 – 現在',
      section_experience_amazon_2_line_1: 'トレーラーの移動を調整し、タイムリーなワークフローを確保しました。',
      section_experience_amazon_2_line_2: 'ヤードの交通、通信、ドックの運用を管理しました。',
      section_experience_amazon_2_line_3: '様々なロジスティクス業務でCMVを効率的に運用しました。',

      section_experience_amazon_1: 'Amazon - ラーニングアンバサダー',
      section_experience_amazon_1_detail: '2020年11月 – 2022年8月',
      section_experience_amazon_1_line_1: '新しい従業員を主要な倉庫業務で訓練し、指導しました。',
      section_experience_amazon_1_line_2: 'フォークリフトの資格を取得し、ラーニングアンバサダーとして認定されました。',

      section_experience_mankichi_1: 'Mankichi Software - ソフトウェアエンジニア',
      section_experience_mankichi_1_detail: '2010年7月 – 2017年3月',
      section_experience_mankichi_1_line_1: '日本の企業向けに人事および販売管理ソフトウェアを開発しました。',
      section_experience_mankichi_1_line_2: '開発にVisual Studio、SQL Server、Android Studioを使用しました。',
      section_experience_mankichi_1_line_3: 'クライアントを管理し、プロジェクトの成功的な納品を確実にしました。',

      section_experience_hqsoft_1: 'HQSoft - ソフトウェアエンジニア',
      section_experience_hqsoft_1_detail: '2007年5月 – 2010年7月',
      section_experience_hqsoft_1_line_1: 'NYK Line、Castrolなどの主要顧客向けに会計および販売ソフトウェアを構築しました。',
      section_experience_hqsoft_1_line_2: 'SQL Serverの統合と展開を担当しました。',

      section_project_line_1: 'HR＆給与計算ソフトウェア: トヨタ、公文、クボタ、資生堂、ロートなどに提供。',
      section_project_line_2: '会計システム: NYKラインベトナム向けに構築および展開。',
      section_project_line_3: '販売管理アプリ: キャストロールベトナムの運用向けに展開。',

      section_connect_line_1: '共同作業や雇用にご興味がありましたら、お気軽にお問い合わせください！',
      section_connect_yourmessage: 'メッセージ',

      section_demoApp_line_1: 'エンタープライズ級のHR、勤怠管理、給与計算システムを構築中',
      section_demoApp_line_2: 'アーキテクチャにはモジュール式のフロントエンド（React + MUI）とスケーラブルなバックエンドAPI（.NET 8）が含まれる',
      section_demoApp_line_3: '高性能データベース操作にはストアドプロシージャを使用',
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
        'Grado Asociado en Desarrollo y Diseño Web – Central Pennsylvania’s Community College (Actual)',
      section_education_line_2:
        'Licenciatura en Ciencias de la Computación – Universidad Industrial de la Ciudad Ho Chi Minh (2016)',
      section_education_line_3:
        'Grado Asociado en Ciencias de la Computación – Universidad Industrial de la Ciudad Ho Chi Minh (2008)',
      section_education_line_4:
        'Grado Asociado en Tecnología de Software – Universidad Industrial de la Ciudad Ho Chi Minh (2005)',
      section_skills_line_1:
        'Lenguajes y Herramientas: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        'Colaboración: Jugador de equipo eficaz y trabajador independiente',
      section_skills_line_3:
        'Adaptabilidad: Multitarea, trabaja bien bajo presión',
      section_skills_line_4: 'Ejecución: Orientado al detalle y a los resultados',

      section_experience_amazon_2: 'Amazon - Asociado en el Equipo de Gestión de Operaciones de Transporte',
      section_experience_amazon_2_detail: 'Agosto 2022 – Presente',
      section_experience_amazon_2_line_1: 'Coordinación de movimientos de remolques y garantía de flujos de trabajo puntuales.',
      section_experience_amazon_2_line_2: 'Gestión del tráfico de patio, comunicación y operaciones de muelle.',
      section_experience_amazon_2_line_3: 'Operación eficiente de vehículos comerciales en diversas operaciones logísticas.',

      section_experience_amazon_1: 'Amazon - Embajador de Aprendizaje',
      section_experience_amazon_1_detail: 'Noviembre 2020 – Agosto 2022',
      section_experience_amazon_1_line_1: 'Capacitación y mentoría de nuevos empleados en tareas clave de almacén.',
      section_experience_amazon_1_line_2: 'Obtención de la certificación de montacargas y reconocimiento como Embajador de Aprendizaje.',

      section_experience_mankichi_1: 'Mankichi Software - Ingeniero de Software',
      section_experience_mankichi_1_detail: 'Julio 2010 – Marzo 2017',
      "section_experience_mankichi_1_line_1": "Desarrollo de software de gestión de RRHH y Ventas para empresas japonesas.",
      "section_experience_mankichi_1_line_2": "Uso de Visual Studio, SQL Server, Android Studio en el desarrollo.",
      "section_experience_mankichi_1_line_3": "Gestión de clientes y garantía de entrega exitosa de proyectos.",

      section_experience_hqsoft_1: 'HQSoft - Ingeniero de Software',
      section_experience_hqsoft_1_detail: 'Mayo 2007 – Julio 2010',
      "section_experience_hqsoft_1_line_1": "Construcción de software de Contabilidad y Ventas para clientes importantes como NYK Line, Castrol.",
      "section_experience_hqsoft_1_line_2": "Manejo de la integración y despliegue de SQL Server.",

      section_project_line_1: 'Software de RRHH y Nómina: Entregado para Toyota, Kumon, Kubota, Shiseido, Rohto y otros.',
      section_project_line_2: 'Sistema de Contabilidad: Construido y desplegado para NYK Line Vietnam.',
      section_project_line_3: 'Aplicación de Gestión de Ventas: Lanzada para operaciones de Castrol Vietnam.',

      section_connect_line_1: 'Si estás interesado en colaborar o contratar, ¡no dudes en contactarme!',
      section_connect_yourmessage: 'Tu mensaje',

      section_demoApp_line_1: 'Construyendo un sistema de gestión de RRHH, Control de Tiempo y Nómina de nivel empresarial',
      section_demoApp_line_2: 'La arquitectura incluye un front-end modular (React + MUI) y una API de backend escalable (.NET 8)',
      section_demoApp_line_3: 'Utiliza procedimientos almacenados para operaciones de base de datos de alto rendimiento',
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
        'Diplôme d\'associé en développement et conception web – Central Pennsylvania’s Community College (Actuel)',
      section_education_line_2:
        'Licence en informatique – Université Industrielle de Hô Chi Minh-Ville (2016)',
      section_education_line_3:
        'Diplôme d\'associé en informatique – Université Industrielle de Hô Chi Minh-Ville (2008)',
      section_education_line_4:
        'Diplôme d\'associé en technologie logicielle – Université Industrielle de Hô Chi Minh-Ville (2005)',
      section_skills_line_1:
        'Langages et Outils: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        'Collaboration: Esprit d\'équipe efficace et travailleur indépendant',
      section_skills_line_3:
        'Adaptabilité: Polyvalent, travaille bien sous pression',
      section_skills_line_4: 'Exécution: Soucieux du détail et axé sur les résultats',

      section_experience_amazon_2: 'Amazon - Associé au sein de l\'équipe de gestion des opérations de transport',
      section_experience_amazon_2_detail: 'Août 2022 – Actuel',
      section_experience_amazon_2_line_1: 'Coordination des mouvements de remorques et garantie de flux de travail en temps opportun.',
      section_experience_amazon_2_line_2: 'Gestion du trafic de la cour, de la communication et des opérations de quai.',
      section_experience_amazon_2_line_3: 'Utilisation efficace des véhicules utilitaires dans diverses opérations logistiques.',

      section_experience_amazon_1: 'Amazon - Ambassadeur d\'apprentissage',
      section_experience_amazon_1_detail: 'Novembre 2020 – Août 2022',
      section_experience_amazon_1_line_1: 'Formation et mentorat de nouveaux employés sur les tâches clés de l\'entrepôt.',
      section_experience_amazon_1_line_2: 'Obtention de la certification de cariste et reconnaissance en tant qu\'ambassadeur d\'apprentissage.',

      section_experience_mankichi_1: 'Mankichi Software - Ingénieur Logiciel',
      section_experience_mankichi_1_detail: 'Juillet 2010 – Mars 2017',
      "section_experience_mankichi_1_line_1": "Développement de logiciels de gestion RH et ventes pour des entreprises japonaises.",
      "section_experience_mankichi_1_line_2": "Utilisation de Visual Studio, SQL Server, Android Studio dans le développement.",
      "section_experience_mankichi_1_line_3": "Gestion des clients et garantie de la livraison réussie des projets.",

      section_experience_hqsoft_1: 'HQSoft - Ingénieur Logiciel',
      section_experience_hqsoft_1_detail: 'Mai 2007 – Juillet 2010',
      "section_experience_hqsoft_1_line_1": "Conception de logiciels de comptabilité et de ventes pour des clients majeurs comme NYK Line, Castrol.",
      "section_experience_hqsoft_1_line_2": "Prise en charge de l'intégration et du déploiement de SQL Server.",

      section_project_line_1: 'Logiciel RH et Paie: Livré pour Toyota, Kumon, Kubota, Shiseido, Rohto et d\'autres.',
      section_project_line_2: 'Système de Comptabilité: Construit et déployé pour NYK Line Vietnam.',
      section_project_line_3: 'Application de Gestion des Ventes: Déployée pour les opérations de Castrol Vietnam.',

      section_connect_line_1: 'Si vous êtes intéressé par une collaboration ou un emploi, n\'hésitez pas à me contacter !',
      section_connect_yourmessage: 'Votre message',

      section_demoApp_line_1: 'Construction d\'un système de gestion RH, de pointage et de paie de qualité entreprise',
      section_demoApp_line_2: 'L\'architecture comprend un front-end modulaire (React + MUI) et une API backend évolutive (.NET 8)',
      section_demoApp_line_3: 'Utilise des procédures stockées pour des opérations de base de données haute performance',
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
        '웹 개발 및 디자인 준학사 학위 – Central Pennsylvania Community College (재학 중)',
      section_education_line_2:
        '컴퓨터 과학 학사 학위 – 호치민 시 산업 대학교 (2016년)',
      section_education_line_3:
        '컴퓨터 과학 준학사 학위 – 호치민 시 산업 대학교 (2008년)',
      section_education_line_4:
        '소프트웨어 기술 준학사 학위 – 호치민 시 산업 대학교 (2005년)',
      section_skills_line_1:
        '언어 및 도구: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        '협업: 효과적인 팀 플레이어이자 독립적인 작업자',
      section_skills_line_3:
        '적응성: 멀티태스커, 압박감 속에서도 잘 작동',
      section_skills_line_4: '실행: 세부 지향적이고 결과 중심적',

      section_experience_amazon_2: '아마존 - 운송 운영 관리 팀 어소시에이트',
      section_experience_amazon_2_detail: '2022년 8월 – 현재',
      section_experience_amazon_2_line_1: '트레일러 이동을 조율하고 적시 워크플로우를 보장했습니다.',
      section_experience_amazon_2_line_2: '야드 교통, 통신 및 도크 운영을 관리했습니다.',
      section_experience_amazon_2_line_3: '다양한 물류 운영에서 CMV를 효율적으로 운영했습니다.',

      section_experience_amazon_1: '아마존 - 러닝 앰버서더',
      section_experience_amazon_1_detail: '2020년 11월 – 2022년 8월',
      section_experience_amazon_1_line_1: '새로운 직원을 주요 창고 업무에 대해 교육하고 멘토링했습니다.',
      section_experience_amazon_1_line_2: '지게차 자격증을 취득하고 러닝 앰버서더로 인정받았습니다.',

      section_experience_mankichi_1: '만키치 소프트웨어 - 소프트웨어 엔지니어',
      section_experience_mankichi_1_detail: '2010년 7월 – 2017년 3월',
      "section_experience_mankichi_1_line_1": "일본 기업을 위한 HR 및 판매 관리 소프트웨어를 개발했습니다.",
      "section_experience_mankichi_1_line_2": "개발에 Visual Studio, SQL Server, Android Studio를 사용했습니다.",
      "section_experience_mankichi_1_line_3": "클라이언트를 관리하고 프로젝트의 성공적인 납품을 보장했습니다.",

      section_experience_hqsoft_1: 'HQSoft - 소프트웨어 엔지니어',
      section_experience_hqsoft_1_detail: '2007년 5월 – 2010년 7월',
      "section_experience_hqsoft_1_line_1": "NYK Line, Castrol과 같은 주요 고객을 위한 회계 및 판매 소프트웨어를 구축했습니다.",
      "section_experience_hqsoft_1_line_2": "SQL Server 통합 및 배포를 처리했습니다.",

      section_project_line_1: 'HR 및 급여 소프트웨어: 도요타, 구몬, 구보타, 시세이도, 로토 등에 제공되었습니다.',
      section_project_line_2: '회계 시스템: NYK 라인 베트남을 위해 구축 및 배포되었습니다.',
      section_project_line_3: '판매 관리 앱: Castrol 베트남 운영을 위해 출시되었습니다.',

      section_connect_line_1: '협업이나 채용에 관심이 있으시면 언제든지 연락 주세요!',
      section_connect_yourmessage: '메시지',

      section_demoApp_line_1: '엔터프라이즈급 HR, 근태 및 급여 관리 시스템 구축 중',
      "section_demoApp_line_2": "아키텍처에는 모듈형 프런트 엔드(React + MUI)와 확장 가능한 백엔드 API(.NET 8)가 포함됩니다.",
      "section_demoApp_line_3": "고성능 데이터베이스 작업을 위해 저장 프로시저를 사용합니다.",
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
        '网页开发与设计副学士学位 – 宾夕法尼亚中部社区学院 (在读)',
      section_education_line_2:
        '计算机科学学士学位 – 胡志明市工业大学 (2016年)',
      section_education_line_3:
        '计算机科学副学士学位 – 胡志明市工业大学 (2008年)',
      section_education_line_4:
        '软件技术副学士学位 – 胡志明市工业大学 (2005年)',
      section_skills_line_1:
        '语言和工具: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        '协作: 高效的团队合作者和独立的员工',
      section_skills_line_3:
        '适应性: 多任务处理者，能在压力下良好工作',
      section_skills_line_4: '执行力: 注重细节，以结果为导向',

      section_experience_amazon_2: '亚马逊 - 运输运营管理团队助理',
      section_experience_amazon_2_detail: '2022年8月 – 至今',
      section_experience_amazon_2_line_1: '协调拖车移动并确保及时的工作流程。',
      section_experience_amazon_2_line_2: '管理堆场交通、沟通和码头操作。',
      section_experience_amazon_2_line_3: '在各种物流操作中高效操作商用机动车（CMV）。',

      section_experience_amazon_1: '亚马逊 - 学习大使',
      section_experience_amazon_1_detail: '2020年11月 – 2022年8月',
      section_experience_amazon_1_line_1: '培训和指导新员工完成关键仓库任务。',
      section_experience_amazon_1_line_2: '获得叉车认证并获得学习大使认可。',

      section_experience_mankichi_1: 'Mankichi Software - 软件工程师',
      section_experience_mankichi_1_detail: '2010年7月 – 2017年3月',
      "section_experience_mankichi_1_line_1": "为日本公司开发了人力资源和销售管理软件。",
      "section_experience_mankichi_1_line_2": "在开发中使用Visual Studio、SQL Server、Android Studio。",
      "section_experience_mankichi_1_line_3": "管理客户并确保项目成功交付。",

      section_experience_hqsoft_1: 'HQSoft - 软件工程师',
      section_experience_hqsoft_1_detail: '2007年5月 – 2010年7月',
      "section_experience_hqsoft_1_line_1": "为NYK Line、Castrol等主要客户构建了会计和销售软件。",
      "section_experience_hqsoft_1_line_2": "处理SQL Server集成和部署。",

      section_project_line_1: '人力资源和薪资软件：为丰田、公文、久保田、资生堂、乐敦等公司提供。',
      section_project_line_2: '会计系统：为NYK Line越南构建并部署。',
      section_project_line_3: '销售管理应用：为Castrol越南的运营推出。',

      section_connect_line_1: '如果您对合作或招聘感兴趣，请随时与我联系！',
      section_connect_yourmessage: '您的消息',

      section_demoApp_line_1: '正在构建一个企业级人力资源、考勤和薪资管理系统',
      "section_demoApp_line_2": "架构包括模块化前端（React + MUI）和可扩展的后端API（.NET 8）",
      "section_demoApp_line_3": "使用存储过程进行高性能数据库操作",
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
        'वेब डेवलपमेंट और डिज़ाइन में एसोसिएट डिग्री – सेंट्रल पेंसिल्वेनिया कम्युनिटी कॉलेज (वर्तमान)',
      section_education_line_2:
        'कंप्यूटर विज्ञान में स्नातक की डिग्री – हो ची मिन्ह सिटी औद्योगिक विश्वविद्यालय (2016)',
      section_education_line_3:
        'कंप्यूटर विज्ञान में एसोसिएट डिग्री – हो ची मिन्ह सिटी औद्योगिक विश्वविद्यालय (2008)',
      section_education_line_4:
        'सॉफ्टवेयर टेक्नोलॉजी में एसोसिएट डिग्री – हो ची मिन्ह सिटी औद्योगिक विश्वविद्यालय (2005)',
      section_skills_line_1:
        'भाषाएँ और उपकरण: SQL, C#.NET, Java, Python, HTML, CSS, JavaScript',
      section_skills_line_2:
        'सहयोग: प्रभावी टीम प्लेयर और स्वतंत्र कार्यकर्ता',
      section_skills_line_3:
        'अनुकूलनशीलता: मल्टीटास्कर, दबाव में अच्छा काम करता है',
      section_skills_line_4: 'निष्पादन: विस्तार-उन्मुख और परिणाम-संचालित',

      section_experience_amazon_2: 'अमेज़न - परिवहन संचालन प्रबंधन टीम में एसोसिएट',
      section_experience_amazon_2_detail: 'अगस्त 2022 – वर्तमान',
      section_experience_amazon_2_line_1: 'ट्रेलर आंदोलनों का समन्वय किया और समय पर वर्कफ़्लो सुनिश्चित किया।',
      section_experience_amazon_2_line_2: 'यार्ड यातायात, संचार और डॉक संचालन का प्रबंधन किया।',
      section_experience_amazon_2_line_3: 'विभिन्न लॉजिस्टिक्स संचालन में सीएमवी को कुशलता से संचालित किया।',

      section_experience_amazon_1: 'अमेज़न - लर्निंग एंबेसडर',
      section_experience_amazon_1_detail: 'नवंबर 2020 – अगस्त 2022',
      section_experience_amazon_1_line_1: 'प्रमुख वेयरहाउस कार्यों में नए कर्मचारियों को प्रशिक्षित और सलाह दी।',
      section_experience_amazon_1_line_2: 'फोर्कलिफ्ट प्रमाणीकरण और लर्निंग एंबेसडर की पहचान अर्जित की।',

      section_experience_mankichi_1: 'मंकिकी सॉफ्टवेयर - सॉफ्टवेयर इंजीनियर',
      section_experience_mankichi_1_detail: 'जुलाई 2010 – मार्च 2017',
      "section_experience_mankichi_1_line_1": "जापानी फर्मों के लिए एचआर और बिक्री प्रबंधन सॉफ्टवेयर विकसित किया।",
      "section_experience_mankichi_1_line_2": "विकास में विजुअल स्टूडियो, एसक्यूएल सर्वर, एंड्रॉइड स्टूडियो का उपयोग किया।",
      "section_experience_mankichi_1_line_3": "ग्राहकों का प्रबंधन किया और सफल परियोजना वितरण सुनिश्चित किया।",

      section_experience_hqsoft_1: 'एचक्यूसॉफ्ट - सॉफ्टवेयर इंजीनियर',
      section_experience_hqsoft_1_detail: 'मई 2007 – जुलाई 2010',
      "section_experience_hqsoft_1_line_1": "एनवाईके लाइन, कैस्ट्रोल जैसे प्रमुख ग्राहकों के लिए अकाउंटिंग और बिक्री सॉफ्टवेयर बनाया।",
      "section_experience_hqsoft_1_line_2": "एसक्यूएल सर्वर एकीकरण और परिनियोजन को संभाला।",

      section_project_line_1: 'एचआर और पेरोल सॉफ्टवेयर: टोयोटा, कुमोन, कुबोटा, शीसेडो, रोहटो और अन्य के लिए वितरित किया गया।',
      section_project_line_2: 'लेखा प्रणाली: एनवाईके लाइन वियतनाम के लिए निर्मित और तैनात।',
      section_project_line_3: 'बिक्री प्रबंधन ऐप: कैस्ट्रोल वियतनाम संचालन के लिए जारी किया गया।',

      section_connect_line_1: 'यदि आप सहयोग या भर्ती में रुचि रखते हैं, तो बेझिझक संपर्क करें!',
      section_connect_yourmessage: 'आपका संदेश',

      section_demoApp_line_1: 'एंटरप्राइज-ग्रेड एचआर, टाइमकीपिंग और पेरोल प्रबंधन प्रणाली का निर्माण',
      "section_demoApp_line_2": "आर्किटेक्चर में मॉड्यूलर फ्रंट-एंड (रिएक्ट + एमयूआई) और स्केलेबल बैकएंड एपीआई (.NET 8) शामिल हैं।",
      "section_demoApp_line_3": "उच्च-प्रदर्शन डेटाबेस संचालन के लिए स्टोर्ड प्रोसीजर का उपयोग करता है।",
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
