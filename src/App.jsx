import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './pages/HomePage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import CategoriesPage from './pages/CategoriesPage';
import TagsPage from './pages/TagsPage';
import TechnologiesPage from './pages/TechnologiesPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './components/dashboard/DashboardLayout';
import DashboardOverview from './pages/dashboard/DashboardOverview';
import ArticleIndex from './pages/dashboard/articles/ArticleIndex';
import ArticleForm from './pages/dashboard/articles/ArticleForm';
import ProjectIndex from './pages/dashboard/projects/ProjectIndex';
import ProjectForm from './pages/dashboard/projects/ProjectForm';
import JourneyIndex from './pages/dashboard/journeys/JourneyIndex';
import JourneyForm from './pages/dashboard/journeys/JourneyForm';
import CertificateIndex from './pages/dashboard/certificates/CertificateIndex';
import CertificateForm from './pages/dashboard/certificates/CertificateForm';
import CategoryIndex from './pages/dashboard/categories/CategoryIndex';
import CategoryForm from './pages/dashboard/categories/CategoryForm';
import TagIndex from './pages/dashboard/tags/TagIndex';
import TagForm from './pages/dashboard/tags/TagForm';
import TechnologyIndex from './pages/dashboard/technologies/TechnologyIndex';
import TechnologyForm from './pages/dashboard/technologies/TechnologyForm';
import CommentIndex from './pages/dashboard/comments/CommentIndex';
import SkillIndex from './pages/dashboard/skills/SkillIndex';
import SkillGroupForm from './pages/dashboard/skills/SkillGroupForm';
import SkillItemForm from './pages/dashboard/skills/SkillItemForm';
import UserIndex from './pages/dashboard/users/UserIndex';
import UserForm from './pages/dashboard/users/UserForm';

function AdminRoute() {
    const { isAdmin } = useAuth();
    return isAdmin ? <Outlet /> : <Navigate to="/dashboard" replace />;
}

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/articles" element={<ArticlesPage />} />
                    <Route path="/articles/:slug" element={<ArticleDetailPage />} />
                    <Route path="/categories" element={<CategoriesPage />} />
                    <Route path="/tags" element={<TagsPage />} />
                    <Route path="/technologies" element={<TechnologiesPage />} />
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

                            <Route path="tags" element={<TagIndex />} />
                            <Route path="tags/create" element={<TagForm />} />
                            <Route path="tags/:id/edit" element={<TagForm />} />

                            <Route path="technologies" element={<TechnologyIndex />} />
                            <Route path="technologies/create" element={<TechnologyForm />} />
                            <Route path="technologies/:id/edit" element={<TechnologyForm />} />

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
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
