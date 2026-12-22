export const paths = {
  home: '/',
  projects: '/projects',
  projectDetails: (slugOrId = ':slug') => `/projects/${slugOrId}`,
  blog: '/blog',
  blogDetails: (slugOrId = ':slug') => `/blog/${slugOrId}`,
  contact: '/contact',

  adminLogin: '/admin/login',
  admin: '/admin',
  adminProjects: '/admin/projects',
  adminBlogs: '/admin/blogs',
  adminSkills: '/admin/skills',
  adminExperiences: '/admin/experiences',
  adminMessages: '/admin/messages',
  adminResumes: '/admin/resume',
}
