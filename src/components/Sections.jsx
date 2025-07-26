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
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Send } from '@mui/icons-material';

const Section = ({ id, title, children }) => (
  <Paper
    id={id}
    sx={{
      p: 3,
      mb: 4,
      scrollMarginTop: { xs: '56px', md: '64px' }, // Đảm bảo không bị Topbar che trên mọi thiết bị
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

const Sections = () => {
  const { t } = useTranslation();
  return (
    <Box>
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
      </Section>
    </Box>
  );
};

export default Sections;
