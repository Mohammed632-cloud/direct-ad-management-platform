/**
 * ContactPerson
 * 
 * Shared type for representing contact person information
 * across different features (Education advisors, Media organization contacts, SaaS account managers, etc.)
 */

export interface ContactPerson {
  name: string
  email: string
  phone?: string
}



