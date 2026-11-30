export interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  position: string;
  sector: string;
  challenge: string;
  context: string;
}

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormData, string>>;

export interface InquiryValidationResult {
  isValid: boolean;
  errors: InquiryFieldErrors;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const INITIAL_INQUIRY_FORM: InquiryFormData = {
  name: '',
  email: '',
  company: '',
  position: '',
  sector: '',
  challenge: '',
  context: '',
};

export function validateInquiryForm(
  data: InquiryFormData
): InquiryValidationResult {
  const errors: InquiryFieldErrors = {};

  if (!data.name.trim() || data.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const trimmedEmail = data.email.trim();
  if (!trimmedEmail) {
    errors.email = 'Please provide a business email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address (e.g. name@company.com).';
  }

  if (!data.company.trim() || data.company.trim().length < 2) {
    errors.company = 'Please enter your company or plant name.';
  }

  if (!data.position.trim()) {
    errors.position = 'Please enter your role or title.';
  }

  if (!data.sector.trim()) {
    errors.sector = 'Please select your manufacturing sector.';
  }

  if (!data.challenge.trim()) {
    errors.challenge = 'Please select or describe your primary operational challenge.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatInquiryBrief(data: InquiryFormData): string {
  const lines = [
    `Name: ${data.name.trim()}`,
    `Business Email: ${data.email.trim()}`,
    `Company: ${data.company.trim()}`,
    `Position: ${data.position.trim()}`,
    `Manufacturing Sector: ${data.sector.trim()}`,
    `Primary Operational Challenge: ${data.challenge.trim()}`,
  ];

  if (data.context.trim()) {
    lines.push(`Additional Context: ${data.context.trim()}`);
  }

  return lines.join('\n');
}
