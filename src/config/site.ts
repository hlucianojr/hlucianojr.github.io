export interface Testimonial {
  quote: string;
  quoteEs?: string;
  author: string;
  role: string;
  company: string;
  location?: string;
}

export const siteConfig = {
  siteUrl: 'https://hlucianojr.github.io',
  brand: {
    name: 'Hector Luciano',
    monogram: 'HL',
    yearsExperience: '26+',
    taglineEn: 'AI Training, Integration Architecture & Workflows for Tampa Bay Small Businesses',
    taglineEs: 'Entrenamiento, Arquitectura e Integración de IA para Pequeñas Empresas en Tampa Bay',
  },
  location: {
    city: 'Tampa',
    state: 'FL',
    region: 'Tampa Bay',
    areaServed: [
      'Tampa, FL',
      'St. Petersburg, FL',
      'Clearwater, FL',
      'Hillsborough County, FL',
      'Pinellas County, FL',
      'Brandon, FL',
      'Wesley Chapel, FL',
    ],
  },
  profile: {
    /**
     * Drop your headshot at `public/images/hector.jpg` and flip this to `true`
     * to display your photo on the About page instead of the HL monogram.
     */
    hasHeadshot: false,
    headshotPath: '/images/hector.jpg',
    headshotAlt: 'Hector Luciano, Principal AI Solutions Architect & Trainer in Tampa Bay, FL',
  },
  contact: {
    /**
     * Replace with your live Calendly, Cal.com, or Google Calendar Appointment Schedule URL.
     * While empty, booking CTAs route cleanly to the localized /contact page.
     */
    bookingUrl: '',
    /**
     * Replace with your Formspree endpoint (e.g. "https://formspree.io/f/your-id")
     * or Web3Forms endpoint ("https://api.web3forms.com/submit").
     * While empty, the form validates cleanly and offers an instant pre-filled email draft.
     */
    formAction: '',
    /**
     * Optional: if using Web3Forms, add your public access key here.
     */
    web3formsKey: '',
    /**
     * Replace with your preferred consulting business email (e.g. "hector@yourdomain.com").
     */
    email: 'hello@hlucianojr.com',
    linkedinUrl: 'https://linkedin.com/in/hlucianojr',
    githubUrl: 'https://github.com/hlucianojr',
  },
  analytics: {
    /**
     * Optional: Plausible domain (e.g. "hlucianojr.github.io") to inject lightweight analytics.
     */
    plausibleDomain: '',
  },
  /**
   * Dormant Testimonials section: stays hidden until you add verified client quotes here.
   */
  testimonials: [] as Testimonial[],
};
