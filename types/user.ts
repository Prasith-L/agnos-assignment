export type Gender = 'male' | 'female' | 'other';

export interface UserData {
  id: string;
  sessionId?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthday: string;
  phoneNumber: string;
  email: string;
  gender: Gender;
  address: string;
  preferredLanguage: string;
  nationality: string;
  religion: string;
  emergencyContactName?: string;
  emergencyContactRelationship?: string;
  timestamp: number;
  isLive?: boolean;
}

export type userType = 'user' | 'staff'

export interface UserInfo {
  id: string;
  role: userType;
  name: string;
  joinedAt: number;
}
