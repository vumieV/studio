export type PersonalDetails = {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  linkedin: string;
  website: string;
  summary: string;
  profilePicture?: string | null;
};

export type WorkExperience = {
  id: string;
  jobTitle: string;
  company: string;
  location: string;
  startDate: string;
  endDate:string;
  responsibilities: string[];
};

export type Education = {
  id:string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
};

export type Skill = {
  id: string;
  name: string;
};

export type ProfileData = {
  personal: PersonalDetails;
  experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
};
