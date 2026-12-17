export const MOCK_ADMIN = {
  id: 1,
  fullname: 'Super Admin',
  username: 'superadmin',
  email: 'admin@example.test',
  role: 'admin',
};

export const MOCK_AUTHOR = {
  id: 2,
  fullname: 'Content Author',
  username: 'author_user',
  email: 'author@example.test',
  role: 'author',
};

const TAGS = [
  { id: 1, name: 'Laravel', slug: 'laravel', description: 'PHP framework', projects_count: 2, journeys_count: 1 },
  { id: 2, name: 'ReactJS', slug: 'reactjs', description: 'UI library', projects_count: 2, journeys_count: 1 },
];

const CATEGORIES = [
  {
    id: 1,
    name: 'Backend Engineering',
    slug: 'backend-engineering',
    description: 'REST APIs and databases',
    articles: [
      {
        id: 1,
        title: 'Building Consistent Laravel APIs',
        slug: 'building-consistent-laravel-apis',
        status: 'published',
        thumbnail: null,
        description: 'Standardizing API responses and validation.',
        created_at: '2026-12-16T00:00:00.000000Z',
        user: MOCK_ADMIN,
      },
    ],
  },
  {
    id: 2,
    name: 'Frontend & UI/UX',
    slug: 'frontend-ui-ux',
    description: 'React and Tailwind CSS tips',
    articles: [],
  },
];

const ARTICLES = [
  {
    id: 1,
    user_id: 1,
    category_id: 1,
    title: 'Building Consistent Laravel APIs',
    slug: 'building-consistent-laravel-apis',
    thumbnail: null,
    description: 'Standardizing API responses and validation.',
    content: '<p>Consistent APIs save time.</p><pre><code class="language-php">echo "hello";</code></pre>',
    status: 'published',
    total_visitor: 17,
    created_at: '2026-12-16T00:00:00.000000Z',
    user: MOCK_ADMIN,
    category: { id: 1, name: 'Backend Engineering', slug: 'backend-engineering' },
    comments: [
      {
        id: 1,
        name: 'Rafi Pratama',
        email: 'rafi@example.test',
        message: 'Very helpful article!',
        is_approved: true,
        created_at: '2026-12-16T01:00:00.000000Z',
      },
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    name: 'TaskFlow Workspace',
    description: 'Collaborative kanban board.',
    thumbnail: null,
    github: 'https://github.com/example/taskflow-be',
    github2: 'https://github.com/example/taskflow-fe',
    url: 'https://taskflow.example.com',
    tags: TAGS,
  },
  {
    id: 2,
    name: 'KasirKu POS',
    description: 'Web POS for UMKM.',
    thumbnail: null,
    github: 'https://github.com/example/kasirku',
    github2: null,
    url: 'https://kasirku.example.com',
    tags: [TAGS[0]],
  },
  {
    id: 3,
    name: 'PulseMetrics Monitor',
    description: 'API uptime monitor.',
    thumbnail: null,
    github: 'https://github.com/example/pulsemetrics',
    github2: null,
    url: null,
    tags: [TAGS[1]],
  },
  {
    id: 4,
    name: 'DevNotes Sync',
    description: 'Markdown note sync tool.',
    thumbnail: null,
    github: 'https://github.com/example/devnotes',
    github2: null,
    url: 'https://devnotes.example.com',
    tags: [TAGS[1]],
  },
];

const JOURNEYS = {
  experience: [
    {
      id: 1,
      type: 'experience',
      title: 'Fullstack Web Developer Intern',
      organization: 'PT Nusantara Digital',
      location: 'Jakarta, Indonesia',
      employement_type: 'Internship',
      start_date: '2025-02-01',
      end_date: '2025-07-31',
      description: 'Built internal dashboards and APIs.',
      tags: TAGS,
    },
  ],
  education: [
    {
      id: 2,
      type: 'education',
      title: 'D4 Teknik Informatika',
      organization: 'Politeknik Teknologi Nusantara',
      location: 'Depok, Indonesia',
      employement_type: null,
      start_date: '2023-09-01',
      end_date: null,
      description: 'Software engineering track.',
      tags: [TAGS[0]],
    },
  ],
};

const CERTIFICATES = Array.from({ length: 7 }, (_, i) => ({
  id: i + 1,
  title: i < 3 ? `Competition Award ${i + 1}` : `Training Course ${i - 2}`,
  type: i < 3 ? 'competition' : 'training',
  issuer: i < 3 ? 'National Tech Org' : 'Developer Academy',
  url: null,
  date: '2025-06-01',
}));

const SKILL_GROUPS = [
  {
    id: 1,
    name: 'Backend',
    items: [
      { id: 1, skill_group_id: 1, name: 'Laravel PHP', icon: '/assets/icons/laravel.svg' },
    ],
  },
  {
    id: 2,
    name: 'Others',
    items: [],
  },
];

const COMMENTS = [
  {
    id: 1,
    article_id: 1,
    name: 'Rafi Pratama',
    email: 'rafi@example.test',
    message: 'Very helpful article!',
    is_approved: false,
    created_at: '2026-12-16T01:00:00.000000Z',
  },
];

const USERS = [MOCK_ADMIN, MOCK_AUTHOR];

function paginate(items) {
  return {
    data: items,
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: items.length,
    from: items.length ? 1 : 0,
    to: items.length,
  };
}

export async function seedAuthSession(page, role = 'admin') {
  const user = role === 'admin' ? MOCK_ADMIN : MOCK_AUTHOR;
  await page.addInitScript(
    ({ token, userObj }) => {
      localStorage.setItem('auth_token', token);
      localStorage.setItem('auth_user', JSON.stringify(userObj));
    },
    { token: `fake-${role}-token`, userObj: user }
  );
}

export async function setupMockApi(page, { role = 'admin' } = {}) {
  const activeUser = role === 'admin' ? MOCK_ADMIN : MOCK_AUTHOR;

  await page.route('**/api/v1/**', async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const path = url.pathname.replace(/^.*\/api\/v1/, '');
    const method = req.method();

    const json = (body, status = 200) =>
      route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(body),
      });

    // Auth
    if (path === '/auth/login' && method === 'POST') {
      return json({
        message: 'Login success',
        user: { ...activeUser, accessToken: `fake-${activeUser.role}-token` },
      });
    }
    if (path === '/auth/register' && method === 'POST') {
      return json(
        {
          message: 'Register success',
          user: { ...MOCK_AUTHOR, accessToken: 'fake-author-token' },
        },
        201
      );
    }
    if (path === '/auth/logout' && method === 'POST') {
      return json({ message: 'Logout success' });
    }
    if (path === '/profiles' && method === 'GET') {
      return json({ message: 'Get user success', user: activeUser });
    }

    // Public Articles
    if (path === '/articles' && method === 'GET') {
      const search = (url.searchParams.get('search') || '').toLowerCase();
      const filtered = search
        ? ARTICLES.filter((a) => a.title.toLowerCase().includes(search))
        : ARTICLES;
      return json({ message: 'Get all articles success', articles: paginate(filtered) });
    }
    if (path.startsWith('/articles/') && method === 'GET') {
      const slug = path.replace('/articles/', '');
      const found = ARTICLES.find((a) => a.slug === slug);
      if (!found) return json({ message: 'Article not found' }, 404);
      return json({
        message: 'Get article success',
        article: found,
        latest_articles: ARTICLES,
      });
    }

    // Posts (Dashboard)
    if (path === '/posts' && method === 'GET') {
      return json({ message: 'Get all articles success', articles: paginate(ARTICLES) });
    }
    if (path === '/posts/upload-image' && method === 'POST') {
      return json({ message: 'Upload image success', path: '/assets/dummy/thumbnail.webp', url: '/assets/dummy/thumbnail.webp' }, 201);
    }
    if (path === '/posts' && method === 'POST') {
      return json({ message: 'Create article success', article: ARTICLES[0] }, 201);
    }
    if (path.startsWith('/posts/') && method === 'POST') {
      return json({ message: 'Update article success', article: ARTICLES[0] });
    }
    if (path.startsWith('/posts/') && method === 'DELETE') {
      return json({ message: 'Delete article success' });
    }

    // Categories
    if (path === '/categories' && method === 'GET') {
      return json({ message: 'Get all categories success', categories: paginate(CATEGORIES) });
    }
    if (path.startsWith('/categories/') && method === 'GET') {
      const slug = path.replace('/categories/', '');
      const found = CATEGORIES.find((c) => c.slug === slug) || CATEGORIES[0];
      return json({ message: 'Get category success', category: found });
    }
    if (path === '/categories' && method === 'POST') {
      return json({ message: 'Create category success', category: CATEGORIES[0] }, 201);
    }
    if (path.startsWith('/categories/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update category success' : 'Delete category success', category: CATEGORIES[0] });
    }

    // Tags
    if (path === '/tags' && method === 'GET') {
      return json({ message: 'Get all tags success', tags: paginate(TAGS) });
    }
    if (path.startsWith('/tags/') && method === 'GET') {
      const slug = path.replace('/tags/', '');
      const found = TAGS.find((t) => t.slug === slug) || TAGS[0];
      return json({
        message: 'Get tag success',
        tag: {
          ...found,
          projects: PROJECTS.slice(0, 2),
          journeys: [...JOURNEYS.experience, ...JOURNEYS.education],
        },
      });
    }
    if (path === '/tags' && method === 'POST') {
      return json({ message: 'Create tag success', tag: TAGS[0] }, 201);
    }
    if (path.startsWith('/tags/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update tag success' : 'Delete tag success', tag: TAGS[0] });
    }

    // Projects
    if (path === '/projects' && method === 'GET') {
      return json({ message: 'Get all projects success', projects: paginate(PROJECTS) });
    }
    if (path.startsWith('/projects/') && method === 'GET') {
      return json({ message: 'Get project success', project: PROJECTS[0] });
    }
    if (path === '/projects' && method === 'POST') {
      return json({ message: 'Create project success', project: PROJECTS[0] }, 201);
    }
    if (path.startsWith('/projects/') && (method === 'POST' || method === 'DELETE')) {
      return json({ message: method === 'POST' ? 'Update project success' : 'Delete project success', project: PROJECTS[0] });
    }

    // Journeys
    if (path === '/journeys' && method === 'GET') {
      return json({ message: 'Get all journeys success', journeys: JOURNEYS });
    }
    if (path.startsWith('/journeys/') && method === 'GET') {
      return json({ message: 'Get journey success', journey: JOURNEYS.experience[0] });
    }
    if (path === '/journeys' && method === 'POST') {
      return json({ message: 'Create journey success', journey: JOURNEYS.experience[0] }, 201);
    }
    if (path.startsWith('/journeys/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update journey success' : 'Delete journey success', journey: JOURNEYS.experience[0] });
    }

    // Certificates
    if (path === '/certificates' && method === 'GET') {
      return json({ message: 'Get all certificates success', certificates: paginate(CERTIFICATES) });
    }
    if (path.startsWith('/certificates/') && method === 'GET') {
      return json({ message: 'Get certificate success', certificate: CERTIFICATES[0] });
    }
    if (path === '/certificates' && method === 'POST') {
      return json({ message: 'Create certificate success', certificate: CERTIFICATES[0] }, 201);
    }
    if (path.startsWith('/certificates/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update certificate success' : 'Delete certificate success', certificate: CERTIFICATES[0] });
    }

    // Skills
    if (path === '/skills/groups' && method === 'GET') {
      return json({ message: 'Get all skill groups success', skills: paginate(SKILL_GROUPS) });
    }
    if (path.startsWith('/skills/groups/') && method === 'GET') {
      return json({ message: 'Get skill group success', skill: SKILL_GROUPS[0] });
    }
    if (path === '/skills/groups' && method === 'POST') {
      return json({ message: 'Create skill group success', skill: SKILL_GROUPS[0] }, 201);
    }
    if (path.startsWith('/skills/groups/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update skill group success' : 'Delete skill group success', skill: SKILL_GROUPS[0] });
    }
    if (path.startsWith('/skills/items/') && method === 'GET') {
      return json({ message: 'Get skill item success', skill: SKILL_GROUPS[0].items[0] });
    }
    if (path === '/skills/items' && method === 'POST') {
      return json({ message: 'Create skill item success', skill: SKILL_GROUPS[0].items[0] }, 201);
    }
    if (path.startsWith('/skills/items/') && (method === 'POST' || method === 'DELETE')) {
      return json({ message: method === 'POST' ? 'Update skill item success' : 'Delete skill item success', skill: SKILL_GROUPS[0].items[0] });
    }

    // Comments
    if (path === '/comments' && method === 'GET') {
      return json({ message: 'Get all comments success', comments: paginate(COMMENTS) });
    }
    if (path === '/comments' && method === 'POST') {
      return json({ message: 'Create comment success', comment: COMMENTS[0] }, 201);
    }
    if (path.endsWith('/approve') && method === 'PATCH') {
      return json({ message: 'Update comment approval status success', comment: { ...COMMENTS[0], is_approved: true } });
    }
    if (path.startsWith('/comments/') && method === 'DELETE') {
      return json({ message: 'Delete comment success' });
    }

    // Users
    if (path === '/users' && method === 'GET') {
      return json({ message: 'Get all users success', users: paginate(USERS) });
    }
    if (path.startsWith('/users/') && method === 'GET') {
      return json({ message: 'Get user success', user: USERS[1] });
    }
    if (path === '/users' && method === 'POST') {
      return json({ message: 'Create user success', user: USERS[1] }, 201);
    }
    if (path.startsWith('/users/') && (method === 'PUT' || method === 'DELETE')) {
      return json({ message: method === 'PUT' ? 'Update user success' : 'Delete user success', user: USERS[1] });
    }

    return json({ message: 'Not found' }, 404);
  });
}
