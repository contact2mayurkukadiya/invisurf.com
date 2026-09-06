export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  description: string;
  status: 'new' | 'reviewed';
  createdAt: string;
}

export interface PlatformBuild {
  id: 'windows' | 'mac';
  platformName: string;
  fileName: string;
  size: string;
  version: string;
  requirements: string;
  instructions: string[];
}
