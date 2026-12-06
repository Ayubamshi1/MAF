/**
 * ALL website photos are listed here, in one place.
 *
 * Every slot below points to its own .webp file in public/images/ (see IMAGE-CHECKLIST.csv).
 * Until a file exists, that spot shows a plain blue box (or the placeholder if you copied it).
 * To use your own photo:
 *   1. Copy the file into  public/images/   (for example  public/images/hero-banner.webp)
 *   2. Change the `src` of that slot below to  '/images/hero-banner.webp'
 *   3. Update the `alt` text to describe the photo (important for accessibility and SEO)
 *   4. Optional: `position` sets which part stays visible when the photo is cropped,
 *      for example 'center top' to keep faces in view.
 *
 * Tips: use landscape photos for banners (about 1920x1080), keep each file under about 250 KB
 * (WebP or compressed JPG), and only use photos you have permission to publish.
 * Always get consent before publishing photos of people, especially children.
 */
export interface ImageSlot {
  src: string
  alt: string
  position?: string
  width?: number
  height?: number
}

export interface GalleryItem extends ImageSlot {
  caption: string
  category: string
}

const PLACEHOLDER = '/images/placeholder.webp'
const slot = (alt: string, position?: string): ImageSlot => ({ src: PLACEHOLDER, alt, position, width: 1600, height: 1200 })
const gi = (alt: string, caption: string, category: string, position?: string): GalleryItem => ({ ...slot(alt, position), caption, category })
/** Your own photo: photo('file-name.jpg', 'what the photo shows', 'center top'). Put the file in public/images/ */
const photo = (file: string, alt: string, position?: string): ImageSlot => ({ src: `/images/${file}`, alt, position, width: 1600, height: 1200 })
export const IMAGES = {
  // ---- Large banners (landscape, about 1920x1080) ----
  hero: photo('hero-banner.webp', 'Volunteers and community members working together'),
  pageHero: photo('page-banner.webp', 'Community members at a Margaret Amshi Foundation event'),
  donateHero: photo('donate-banner.webp', 'Families supported by gifts to Margaret Amshi Foundation'),
  contactHero: photo('contact-banner.webp', 'The Margaret Amshi Foundation team meeting community members'),
  partner: photo('partner-banner.webp', 'Partners and volunteers collaborating on a community project'),

  // ---- Home page: about section (portrait about 800x1000, square about 800x800) ----
 aboutMain: { src: '/images/whoweareone.webp', alt: 'Foundation staff speaking with community leaders', position: 'center top', width: 1000, height: 1250 },
  aboutSecondary: { src: '/images/whowearetwo.webp', alt: 'A volunteer helping a student with schoolwork', width: 800, height: 800 },

  // ---- Side images (landscape about 1200x800) ----
  values: photo('values-side.webp', 'The foundation team gathered for a community planning session'),
  updates: photo('updates-side.webp', 'Community members reading updates on their phones'),
  contactSide: photo('contact-side.webp', 'Our office team ready to help'),
  donateSide: photo('donate-side.webp', 'A gift helping families and communities'),
  generic: photo('general-fallback.webp', 'Community programs by Margaret Amshi Foundation'),

  // ---- Ways to give (landscape about 800x500) ----
  ways: {
    online: photo('ways-online.webp', 'A supporter giving online from a phone'),
    bank: photo('ways-bank.webp', 'A supporter making a bank transfer'),
    fundraise: photo('ways-fundraise.webp', 'Friends fundraising together for a cause'),
    partner: photo('ways-partner.webp', 'Business partners shaking hands'),
  } as Record<string, ImageSlot>,

  // ---- Program cards and pages (landscape about 1200x750) ----
  programs: {
    fundraising: photo('program-fundraising.webp', 'Community members at a fundraising campaign'),
    grants: photo('program-grants.webp', 'A community project funded by a foundation grant'),
    scholarships: photo('program-scholarships.webp', 'Students in uniform smiling at school'),
    'cooperative-society': photo('program-cooperative-society.webp', 'Cooperative society members at a savings meeting'),
    'youth-empowerment': photo('program-youth-empowerment.webp', 'Young people learning new skills together'),
    'womens-empowerment': photo('program-womens-empowerment.webp', 'Women entrepreneurs running a small business'),
    'support-for-the-elderly': photo('program-support-for-the-elderly.webp', 'A volunteer visiting an older community member'),
    'support-for-vulnerable-children': photo('program-support-for-vulnerable-children.webp', 'Children playing safely at a community centre'),
    'humanitarian-emergencies': photo('program-humanitarian-emergencies.webp', 'Relief supplies being distributed to families'),
    education: photo('program-education.webp', 'Children learning in a classroom'),
    training: photo('program-training.webp', 'Trainees working during a skills course'),
    'coaching-and-mentorship': photo('program-coaching-and-mentorship.webp', 'A mentor coaching a young professional'),
    counselling: photo('program-counselling.webp', 'A counsellor speaking with a client in a calm setting'),
    volunteering: photo('program-volunteering.webp', 'Volunteers wearing foundation T-shirts at an outreach'),
  } as Record<string, ImageSlot>,

  // ---- Impact stories (portrait about 800x1000). Keys match src/content/stories.ts ----
  stories: {
    'amina-tailoring-business': photo('story-amina-tailoring-business.webp', 'Amina at her sewing machine in her shop', 'center top'),
    'chidi-scholarship': photo('story-chidi-scholarship.webp', 'Chidi in his graduation gown', 'center top'),
    'mama-rakiya-care': photo('story-mama-rakiya-care.webp', 'Mama Rakiya smiling at home', 'center top'),
    'flood-response': photo('story-flood-response.webp', 'Families receiving relief supplies after flooding', 'center'),
    'tunde-youth-coding': photo('story-tunde-youth-coding.webp', 'Tunde working on a website at his laptop', 'center top'),
    'hadiza-savings-group': photo('story-hadiza-savings-group.webp', 'Hadiza and her savings group at their market stall', 'center'),
  } as Record<string, ImageSlot>,

  // ---- News covers (landscape about 1200x675). Keys match src/content/news.ts ----
  news: {
    'scholarship-applications-open': photo('news-scholarship-applications-open.webp', 'Students reading scholarship application notices'),
    'digital-skills-graduation': photo('news-digital-skills-graduation.webp', 'Graduates holding certificates at the Digital Skills Bootcamp'),
    'community-health-outreach': photo('news-community-health-outreach.webp', 'Volunteer nurses screening residents at a health outreach'),
    'flood-relief-benue': photo('news-flood-relief-benue.webp', 'Relief supplies being delivered to flooded households'),
    'cooperative-annual-meeting': photo('news-cooperative-annual-meeting.webp', 'Cooperative members voting at their annual meeting'),
    'mentorship-programme-expands': photo('news-mentorship-programme-expands.webp', 'A mentor coaching a young entrepreneur'),
  } as Record<string, ImageSlot>,

  // ---- Event thumbnails (square about 600x600). Keys match src/content/events.ts ----
  events: {
    'community-wellness-day': photo('event-community-wellness-day.webp', 'Families at the Community Wellness Day'),
    'small-business-clinic': photo('event-small-business-clinic.webp', 'Women at a small business clinic'),
    'scholarship-awards-ceremony': photo('event-scholarship-awards-ceremony.webp', 'Scholars receiving awards on stage'),
    'back-to-school-drive': photo('event-back-to-school-drive.webp', 'Students receiving school bags at the back to school drive'),
    'volunteer-appreciation-day': photo('event-volunteer-appreciation-day.webp', 'Volunteers celebrating at the appreciation day'),
    'youth-leadership-summit': photo('event-youth-leadership-summit.webp', 'Young people at the leadership summit'),
  } as Record<string, ImageSlot>,

  // ---- Annual report covers (portrait about 800x1100). Keys match src/content/reports.ts ----
  reports: {
    'annual-report-2025': photo('report-annual-report-2025.webp', 'Cover of the 2025 annual report'),
    'annual-report-2024': photo('report-annual-report-2024.webp', 'Cover of the 2024 annual report'),
    'annual-report-2023': photo('report-annual-report-2023.webp', 'Cover of the 2023 annual report'),
    'half-year-review-2026': photo('report-half-year-review-2026.webp', 'Cover of the 2026 half-year review'),
  } as Record<string, ImageSlot>,

  // ---- Project updates (landscape about 1200x750). Keys match src/content/projects.ts ----
  projects: {
    'back-to-school-2026': photo('project-back-to-school-2026.webp', 'Students at the back to school drive'),
    'benue-flood-recovery': photo('project-benue-flood-recovery.webp', 'Families rebuilding homes after the floods'),
    'digital-skills-cohort-3': photo('project-digital-skills-cohort-3.webp', 'Graduates of the Digital Skills Bootcamp'),
    'womens-market-days': photo('project-womens-market-days.webp', 'Women selling products at a market day'),
    'elderly-weekly-visits': photo('project-elderly-weekly-visits.webp', 'A volunteer visiting an older resident'),
    'scholarship-2026-27': photo('project-scholarship-2026-27.webp', 'Students applying for scholarships'),
  } as Record<string, ImageSlot>,

  // ---- Impact and accountability banners ----
  impactHero: photo('impact-banner.webp', 'Community members celebrating a completed project'),
  transparency: photo('transparency-banner.webp', 'The finance team reviewing the foundation’s accounts'),



  // ---- Founder page ----
  founderHero: photo('founder-banner.webp', 'Dr Margaret Amshi meeting community members', 'center top'),
  founderPortrait: photo('founder.webp', 'Portrait of Dr Margaret Amshi, founder of the foundation', 'center top'),
  founderSecondary: photo('founder-speaking.webp', 'Dr Margaret Amshi speaking with young people', 'center'),
  /** Gallery on the Founder page (about 1200x900 each). Edit the caption and category of every photo. */
  founderGallery: [
    { ...photo('founder-gallery-1.webp', 'Dr Margaret Amshi greeting residents on a community visit'), caption: 'Meeting residents during a community visit', category: 'Community visits' },
    { ...photo('founder-gallery-2.webp', 'Dr Margaret Amshi with students at a partner school'), caption: 'With students at a partner school', category: 'Programs' },
    { ...photo('founder-gallery-3.webp', 'Dr Margaret Amshi speaking on stage at a conference'), caption: 'Speaking at a philanthropy forum', category: 'Speaking and events' },
    { ...photo('founder-gallery-4.webp', 'Dr Margaret Amshi with women entrepreneurs at a market day'), caption: 'With women entrepreneurs at a market day', category: 'Programs' },
    { ...photo('founder-gallery-5.webp', 'Dr Margaret Amshi presenting a scholarship award'), caption: 'Presenting a scholarship award', category: 'Speaking and events' },
    { ...photo('founder-gallery-6.webp', 'Dr Margaret Amshi visiting an older resident at home'), caption: 'Visiting an older resident', category: 'Community visits' },
    { ...photo('founder-gallery-7.webp', 'Dr Margaret Amshi with volunteers at an outreach'), caption: 'Thanking volunteers after an outreach', category: 'Community visits' },
    { ...photo('founder-gallery-8.webp', 'Dr Margaret Amshi at a signing with partners'), caption: 'Signing a partnership agreement', category: 'Speaking and events' },
    { ...photo('founder-gallery-9.webp', 'Dr Margaret Amshi inspecting relief supplies after flooding'), caption: 'Reviewing emergency relief supplies', category: 'Programs' },
  ] as GalleryItem[],

  // ---- About pages ----
  aboutStory: photo('about-story.webp', 'Foundation staff and volunteers with community members'),
  aboutApproach: photo('about-approach.webp', 'A planning meeting between the foundation and local leaders'),
  missionVision: photo('mission-vision.webp', 'A community gathering at sunrise'),

  // ---- People (portrait about 800x1000). Default used when a person has no photo of their own ----
  person: photo('person-default.webp', 'Portrait of a member of the foundation', 'center top'),
  /** Optional per-person photos. Key = the person's slug from src/content/people.ts, for example 'ngozi-adebayo-musa'. */
  people: {
    'dr-margaret-amshi': photo('person-dr-margaret-amshi.webp', 'Portrait of Dr. Margaret Amshi, Executive Director', 'center top'),
    'noro-dams': photo('person-noro-dams.webp', 'Portrait of Noro Dams, Director of Programs', 'center top'),
    'fatima-bello': photo('person-fatima-bello.webp', 'Portrait of Fatima Bello, Director of Finance and Operations', 'center top'),
    'samuel-ekechuku': photo('person-samuel-ekechuku.webp', 'Portrait of Samuel Ekechuku, Director of Partnerships and Fundraising', 'center top'),
    'barr-ibrahim-yakubu': photo('person-barr-ibrahim-yakubu.webp', 'Portrait of Barr. Ibrahim Yakubu, Chairman of the Board', 'center top'),
    'mrs-chiamaka-eze': photo('person-mrs-chiamaka-eze.webp', 'Portrait of Mrs. Chiamaka Eze, Vice Chairperson', 'center top'),
    'mr-tunde-balogun': photo('person-mr-tunde-balogun.webp', 'Portrait of Mr. Tunde Balogun, Treasurer', 'center top'),
    'hajiya-maryam-sani': photo('person-hajiya-maryam-sani.webp', 'Portrait of Hajiya Maryam Sani, Board Secretary', 'center top'),
    'engr-daniel-audu': photo('person-engr-daniel-audu.webp', 'Portrait of Engr. Daniel Audu, Trustee', 'center top'),
    'dr-blessing-amadi': photo('person-dr-blessing-amadi.webp', 'Portrait of Dr. Blessing Amadi, Trustee', 'center top'),
    'aisha-lawal': photo('person-aisha-lawal.webp', 'Portrait of Aisha Lawal, Senior Program Officer, Education', 'center top'),
    'chinedu-nwosu': photo('person-chinedu-nwosu.webp', 'Portrait of Chinedu Nwosu, Program Officer, Youth Empowerment', 'center top'),
    'hadiza-musa': photo('person-hadiza-musa.webp', 'Portrait of Hadiza Musa, Program Officer, Women’s Empowerment', 'center top'),
    'grace-okafor': photo('person-grace-okafor.webp', 'Portrait of Grace Okafor, Safeguarding and Counselling Coordinator', 'center top'),
    'yusuf-garba': photo('person-yusuf-garba.webp', 'Portrait of Yusuf Garba, Monitoring and Evaluation Officer', 'center top'),
    'ifeoma-obi': photo('person-ifeoma-obi.webp', 'Portrait of Ifeoma Obi, Communications Officer', 'center top'),
    'peter-danjuma': photo('person-peter-danjuma.webp', 'Portrait of Peter Danjuma, Volunteer Coordinator', 'center top'),
    'zainab-abdullahi': photo('person-zainab-abdullahi.webp', 'Portrait of Zainab Abdullahi, Cooperative Society Officer', 'center top'),
    'rita-eze': photo('person-rita-eze.webp', 'Portrait of Rita Eze, Administrative Officer', 'center top'),
    'sadiq-ibrahim': photo('person-sadiq-ibrahim.webp', 'Portrait of Sadiq Ibrahim, Accountant', 'center top'),
    'joy-ekong': photo('person-joy-ekong.webp', 'Portrait of Joy Ekong, Field Coordinator', 'center top'),
    'abdulrahman-sule': photo('person-abdulrahman-sule.webp', 'Portrait of Abdulrahman Sule, Logistics Officer', 'center top'),
    'mercy-udo': photo('person-mercy-udo.webp', 'Portrait of Mercy Udo, Social Worker', 'center top'),
    'kelechi-anyanwu': photo('person-kelechi-anyanwu.webp', 'Portrait of Kelechi Anyanwu, ICT and Data Officer', 'center top'),
    'barr-folake-adeyemi': photo('person-barr-folake-adeyemi.webp', 'Portrait of Barr. Folake Adeyemi, Legal Adviser', 'center top'),
    'mr-chukwudi-ibe-fca': photo('person-mr-chukwudi-ibe-fca.webp', 'Portrait of Mr. Chukwudi Ibe, FCA, Auditor and Financial Adviser', 'center top'),
    'dr-halima-aliyu': photo('person-dr-halima-aliyu.webp', 'Portrait of Dr. Halima Aliyu, Medical Adviser', 'center top'),
    'prof-joseph-okeke': photo('person-prof-joseph-okeke.webp', 'Portrait of Prof. Joseph Okeke, Education Adviser', 'center top'),
    'mrs-rahila-dogo': photo('person-mrs-rahila-dogo.webp', 'Portrait of Mrs. Rahila Dogo, Child Safeguarding Adviser', 'center top'),
    'tolu-akinwale': photo('person-tolu-akinwale.webp', 'Portrait of Tolu Akinwale, Volunteer Tutor', 'center top'),
    'nurse-patience-ogar': photo('person-nurse-patience-ogar.webp', 'Portrait of Nurse Patience Ogar, Health Outreach Volunteer', 'center top'),
    'ahmed-kabir': photo('person-ahmed-kabir.webp', 'Portrait of Ahmed Kabir, Mentor', 'center top'),
    'esther-bako': photo('person-esther-bako.webp', 'Portrait of Esther Bako, Outreach Volunteer', 'center top'),
    'chidozie-nnaji': photo('person-chidozie-nnaji.webp', 'Portrait of Chidozie Nnaji, Photographer and Storyteller', 'center top'),
    'amara-obiora': photo('person-amara-obiora.webp', 'Portrait of Amara Obiora, Skills Trainer', 'center top'),
  } as Record<string, ImageSlot>,

  // ---- Get involved pages (landscape about 1600x900) ----
  involve: {
    fundraise: photo('involve-fundraise.webp', 'Friends organizing a community fundraiser'),
    volunteer: photo('involve-volunteer.webp', 'Volunteers at a foundation outreach'),
    'become-a-member': photo('involve-become-a-member.webp', 'Cooperative members at a monthly meeting'),
    'refer-someone': photo('involve-refer-someone.webp', 'A community volunteer talking with a neighbour'),
    partner: photo('involve-partner.webp', 'Partners signing an agreement with the foundation'),
    careers: photo('involve-careers.webp', 'The foundation team working together in the office'),
  } as Record<string, ImageSlot>,

  // ---- Training courses (landscape about 1200x750). Keys match src/content/courses.ts ----
  courses: {
    'digital-literacy-essentials': photo('course-digital-literacy-essentials.webp', 'Learners using computers in a digital skills class'),
    'web-design-basics': photo('course-web-design-basics.webp', 'A trainee designing a website on a laptop'),
    'business-start-up': photo('course-business-start-up.webp', 'A small business owner planning with a mentor'),
    'financial-literacy': photo('course-financial-literacy.webp', 'Participants learning to budget and save'),
    'tailoring-and-fashion': photo('course-tailoring-and-fashion.webp', 'Trainees cutting fabric in a tailoring workshop'),
    'catering-and-baking': photo('course-catering-and-baking.webp', 'Trainees baking in a kitchen'),
    'leadership-and-communication': photo('course-leadership-and-communication.webp', 'A young leader speaking to a group'),
    'job-readiness': photo('course-job-readiness.webp', 'A job seeker practising an interview'),
  } as Record<string, ImageSlot>,

  // ---- Home page gallery (mixed shapes, about 1200x900) ----
  gallery: [
    photo('home-gallery-1.webp', 'Children singing at a community event'),
    photo('home-gallery-2.webp', 'Volunteers packing food items for families'),
    photo('home-gallery-3.webp', 'A classroom of students listening to a teacher'),
    photo('home-gallery-4.webp', 'Women learning tailoring in a workshop'),
    photo('home-gallery-5.webp', 'Elders sharing a meal with volunteers'),
    photo('home-gallery-6.webp', 'Young people collaborating on laptops'),
  ] as ImageSlot[],
} as const

export const personImage = (slug: string): ImageSlot => IMAGES.people[slug] ?? IMAGES.person
export const courseImage = (slug: string): ImageSlot => IMAGES.courses[slug] ?? IMAGES.generic
export const involveImage = (slug: string): ImageSlot => IMAGES.involve[slug] ?? IMAGES.generic
export const programImage = (slug: string): ImageSlot => IMAGES.programs[slug] ?? IMAGES.generic
export const storyImage = (slug: string): ImageSlot => IMAGES.stories[slug] ?? IMAGES.generic
export const newsImage = (slug: string): ImageSlot => IMAGES.news[slug] ?? IMAGES.generic
export const reportImage = (slug: string): ImageSlot => IMAGES.reports[slug] ?? IMAGES.generic
export const projectImage = (slug: string): ImageSlot => IMAGES.projects[slug] ?? IMAGES.generic
export const eventImage = (slug: string): ImageSlot => IMAGES.events[slug] ?? IMAGES.generic