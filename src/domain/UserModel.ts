export interface UserModel {
  id: number;
  firstName: string;
  lastName: string;
  imgUrl: string;
  userName: string;
  email?: {
    name: string;
    verified: boolean;
  };
  phone: {
    number: string;
    verified: boolean;
  };
  gender: 'male' | 'female' | 'other';
  birthday: string;
  lang: 'en' | 'de';
  country: string;
  city: string;
  address: string;
  zipcode: number;
  githubLoginId?: string;
  googleLoginId?: string;
  userRole: string;
  planType: string;
  referredBy: number | null;
  isVerified?: boolean;
  countRepoGen: number;
  connectedVendors: string[]; // the values are GITHUB, GITLAB, BITBUCKET, AZUREDEVOPS
  onboardingChannel: string; // the value is 'email' or 'chat'
  timeCreated: string;
}
