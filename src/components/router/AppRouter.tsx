import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';

// no lazy loading for auth pages to avoid flickering
const AuthLayout = React.lazy(() => import('@app/components/layouts/AuthLayout/AuthLayout'));
import LoginPage from '@app/pages/LoginPage';
import SignUpPage from '@app/pages/SignUpPage';
import ForgotPasswordPage from '@app/pages/ForgotPasswordPage';
import SecurityCodePage from '@app/pages/SecurityCodePage';
import NewPasswordPage from '@app/pages/NewPasswordPage';
import LockPage from '@app/pages/LockPage';

import MainLayout from '@app/components/layouts/main/MainLayout/MainLayout';
import ProfileLayout from '@app/components/profile/ProfileLayout';
import RequireAuth from '@app/components/router/RequireAuth';
import { withLoading } from '@app/hocs/withLoading.hoc';
import ApiKeysPage from '@app/pages/ApiKeys/ApiKeysPage';
import CouponsPage from '@app/pages/coupons/CouponsPage';
import GoogleOauth from '@app/pages/oauth/GoogleOauth';
import GithubOauth from '@app/pages/oauth/GithubOauth';
import RapidLogin from '@app/pages/RapidLogin';
import DocGenDashboardPage from '@app/pages/DashboardPages/SnorkellDashboardPages/DocGenDashboardPage';
import DocGenChartPage from '@app/pages/DashboardPages/SnorkellDashboardPages/DocGenChartPage';
import CodingAssistantDashboardPage from '@app/pages/DashboardPages/SnorkellDashboardPages/CodingAssistantDashboardPage';
import DocGenRepoDashboardPage from '@app/pages/DashboardPages/SnorkellDashboardPages/DocGenRepoDashboardPage';

const ServerErrorPage = React.lazy(() => import('@app/pages/ServerErrorPage'));
const Error404Page = React.lazy(() => import('@app/pages/Error404Page'));
const AdvancedFormsPage = React.lazy(() => import('@app/pages/AdvancedFormsPage'));
const PersonalInfoPage = React.lazy(() => import('@app/pages/PersonalInfoPage'));
const SecuritySettingsPage = React.lazy(() => import('@app/pages/SecuritySettingsPage'));
const NotificationsPage = React.lazy(() => import('@app/pages/NotificationsPage'));
const PaymentsPage = React.lazy(() => import('@app/pages/PaymentsPage'));
const Logout = React.lazy(() => import('./Logout'));

export const SNORKELL_DASHBOARD_PATH = '/';
export const SNORKELL_DASHBOARD = '/snorkell-dashboard';
export const DOC_GEN_DASHBOARD = '/documentation-generator-dashboard';
export const CODING_ASSIST_DASHBOARD = '/coding-assistant-dashboard';
export const API_KEYS_DASHBOARD = '/snorkell-api-keys';
export const COUPONS_DASHBOARD = '/redeem-coupons';

const DocGenDashboard = withLoading(DocGenDashboardPage);
const DocGenRepoDashboard = withLoading(DocGenRepoDashboardPage);
const DocGenChart = withLoading(DocGenChartPage);
const CodingAssistantDashboard = withLoading(CodingAssistantDashboardPage);
const ApiKeysDashboard = withLoading(ApiKeysPage);
const AdvancedForm = withLoading(AdvancedFormsPage);
const CouponsDashboard = withLoading(CouponsPage);

const ServerError = withLoading(ServerErrorPage);
const Error404 = withLoading(Error404Page);

// Profile
const PersonalInfo = withLoading(PersonalInfoPage);
const SecuritySettings = withLoading(SecuritySettingsPage);
const Notifications = withLoading(NotificationsPage);
const Payments = withLoading(PaymentsPage);

const AuthLayoutFallback = withLoading(AuthLayout);
const LogoutFallback = withLoading(Logout);
const GoogleOauthPage = withLoading(GoogleOauth);
const GithubOauthPage = withLoading(GithubOauth);
const RapidLoginPage = withLoading(RapidLogin);

const Redirector: React.FC<{ to: string }> = ({ to }) => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(to);
  }, [navigate, to]);

  return null;
};

export const AppRouter: React.FC = () => {
  const protectedLayout = (
    <RequireAuth>
      <MainLayout />
    </RequireAuth>
  );

  return (
    <BrowserRouter>
      <Routes>
        <Route path={SNORKELL_DASHBOARD_PATH} element={protectedLayout}>
          <Route index element={<Redirector to="/documentation-generator-dashboard" />} />
          <Route
            path={DOC_GEN_DASHBOARD}
            element={
              <RequireAuth>
                <DocGenDashboard />
              </RequireAuth>
            }
          />
          <Route
            path="/documentation-generator-dashboard/github"
            element={<Redirector to="/documentation-generator-dashboard" />}
          />
          <Route
            path="/documentation-generator-dashboard/github/:orgName/:repoName/"
            element={
              <RequireAuth>
                <RequireAuth>
                  <DocGenChart />
                </RequireAuth>
              </RequireAuth>
            }
          />
          <Route
            path="/documentation-generator-dashboard/github/:orgName"
            element={
              <RequireAuth>
                <RequireAuth>
                  <DocGenRepoDashboard />
                </RequireAuth>
              </RequireAuth>
            }
          />
          <Route
            path={CODING_ASSIST_DASHBOARD}
            element={
              <RequireAuth>
                <CodingAssistantDashboard />
              </RequireAuth>
            }
          />
          <Route
            path={API_KEYS_DASHBOARD}
            element={
              <RequireAuth>
                <ApiKeysDashboard />
              </RequireAuth>
            }
          />
          <Route
            path={COUPONS_DASHBOARD}
            element={
              <RequireAuth>
                <CouponsDashboard />
              </RequireAuth>
            }
          />
          <Route path="forms">
            <Route path="advanced-forms" element={<AdvancedForm />} />
          </Route>
          <Route path="server-error" element={<ServerError />} />
          <Route path="404" element={<Error404 />} />
          <Route path="profile" element={<ProfileLayout />}>
            <Route path="personal-info" element={<PersonalInfo />} />
            <Route path="security-settings" element={<SecuritySettings />} />
            <Route path="notifications" element={<Notifications />} />
            <Route path="payments" element={<Payments />} />
          </Route>
        </Route>
        <Route path="/auth" element={<AuthLayoutFallback />}>
          <Route path="login" element={<LoginPage />} />
          <Route path="rapid/login" element={<RapidLoginPage />} />
          <Route path="sign-up" element={<SignUpPage />} />
          <Route
            path="lock"
            element={
              <RequireAuth>
                <LockPage />
              </RequireAuth>
            }
          />
          <Route path="forgot-password" element={<ForgotPasswordPage />} />
          <Route path="security-code" element={<SecurityCodePage />} />
          <Route path="new-password" element={<NewPasswordPage />} />
        </Route>
        <Route path="/oauth" element={<AuthLayoutFallback />}>
          <Route path="google" element={<GoogleOauthPage />} />
          <Route path="github" element={<GithubOauthPage />} />
        </Route>
        <Route path="/logout" element={<LogoutFallback />} />
      </Routes>
    </BrowserRouter>
  );
};
