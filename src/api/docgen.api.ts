import httpApi from './http.api';

function buildDocGenData(accessKey: string, orgName: string, repoName: string) {
  return {
    repo_access_key: accessKey,
    git_repo: {
      repo_name: repoName,
      organization_name: orgName,
    },
    vendor: 'GITHUB',
  };
}

export const triggerDocStringForEntireRepository = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);

  const url = `/api/v1/git/generate/repo/doc/status`;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getDocStringForEntireRepositoryStatus = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<string> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);

  const url = `/api/v1/git/generate/repo/doc/status`;
  return httpApi.post<string>(url, { ...data }).then(({ data }) => data);
};

export const triggerAPIDoc = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
  github_login_id: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/app/github/start/repo/documentation?orgName=${orgName}&repoAccessKey=${repoAccessKey}&repoName=${repoName}&user_github_login_id=${github_login_id}`;
  return httpApi.get<{ message: string; in_progress: boolean }>(url).then(({ data }) => data);
};

export const getAPIDocStatus = (orgName: string, repoAccessKey: number, repoName: string): Promise<string> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/app/github/status/repo/documentation?orgName=${orgName}&repoAccessKey=${repoAccessKey}&repoName=${repoName}`;
  return httpApi.get<string>(url).then(({ data }) => data);
};

export const triggerArchDoc = (
  orgName: string,
  repoAccessKey: number,
  repoName: string,
): Promise<{ message: string; in_progress: boolean }> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/arch/doc`;
  return httpApi.post<{ message: string; in_progress: boolean }>(url, { ...data }).then(({ data }) => data);
};

export const getArchDocStatus = (orgName: string, repoAccessKey: number, repoName: string): Promise<string> => {
  const data = buildDocGenData(`${repoAccessKey}`, orgName, repoName);
  const url = `/v1/git/generate/arch/doc/status`;
  return httpApi.post<string>(url, { ...data }).then(({ data }) => data); // Extract the message property
};
