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
} from '@mui/material';
import { useTranslation } from 'react-i18next';

const Section = ({ title, children }) => (
  <Paper sx={{ p: 3, mb: 4 }} elevation={2}>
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

const Sections = () => {
  const { t } = useTranslation();
  return (
    <Box>
      <Section title={t('contact')}>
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

      <Section title={t('education')}>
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

      <Section title={t('skills')}>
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

      <Section title={t('experience')}>
        <Typography variant="subtitle1" fontWeight="bold">
          Amazon - Associate in Transportation Operations Management Team
        </Typography>
        <Typography variant="caption">August 2022 – Present</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Coordinated trailer movements and ensured timely workflows." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Managed yard traffic, communication, and dock operations." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Operated CMVs efficiently in various logistics operations." />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          Amazon - Learning Ambassador
        </Typography>
        <Typography variant="caption">November 2020 – August 2022</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Trained and mentored new employees in key warehouse tasks." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Earned Forklift certification and Learning Ambassador recognition." />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          Mankichi Software - Software Engineer
        </Typography>
        <Typography variant="caption">July 2010 – March 2017</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Developed HR and Sales Management software for Japanese firms." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Used Visual Studio, SQL Server, Android Studio in development." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Managed clients and ensured successful project delivery." />
          </ListItem>
        </List>

        <Typography variant="subtitle1" fontWeight="bold">
          HQSoft - Software Engineer
        </Typography>
        <Typography variant="caption">May 2007 – July 2010</Typography>
        <List dense>
          <ListItem>
            <ListItemText primary="Built Accounting and Sales software for major clients like NYK Line, Castrol." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Handled SQL Server integration and deployment." />
          </ListItem>
        </List>
      </Section>

      <Section title={t('projects')}>
        <List>
          <ListItem>
            <ListItemText primary="HR & Payroll Software: Delivered for Toyota, Kumon, Kubota, Shiseido, Rohto and others." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Accounting System: Built and deployed for NYK Line Vietnam." />
          </ListItem>
          <ListItem>
            <ListItemText primary="Sales Management App: Rolled out for Castrol Vietnam operations." />
          </ListItem>
        </List>
      </Section>

      <Section title={t('connect')}>
        <Typography gutterBottom>
          If you're interested in collaboration or hiring, feel free to reach
          out!
        </Typography>
        <TextField
          id="messageContent"
          label="Your message"
          multiline
          rows={4}
          fullWidth
          variant="outlined"
          sx={{ mb: 2 }}
        />
        <Button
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

      <Section title={t('demo')}>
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
            <ListItemText primary="Building an enterprise-grade HR, Timekeeping, and Payroll management system" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Architecture includes modular front-end (React + MUI) and scalable backend API (.NET 8)" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Uses Stored Procedures for high-performance database operations" />
          </ListItem>
        </List>
        <Typography variant="caption" fontStyle="italic">
          {t('note')}
        </Typography>
      </Section>
    </Box>
  );
};

export default Sections;
