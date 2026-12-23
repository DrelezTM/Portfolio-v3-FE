import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage';

const ArticlesPage = lazy(() => import('./pages/ArticlesPage'));
const ArticleDetailPage = lazy(() => import('./pages/ArticleDetailPage'));
const CategoriesPage = lazy(() => import('./pages/CategoriesPage'));
const CategoryDetailPage = lazy(() => import('./pages/CategoryDetailPage'));
const TagsPage = lazy(() => import('./pages/TagsPage'));
const TagDetailPage = lazy(() => import('./pages/TagDetailPage'));
const LoginPage = lazy(() => import('./pages/LoginPage'));
const RegisterPage = lazy(() => import('./pages/RegisterPage'));
const DashboardLayout = lazy(() => import('./components/dashboard/DashboardLayout'));
const DashboardOverview = lazy(() => import('./pages/dashboard/DashboardOverview'));
const ArticleIndex = lazy(() => import('./pages/dashboard/articles/ArticleIndex'));
const ArticleForm = lazy(() => import('./pages/dashboard/articles/ArticleForm'));
const ProjectIndex = lazy(() => import('./pages/dashboard/projects/ProjectIndex'));
const ProjectForm = lazy(() => import('./pages/dashboard/projects/ProjectForm'));
const JourneyIndex = lazy(() => import('./pages/dashboard/journeys/JourneyIndex'));
const JourneyForm = lazy(() => import('./pages/dashboard/journeys/JourneyForm'));
const CertificateIndex = lazy(() => import('./pages/dashboard/certificates/CertificateIndex'));
const CertificateForm = lazy(() => import('./pages/dashboard/certificates/CertificateForm'));
const CategoryIndex = lazy(() => import('./pages/dashboard/categories/CategoryIndex'));
const CategoryForm = lazy(() => import('./pages/dashboard/categories/CategoryForm'));
const TagIndex = lazy(() => import('./pages/dashboard/tags/TagIndex'));
const TagForm = lazy(() => import('./pages/dashboard/tags/TagForm'));
const CommentIndex = lazy(() => import('./pages/dashboard/comments/CommentIndex'));
const SkillIndex = lazy(() => import('./pages/dashboard/skills/SkillIndex'));
const SkillGroupForm = lazy(() => import('./pages/dashboard/skills/SkillGroupForm'));
const SkillItemForm = lazy(() => import('./pages/dashboard/skills/SkillItemForm'));
const UserIndex = lazy(() => import('./pages/dashboard/users/UserIndex'));
const UserForm = lazy(() => import('./pages/dashboard/users/UserForm'));

function PageFallback() {
    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary border-t-transparent" />
        </div>
    );
}

function AdminRoute() {
    const { isAdmin } = useAuth();
    return isAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Suspense fallback={<PageFallback />}>
                    <Routes>
                        <Route path="/" element={<HomePage />} />
                        <Route path="/articles" element={<ArticlesPage />} />
                        <Route path="/articles/:slug" element={<ArticleDetailPage />} />
                        <Route path="/categories" element={<CategoriesPage />} />
                        <Route path="/categories/:slug" element={<CategoryDetailPage />} />
                        <Route path="/tags" element={<TagsPage />} />
                        <Route path="/tags/:slug" element={<TagDetailPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />

                        <Route path="/dashboard" element={<DashboardLayout />}>
                            <Route index element={<DashboardOverview />} />

                            <Route path="articles" element={<ArticleIndex />} />
                            <Route path="articles/create" element={<ArticleForm />} />
                            <Route path="articles/:id/edit" element={<ArticleForm />} />

                            <Route path="categories" element={<CategoryIndex />} />
                            <Route path="categories/create" element={<CategoryForm />} />
                            <Route path="categories/:id/edit" element={<CategoryForm />} />

                            <Route path="tags" element={<TagIndex />} />
                            <Route path="tags/create" element={<TagForm />} />
                            <Route path="tags/:id/edit" element={<TagForm />} />

                            <Route path="comments" element={<CommentIndex />} />

                            <Route element={<AdminRoute />}>
                                <Route path="projects" element={<ProjectIndex />} />
                                <Route path="projects/create" element={<ProjectForm />} />
                                <Route path="projects/:id/edit" element={<ProjectForm />} />

                                <Route path="journeys" element={<JourneyIndex />} />
                                <Route path="journeys/create" element={<JourneyForm />} />
                                <Route path="journeys/:id/edit" element={<JourneyForm />} />

                                <Route path="certificates" element={<CertificateIndex />} />
                                <Route path="certificates/create" element={<CertificateForm />} />
                                <Route path="certificates/:id/edit" element={<CertificateForm />} />

                                <Route path="skills" element={<SkillIndex />} />
                                <Route path="skills/groups/create" element={<SkillGroupForm />} />
                                <Route path="skills/groups/:id/edit" element={<SkillGroupForm />} />
                                <Route path="skills/items/create" element={<SkillItemForm />} />
                                <Route path="skills/items/:id/edit" element={<SkillItemForm />} />

                                <Route path="users" element={<UserIndex />} />
                                <Route path="users/create" element={<UserForm />} />
                                <Route path="users/:id/edit" element={<UserForm />} />
                            </Route>
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </Suspense>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
