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
    },
  },
  ja: {
    translation: {
      name: 'Anh Nguyen',
      title: 'フルスタック開発者',
      contact: '連絡先情報',
      education: '学歴',
      skills: '技術スキル',
      experience: '職務経験',
      projects: 'プロジェクト',
      connect: '連絡しましょう',
      sendEmail: 'メールを送る',
      demo: 'Webアプリデモ',
      projectName: 'プロジェクト名',
      technologies: '技術',
      description: '説明',
      note: '注：このプロジェクトは現在開発中です。',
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
