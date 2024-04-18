export interface UserUpdateModel {
  id: number;
  firstName: string;
  lastName: string;
  imgUrl: string;
  userName: string;
  email?: string;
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
}
