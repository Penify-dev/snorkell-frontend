import httpApi from './http.api';

export const updateEmail = async (email: string) => {
  const config = JSON.stringify({
    email,
  });

  return httpApi
    .post('/v1/user/email/update/request', config, {
      headers: { 'Content-Type': 'application/json' },
    })
    .then((data) => data);
};

export const verifyEmail = async (email: string, securityCode: string) => {
  const config = JSON.stringify({
    email,
    code: securityCode,
  });

  return httpApi
    .post('/v1/user/email/update/verify', config, {
      headers: { 'Content-Type': 'application/json' },
    })
    .then((data) => data);
};

export const getReferalID = async (id?: number) =>
  httpApi.get(`/v1/user/referred?user_id=${id}`).then(({ data }) => data);
