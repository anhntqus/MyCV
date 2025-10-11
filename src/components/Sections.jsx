import React from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  TextField,
  Button,
  Link,
  Stack,
  Container,
  Divider,
  Chip,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  Send,
  Business,
  Work,
  LocationOn,
  CalendarToday,
  Code,
  Storage,
  Build,
  School,
  EmojiEvents,
  Web,
  PhoneAndroid,
  Computer,
  NetworkCheck,
  Visibility
} from '@mui/icons-material';

const Section = ({ id, title, children }) => (
  <Paper
    id={id}
    sx={{
      p: 3,
      mb: 4,
      scrollMarginTop: { xs: '56px', md: '64px' },
    }}
    elevation={2}
  >
    <Typography
      variant="h5"
      gutterBottom
      sx={{ borderBottom: 2, borderColor: 'primary.main', pb: 1 }}
    >
      {title}
    </Typography>
    {children}
  </Paper>
);

const ExperienceItem = ({ company, position, location, duration, achievements, isLast = false }) => (
  <Box sx={{ mb: isLast ? 0 : 4 }}>
    {/* Company Header */}
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
      <Business sx={{ color: 'primary.main', mr: 1, fontSize: 20 }} />
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          color: 'primary.main',
          fontSize: { xs: '1.1rem', md: '1.25rem' }
        }}
      >
        {company}
      </Typography>
    </Box>

    {/* Position and Location */}
    <Box sx={{ ml: 3, mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
        <Work sx={{ color: 'text.secondary', mr: 1, fontSize: 16 }} />
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            fontSize: { xs: '0.95rem', md: '1rem' }
          }}
        >
          {position}
        </Typography>
      </Box>

      {/* Location and Duration */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
        <Chip
          icon={<LocationOn sx={{ fontSize: 14 }} />}
          label={location}
          size="small"
          variant="outlined"
          sx={{
            fontSize: '0.75rem',
            height: 24,
            '& .MuiChip-icon': { fontSize: 14 }
          }}
        />
        <Chip
          icon={<CalendarToday sx={{ fontSize: 14 }} />}
          label={duration}
          size="small"
          variant="outlined"
          color="primary"
          sx={{
            fontSize: '0.75rem',
            height: 24,
            '& .MuiChip-icon': { fontSize: 14 }
          }}
        />
      </Box>

      {/* Achievements */}
      <Box sx={{ ml: 1 }}>
        {achievements.map((achievement, index) => (
          <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                backgroundColor: 'primary.main',
                mt: 1.2,
                mr: 2,
                flexShrink: 0
              }}
            />
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                lineHeight: 1.6,
                fontSize: { xs: '0.85rem', md: '0.9rem' }
              }}
            >
              {achievement}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>

    {/* Divider */}
    {!isLast && (
      <Divider
        sx={{
          mt: 3,
          borderColor: 'divider',
          '&::before, &::after': {
            borderColor: 'divider'
          }
        }}
      />
    )}
  </Box>
);

const SkillsSection = ({ title, icon, skills, color = 'primary' }) => (
  <Box sx={{ mb: 3 }}>
    {/* Section Header */}
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
      {icon}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          color: `${color}.main`,
          ml: 1,
          fontSize: { xs: '1rem', md: '1.1rem' }
        }}
      >
        {title}
      </Typography>
    </Box>

    {/* Skills Grid */}
    <Box sx={{
      display: 'flex',
      flexWrap: 'wrap',
      gap: 1,
      ml: 3
    }}>
      {skills.map((skill, index) => (
        <Chip
          key={index}
          label={skill}
          variant="outlined"
          size="small"
          sx={{
            fontSize: '0.8rem',
            height: 28,
            borderColor: `${color}.main`,
            color: `${color}.main`,
            '&:hover': {
              backgroundColor: `${color}.light`,
              color: 'white'
            }
          }}
        />
      ))}
    </Box>
  </Box>
);

const EducationItem = ({ institution, degree, year, isLast = false, isInProgress = false }) => (
  <Box sx={{ mb: isLast ? 0 : 3 }}>
    {/* Institution Header */}
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
      <School sx={{ color: 'primary.main', mr: 1, fontSize: 20 }} />
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          color: 'primary.main',
          fontSize: { xs: '1.1rem', md: '1.25rem' }
        }}
      >
        {institution}
      </Typography>
    </Box>

    {/* Degree and Year */}
    <Box sx={{ ml: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <EmojiEvents sx={{ color: 'text.secondary', mr: 1, fontSize: 16 }} />
        <Typography
          variant="subtitle1"
          sx={{
            fontWeight: 600,
            color: 'text.primary',
            fontSize: { xs: '0.95rem', md: '1rem' }
          }}
        >
          {degree}
        </Typography>
      </Box>

      {/* Year */}
      <Box sx={{ ml: 1 }}>
        <Chip
          icon={<CalendarToday sx={{ fontSize: 14 }} />}
          label={year}
          size="small"
          variant={isInProgress ? "filled" : "outlined"}
          color={isInProgress ? "success" : "primary"}
          sx={{
            fontSize: '0.75rem',
            height: 24,
            '& .MuiChip-icon': { fontSize: 14 },
            ...(isInProgress && {
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { opacity: 1 },
                '50%': { opacity: 0.7 },
                '100%': { opacity: 1 }
              }
            })
          }}
        />
      </Box>
    </Box>

    {/* Divider */}
    {!isLast && (
      <Divider
        sx={{
          mt: 2,
          borderColor: 'divider',
          '&::before, &::after': {
            borderColor: 'divider'
          }
        }}
      />
    )}
  </Box>
);


const ProjectItem = ({
  title,
  type,
  status,
  description,
  achievements,
  technologies,
  demoUrl,
  projectName,
  isLast = false
}) => {
  const getProjectIcon = (type) => {
    switch (type.toLowerCase()) {
      case 'web app':
        return <Web sx={{ color: 'primary.main', fontSize: 20 }} />;
      case 'mobile':
        return <PhoneAndroid sx={{ color: 'primary.main', fontSize: 20 }} />;
      case 'desktop':
        return <Computer sx={{ color: 'primary.main', fontSize: 20 }} />;
      case 'network':
        return <NetworkCheck sx={{ color: 'primary.main', fontSize: 20 }} />;
      default:
        return <Code sx={{ color: 'primary.main', fontSize: 20 }} />;
    }
  };

  const getStatusColor = (status) => {
    if (status.toLowerCase().includes('development')) return 'warning';
    if (status.toLowerCase().includes('completed')) return 'success';
    if (status.toLowerCase().includes('personal')) return 'info';
    if (status.toLowerCase().includes('academic')) return 'secondary';
    return 'default';
  };


  return (
    <Box sx={{ mb: isLast ? 0 : 4 }}>
      {/* Project Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        {getProjectIcon(type)}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            fontSize: { xs: '1.1rem', md: '1.25rem' },
            ml: 1
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Project Info */}
      <Box sx={{ ml: 3, mb: 2 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          <Chip
            label={type}
            size="small"
            variant="outlined"
            color="primary"
            sx={{ fontSize: '0.75rem', height: 24 }}
          />
          <Chip
            label={status}
            size="small"
            variant="outlined"
            color={getStatusColor(status)}
            sx={{ fontSize: '0.75rem', height: 24 }}
          />
          {demoUrl && (
            <Chip
              icon={<Visibility sx={{ fontSize: 14 }} />}
              label="View Demo"
              size="small"
              variant="outlined"
              color="secondary"
              component={Link}
              href={demoUrl}
              target="_blank"
              sx={{
                fontSize: '0.75rem',
                height: 24,
                textDecoration: 'none',
                '&:hover': { textDecoration: 'none' }
              }}
            />
          )}
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            lineHeight: 1.6,
            mb: 2,
            fontSize: { xs: '0.85rem', md: '0.9rem' }
          }}
        >
          {description}
        </Typography>

        {/* Achievements */}
        <Box sx={{ mb: 2 }}>
          {achievements.map((achievement, index) => (
            <Box key={index} sx={{ display: 'flex', alignItems: 'flex-start', mb: 1 }}>
              <Box
                sx={{
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: 'primary.main',
                  mt: 1.2,
                  mr: 2,
                  flexShrink: 0
                }}
              />
              <Typography
                variant="body2"
                sx={{
                  color: 'text.secondary',
                  lineHeight: 1.6,
                  fontSize: { xs: '0.85rem', md: '0.9rem' }
                }}
              >
                {achievement}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Technologies */}
        <Box sx={{ mb: 2 }}>
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: 'text.primary',
              mb: 1,
              fontSize: { xs: '0.9rem', md: '1rem' }
            }}
          >
            Technologies:
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
            {technologies.map((tech, index) => (
              <Chip
                key={index}
                label={tech}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: '0.7rem',
                  height: 22,
                  borderColor: 'primary.main',
                  color: 'primary.main'
                }}
              />
            ))}
          </Box>
        </Box>

      </Box>

      {/* Divider */}
      {!isLast && (
        <Divider
          sx={{
            mt: 3,
            borderColor: 'divider',
            '&::before, &::after': {
              borderColor: 'divider'
            }
          }}
        />
      )}
    </Box>
  );
};


const Sections = () => {
  const { t } = useTranslation();

  // Technical Skills data
  const technicalSkills = {
    languages: ['C#.NET', 'Java', 'Python', 'SQL', 'JavaScript', 'HTML', 'CSS', 'ReactJS', 'Material UI'],
    databases: ['SQL Server'],
    tools: ['Visual Studio', 'VSCode', 'Cursor', 'Git', 'Microsoft Visual SourceSafe']
  };

  // Projects data
  const projects = [
    {
      title: "IWLink - Intelligent Work Link",
      type: "Web App",
      status: "In Development",
      description: "Developing a modular, enterprise-grade HR, Timekeeping, and Payroll management system to showcase modern full-stack capabilities.",
      achievements: [
        "Designed a scalable architecture utilizing ReactJS and Material UI (Frontend) and a robust ASP.NET Core Web API and SQL Server (Backend).",
        "Employs Stored Procedures for high-performance database operations and efficient system processing."
      ],
      technologies: ["ReactJS", "Material UI", "ASP.NET Core Web API", ".NET 8", "SQL Server"],
      demoUrl: "https://anhntqus.github.io/IWLink/",
      projectName: "IWLink"
    },
    {
      title: "EIMS - Employee Information Management System",
      type: "Web App",
      status: "In Development",
      description: "Coursework project (WEB 268 at HACC) focusing on the development of a modern employee data management system.",
      achievements: [
        "Demonstrated proficiency in full-stack web development principles and responsive design."
      ],
      technologies: ["ReactJS", "Material UI", "ASP.NET Core Web API", "SQL Server"],
      demoUrl: null,
      projectName: "EIMS"
    },
    {
      title: "MGA - Management Application",
      type: "Desktop",
      status: "Completed",
      description: "Flagship Achievement: Developed and launched MGA, which became one of three main software products sold by Mankichi Software Vietnam.",
      achievements: [
        "Successfully deployed across multiple international markets, including Vietnam, Thailand, and Myanmar.",
        "Secured adoption by large Japanese corporations, including Toyota, Kumon, Rohto, Shiseido, and Kubota."
      ],
      technologies: ["C#.NET", "Infragistics", "Crystal Report", "SQL Server"],
      demoUrl: null,
      projectName: "MGA"
    },
    {
      title: "Enterprise Systems Integration & Mobile (ESIM)",
      type: "Mobile",
      status: "Completed",
      description: "Developed a dedicated Android application designed to integrate with the main ESIM Sale Management system, enabling field sales staff to create orders remotely via internet-connected Android devices.",
      achievements: [
        "Ensured reliable data synchronization between the mobile front-end and the centralized sales database."
      ],
      technologies: ["Java", "Android Studio", "ASP.NET API"],
      demoUrl: null,
      projectName: "ESIM"
    },
    {
      title: "MMF - Manage Maintenance Facilities",
      type: "Desktop",
      status: "Completed",
      description: "Developed a complete solution for equipment management, maintenance scheduling, and stock-taking.",
      achievements: [
        "The system featured components running on both PC desktops and Windows Mobile/CE devices, demonstrating cross-platform systems integration."
      ],
      technologies: ["C#.NET", "Infragistics", "Crystal Report", "SQL Server"],
      demoUrl: null,
      projectName: "MMF"
    },
    {
      title: "IUH Network Architecture Design",
      type: "Network",
      status: "Academic Project",
      description: "Academic project involving the complete network infrastructure design for a small corporate environment.",
      achievements: [
        "Designed and configured critical services, including Primary Domain Controller (DC), DHCP, and DNS for the internal phqa.com domain.",
        "Established advanced routing, firewall (FWNAT), NAT, Proxy, and VPN services to secure and manage external access.",
        "Configured a public-facing web and email server (WEB/IIS) to host multiple domains and services."
      ],
      technologies: ["Windows Server Networking", "DNS", "DHCP", "Routing", "Firewall/NAT"],
      demoUrl: null,
      projectName: "IUH"
    },
    {
      title: "Advanced Tic-Tac-Toe Game",
      type: "Web App",
      status: "Academic Project",
      description: "Academic project (WEB 240) demonstrating sophisticated game logic and algorithm design.",
      achievements: [
        "Developed a highly competitive AI player using an optimal pathfinding algorithm (e.g., Minimax or similar decision-making logic) rather than simple random selection.",
        "Showcases proficiency in JavaScript for complex front-end logic and game state management."
      ],
      technologies: ["JavaScript", "HTML5", "Advanced Game Algorithms"],
      demoUrl: null,
      projectName: "TicTacToe"
    },
    {
      title: "Dynamic To-Do List Application",
      type: "Web App",
      status: "Academic Project",
      description: "Practical web application project (WEB 240) focused on full-stack data handling in a modern environment.",
      achievements: [
        "Implemented a responsive user interface using Bootstrap 5 for optimal display across devices.",
        "Managed persistent data storage and retrieval using SQL Lite integrated via JavaScript."
      ],
      technologies: ["HTML", "Bootstrap 5", "JavaScript", "SQL Lite"],
      demoUrl: null,
      projectName: "TodoList"
    },
    {
      title: "FlappyBird Remake",
      type: "Desktop",
      status: "Personal Project",
      description: "Personal project completed during the WEB 143 course to explore object-oriented programming and game mechanics.",
      achievements: [
        "Replicated core game logic and physics of the classic FlappyBird game using the Pygame library.",
        "Demonstrates foundational skills in Python programming and handling third-party libraries for complex applications."
      ],
      technologies: ["Python", "Pygame Library"],
      demoUrl: null,
      projectName: "FlappyBird"
    },
    {
      title: "Shizuka Assistant",
      type: "Desktop",
      status: "Personal Project",
      description: "Personal project (WEB 143) focused on building a foundational voice-controlled desktop assistant to explore practical applications of Python libraries.",
      achievements: [
        "Utilized speech_recognition for voice command input and pyttsx3 for text-to-speech output, demonstrating competence in basic human-computer interaction (HCI).",
        "Integrated webbrowser library for automating and streamlining common online tasks via voice command."
      ],
      technologies: ["Python", "pyttsx3", "speech_recognition", "webbrowser"],
      demoUrl: null,
      projectName: "Shizuka"
    }
  ];

  return (
    <Box>
      {/* Introduction */}
      <Section id="section1" title={t('section1')}>
        <List>
          <ListItem>
            <ListItemText primary={t('section_section1_line_1')} />
          </ListItem>
        </List>
      </Section>

      {/* Technical Skills */}
      <Section id="section2" title={t('section2')}>
        <Box sx={{ mt: 2 }}>
          <SkillsSection
            title="Languages & Frameworks"
            icon={<Code sx={{ color: 'primary.main', fontSize: 20 }} />}
            skills={technicalSkills.languages}
            color="primary"
          />

          <SkillsSection
            title="Databases"
            icon={<Storage sx={{ color: 'secondary.main', fontSize: 20 }} />}
            skills={technicalSkills.databases}
            color="secondary"
          />

          <SkillsSection
            title="Tools & Platforms"
            icon={<Build sx={{ color: 'success.main', fontSize: 20 }} />}
            skills={technicalSkills.tools}
            color="success"
          />
        </Box>
      </Section>

      {/* Professional Experience */}
      <Section id="section3" title={t('section3')}>
        <Box sx={{ mt: 2 }}>
          <ExperienceItem
            company="Amazon"
            position={t('section_section3_line_2')}
            location="Carlisle, PA, U.S."
            duration="August 2022 – Present"
            achievements={[
              t('section_section3_line_3'),
              t('section_section3_line_4')
            ]}
          />

          <ExperienceItem
            company="Mankichi Software"
            position={t('section_section3_line_7')}
            location="Ho Chi Minh City, Vietnam"
            duration="July 2010 – March 2017"
            achievements={[
              t('section_section3_line_8'),
              t('section_section3_line_9'),
              t('section_section3_line_10')
            ]}
          />

          <ExperienceItem
            company="HQSoft"
            position={t('section_section3_line_13')}
            location="Ho Chi Minh City, Vietnam"
            duration="May 2007 – July 2010"
            achievements={[
              t('section_section3_line_14'),
              t('section_section3_line_15')
            ]}
            isLast={true}
          />
        </Box>
      </Section>

      {/* Education */}
      <Section id="section4" title={t('section4')}>
        <Box sx={{ mt: 2 }}>
          <EducationItem
            institution="Central Pennsylvania's Community College"
            degree="Associate Degree in Web Development & Design"
            year="In Progress"
            isInProgress={true}
          />

          <EducationItem
            institution="Industrial University of Ho Chi Minh City"
            degree="Bachelor's Degree in Computer Science"
            year="2016"
          />

          <EducationItem
            institution="Industrial University of Ho Chi Minh City"
            degree="Associate Degree in Computer Science"
            year="2008"
          />

          <EducationItem
            institution="Industrial University of Ho Chi Minh City"
            degree="Associate Degree in Software Technology"
            year="2005"
            isLast={true}
          />
        </Box>
      </Section>

      {/* Projects */}
      <Section id="section5" title={t('section5')}>
        <Box sx={{ mt: 2 }}>
          {projects.map((project, index) => (
            <ProjectItem
              key={index}
              title={project.title}
              type={project.type}
              status={project.status}
              description={project.description}
              achievements={project.achievements}
              technologies={project.technologies}
              demoUrl={project.demoUrl}
              projectName={project.projectName}
              isLast={index === projects.length - 1}
            />
          ))}
        </Box>
      </Section>

      {/*Connect*/}
      {/* <Section id="section6" title={t('section6')}>
        <List>
          <ListItem>
            <ListItemText primary={t('section_section6_line_1')} />
          </ListItem>
        </List>
      </Section> */}




      {/* 
      <Section id="contact" title={t('contact')}>
        <List>
          <ListItem>
            <ListItemText
              primary={
                <>
                  <strong>LinkedIn:</strong>{' '}
                  <Link
                    href="https://www.linkedin.com/in/anh-ntq/"
                    target="_blank"
                    rel="noopener"
                  >
                    linkedin.com/in/anh-ntq
                  </Link>
                </>
              }
            />
          </ListItem>

          <ListItem>
            <ListItemText
              primary={
                <>
                  <strong>{t('location')}:</strong> Harrisburg, PA
                </>
              }
            />
          </ListItem>
        </List>
      </Section>

      <Section id="education" title={t('education')}>
        <List>
          <ListItem>
            <ListItemText primary={t('section_education_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_education_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_education_line_3')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_education_line_4')} />
          </ListItem>
        </List>
      </Section>

      <Section id="skills" title={t('skills')}>
        <List>
          <ListItem>
            <ListItemText primary={t('section_skills_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_skills_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_skills_line_3')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_skills_line_4')} />
          </ListItem>
        </List>
      </Section>


      <Section id="experience" title={t('experience')}>
        <Typography variant="subtitle1" fontWeight="bold">
          {t('section_experience_amazon_2')}
        </Typography>
        <Typography variant="caption">{t('section_experience_amazon_2_detail')}</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary={t('section_experience_amazon_2_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_amazon_2_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_amazon_2_line_3')} />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          {t('section_experience_amazon_1')}
        </Typography>
        <Typography variant="caption">{t('section_experience_amazon_1_detail')}</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary={t('section_experience_amazon_1_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_amazon_1_line_2')} />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          {t('section_experience_mankichi_1')}
        </Typography>
        <Typography variant="caption">{t('section_experience_mankichi_1_detail')}</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary={t('section_experience_mankichi_1_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_mankichi_1_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_mankichi_1_line_3')} />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          {t('section_experience_hqsoft_1')}
        </Typography>
        <Typography variant="caption">{t('section_experience_hqsoft_1_detail')}</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary={t('section_experience_hqsoft_1_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_experience_hqsoft_1_line_2')} />
          </ListItem>
        </List>

      </Section>

      <Section id="projects" title={t('projects')}>
        <List>
          <ListItem>
            <ListItemText primary={t('section_project_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_project_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_project_line_3')} />
          </ListItem>
        </List>
      </Section>

      <Section id="connect" title={t('connect')}>
        <Typography gutterBottom>
          {t('section_connect_line_1')}
        </Typography>
        <TextField
          id="messageContent"
          label={t('section_connect_yourmessage')}
          multiline
          rows={4}
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <Button
          startIcon={<Send />}
          variant="contained"
          onClick={() => {
            const message = document.getElementById('messageContent').value;
            const subject = 'Message from your CV website';
            const mailtoLink = `mailto:anhntq.us@gmail.com?subject=${encodeURIComponent(
              subject
            )}&body=${encodeURIComponent(message)}`;
            window.location.href = mailtoLink;
          }}
        >
          {t('sendEmail')}
        </Button>
      </Section>

      <Section id="demo" title={t('demo')}>
        <Stack spacing={2}>
          <Typography>
            <strong> {t('projectName')}:</strong> IWLink - Intelligent Work Link
          </Typography>

          <Typography>
            <strong>{t('link')}:</strong>{' '}
            <Link
              href="https://anhntqus.github.io/IWLink/"
              target="_blank"
              rel="noopener"
            >
              https://anhntqus.github.io/IWLink/
            </Link>
          </Typography>

          <Typography>
            <strong>{t('technologies')}:</strong> ReactJS + Material UI
            (Frontend), ASP.NET Core Web API + SQL Server (Backend)
          </Typography>
        </Stack>
        <List>
          <ListItem>
            <ListItemText primary={t('section_demoApp_line_1')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_demoApp_line_2')} />
          </ListItem>
          <ListItem>
            <ListItemText primary={t('section_demoApp_line_3')} />
          </ListItem>
        </List>
        <Typography variant="caption" fontStyle="italic">
          {t('note')}
        </Typography>
      </Section> */}


    </Box>
  );
};

export default Sections;
