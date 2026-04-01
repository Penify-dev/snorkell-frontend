import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';

// no lazy loading for auth pages to avoid flickering
const AuthLayout = React.lazy(() => import('@app/components/layouts/AuthLayout/AuthLayout'));

import MainLayout from '@app/components/layouts/main/MainLayout/MainLayout';
import ProfileLayout from '@app/components/profile/ProfileLayout';
import RequireAuth from '@app/components/router/RequireAuth';
import { withLoading } from '@app/hocs/withLoading.hoc';
import CouponsPage from '@app/pages/DashboardPages/CouponPage/CouponsPage';
import ApiKeysPage from '@app/pages/DashboardPages/ApiKeyPage/ApiKeysPage';
import JobsPage from '@app/pages/DashboardPages/JobsPage/JobsPage';
import LoginPage from '@app/pages/AuthPages/LoginPage/LoginPage';
import SignUpPage from '@app/pages/AuthPages/SignUpPage/SignUpPage';
import ForgotPasswordPage from '@app/pages/AuthPages/ForgotPasswordPage/ForgotPasswordPage';
import SecurityCodePage from '@app/pages/AuthPages/SecurityCodePage/SecurityCodePage';
import NewPasswordPage from '@app/pages/AuthPages/NewPasswordPage/NewPasswordPage';
import LockPage from '@app/pages/AuthPages/LockPage/LockPage';
import DocGenDashboardPage from '@app/pages/DashboardPages/DocGenDashboardPage/DocGenDashboardPage';
import { RapidLogin } from '../auth/RapidLogin/RapidLogin';
import GoogleOauthPage from '@app/pages/AuthPages/GoogleOAuthPage/GoogleOAuthPage';
import GithubOAuthPage from '@app/pages/AuthPages/GithubOAuthPage/GithubOAuthPage';
import DocGenContentPage from '@app/pages/DashboardPages/DocGenDashboardPage/DocGenContentPage/DocGenContentPage';
import DocGenOrgPage from '@app/pages/DashboardPages/DocGenDashboardPage/DocGenOrgPage/DocGenOrgPage';
import AnalyzePage from '@app/pages/DashboardPages/DocGenDashboardPage/RepoPages/AnalyzePage';
import DocufyPage from '@app/pages/DashboardPages/DocGenDashboardPage/RepoPages/DocufyPage';
import SecurityPage from '@app/pages/DashboardPages/DocGenDashboardPage/RepoPages/SecurityPage';
import { LocalHostLogin } from '../auth/LocalHostLogin/LocalHostLogin';
import { trackPageView } from '@app/config/mixpanel';
import { trackGAPageView } from '@app/config/ga';
import { useAppSelector } from '@app/hooks/reduxHooks.ts';

const ServerErrorPage = React.lazy(() => import('@app/pages/ServerErrorPage'));
const Error404Page = React.lazy(() => import('@app/pages/Error404Page'));
const PersonalInfoPage = React.lazy(
  () => import('@app/pages/DashboardPages/ProfilePage/PersonalInfoPage')
);
const SecuritySettingsPage = React.lazy(
  () => import('@app/pages/AuthPages/SecuritySettingsPage/SecuritySettingsPage')
);
const PaymentsPage = React.lazy(() => import('@app/pages/DashboardPages/PaymentPage/PaymentsPage'));
const UpgradePlanPage = React.lazy(() => import('@app/pages/DashboardPages/ProfilePage/UpgradePlanPage'));
const TransactionsPage = React.lazy(() => import('@app/pages/DashboardPages/ProfilePage/TransactionsPage'));
const Logout = React.lazy(() => import('./Logout'));

export const DASHBOARD_PATH = '/';
export const DOC_GEN_DASHBOARD_PATH = '/repositories';
export const DOC_GEN_DASHBOARD_REPO_PATH = `${DOC_GEN_DASHBOARD_PATH}/:vendor/:orgName/:repoName/`;
export const DOC_GEN_DASHBOARD_ORG_PATH = `${DOC_GEN_DASHBOARD_PATH}/:vendor/:orgName`;

export const JOBS_DASHBOARD_PATH = '/jobs';
export const API_KEYS_DASHBOARD_PATH = '/penify-api-keys';
export const COUPONS_DASHBOARD_PATH = '/redeem-coupon';

const ServerError = withLoading(ServerErrorPage);
const Error404 = withLoading(Error404Page);

// Profile
const PersonalInfo = withLoading(PersonalInfoPage);
const SecuritySettings = withLoading(SecuritySettingsPage);
const Payments = withLoading(PaymentsPage);
const UpgradePlan = withLoading(UpgradePlanPage);
const Transactions = withLoading(TransactionsPage);

// Dashboard
const DocGenDashboard = withLoading(DocGenDashboardPage);
const DocGenContent = withLoading(DocGenContentPage);
const DocGenListOrgs = withLoading(DocGenOrgPage);
const ApiKeys = withLoading(ApiKeysPage);
const Coupons = withLoading(CouponsPage);
const Jobs = withLoading(JobsPage);

// Auth
const AuthLayoutFallback = withLoading(AuthLayout);
const LogoutFallback = withLoading(Logout);

const RapidLoginAuth = withLoading(RapidLogin);
const LocalHostLoginAuth = withLoading(LocalHostLogin);
const GoogleOauth = withLoading(GoogleOauthPage);
const GithubOauth = withLoading(GithubOAuthPage);

const PageViewTracker: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const user = useAppSelector(state => state.user.user);

  useEffect(() => {
    trackPageView(location.pathname, user);
    trackGAPageView(location.pathname);
  }, [location, user]);

  return <>{children}</>;
};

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
      <PageViewTracker>
        <Routes>
          <Route path={DASHBOARD_PATH} element={protectedLayout}>
            <Route index element={<Redirector to={DOC_GEN_DASHBOARD_PATH} />} />
            <Route
              path={DOC_GEN_DASHBOARD_PATH}
              element={
                <RequireAuth>
                  <DocGenDashboard />
                </RequireAuth>
              }
            />

            <Route
              path={DOC_GEN_DASHBOARD_REPO_PATH}
              element={
                <RequireAuth>
                  <DocGenContent />
                </RequireAuth>
              }
            />

            <Route
              path={`${DOC_GEN_DASHBOARD_PATH}/:vendor/:orgName/:repoName/analyze`}
              element={
                <RequireAuth>
                  <AnalyzePage />
                </RequireAuth>
              }
            />

            <Route
              path={`${DOC_GEN_DASHBOARD_PATH}/:vendor/:orgName/:repoName/docufy`}
              element={
                <RequireAuth>
                  <DocufyPage />
                </RequireAuth>
              }
            />

            <Route
              path={`${DOC_GEN_DASHBOARD_PATH}/:vendor/:orgName/:repoName/security`}
              element={
                <RequireAuth>
                  <SecurityPage />
                </RequireAuth>
              }
            />

            <Route
              path={`${DOC_GEN_DASHBOARD_REPO_PATH}lro`}
              element={
                <RequireAuth>
                  <DocGenContent />
                </RequireAuth>
              }
            />

            <Route
              path={DOC_GEN_DASHBOARD_ORG_PATH}
              element={
                <RequireAuth>
                  <DocGenListOrgs />
                </RequireAuth>
              }
            />

            <Route
              path={API_KEYS_DASHBOARD_PATH}
              element={
                <RequireAuth>
                  <ApiKeys />
                </RequireAuth>
              }
            />

            <Route
              path={COUPONS_DASHBOARD_PATH}
              element={
                <RequireAuth>
                  <Coupons />
                </RequireAuth>
              }
            />
            
            <Route
              path={JOBS_DASHBOARD_PATH}
              element={
                <RequireAuth>
                  <Jobs />
                </RequireAuth>
              }
            />
            
            <Route
              path={`${JOBS_DASHBOARD_PATH}/:jobId`}
              element={
                <RequireAuth>
                  <Jobs />
                </RequireAuth>
              }
            />

            <Route path="server-error" element={<ServerError />} />
            <Route path="404" element={<Error404 />} />
            <Route path="profile" element={<ProfileLayout />}>
              <Route path="personal-info" element={<PersonalInfo />} />
              <Route path="security-settings" element={<SecuritySettings />} />
              <Route path="payments" element={<Payments />} />
              <Route path="upgrade-plan" element={<UpgradePlan />} />
              <Route path="transactions" element={<Transactions />} />
            </Route>
          </Route>
          <Route path="/auth" element={<AuthLayoutFallback />}>
            <Route path="login" element={<LoginPage />} />
            <Route path="rapid/login" element={<RapidLoginAuth />} />
            <Route path="localhost/login" element={<LocalHostLoginAuth />} />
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
            <Route path="google" element={<GoogleOauth />} />
            <Route path="github" element={<GithubOauth />} />
          </Route>
          <Route path="/logout" element={<LogoutFallback />} />
        </Routes>
      </PageViewTracker>
    </BrowserRouter>
  );
};
