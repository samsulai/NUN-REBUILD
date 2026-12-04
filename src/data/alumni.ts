export type AlumniMember = {
  name: string
  role: string
  photo: string
}

export type AlumniEvent = {
  title: string
  meta?: string
  image?: string
  imageAlt?: string
  paragraphs: string[]
  stats?: { value: string; label: string }[]
  sessions?: { title: string; speaker: string }[]
  winnersHeading?: string
  winners?: string[]
  cta?: { label: string; href: string }
}

export const alumniIntro =
  "Through alumni networks, events, mentorship opportunities and professional development initiatives, the Alumni Relations Office creates platforms for alumni to exchange knowledge, share experiences, explore career and business opportunities, and contribute to the growth of the University. It also serves as a link between alumni and current students, encouraging knowledge-sharing and support for future generations of Nile graduates."

export const mentorRegistrationUrl =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=629pK1KvCk-nfFgRZ0idT94nd8A3Uk5Glr4L6GRyLKJUMldMUUNBRkxORlFEN0laQjZZR1A3TkUwTy4u"

export const volunteerRegistrationUrl =
  "https://forms.cloud.microsoft/pages/responsepage.aspx?id=629pK1KvCk-nfFgRZ0idTzTMQTf-OuBGgpj2hq71V8dUMkxHTktNMkRRNTE2MVo5MUxGNlk0VEtCUC4u&route=shorturl"

export const alumniEvents: AlumniEvent[] = [
  {
    title: "Postgraduate Alumni Networking Event",
    meta: "5 June 2026 · Abuja Continental Hotel",
    paragraphs: [
      "An annual event bringing together postgraduate alumni, industry leaders and members of the University community to build lasting professional connections.",
      "The 2026 edition opened with a goodwill message from the Chairman, Board of Trustees, Dr. Emomotimi Agama, and featured a keynote address from Dr. Olu Adegbola, Chief Risk Officer at the Development Bank of Nigeria, centred on leadership, talent and professional growth.",
    ],
  },
  {
    title: "Alumni Startup Competition 2.0",
    paragraphs: [
      "Our flagship entrepreneurship event, where shortlisted alumni founders pitched for non-dilutive funding across Early-Stage and Growth-Stage tracks.",
    ],
    winnersHeading: "2026 Winners",
    winners: ["CellGuard — Early Stage", "EasyWay — SME Stage"],
  },
  {
    title: "Alumni Leadership Development Series",
    meta: "“Leading Beyond the Title”",
    paragraphs: [
      "A three-part webinar series exploring what it means to lead with influence, adapt in the age of AI, and navigate uncertainty. The series drew 93 attendees, and every survey respondent said they would recommend it to another alumnus.",
    ],
    stats: [
      { value: "93", label: "Attendees" },
      { value: "100%", label: "Would recommend" },
    ],
    sessions: [
      { title: "Leading with Influence: Building Trust Through Personal Branding", speaker: "Dr. Emieseifa James Agama, PhD" },
      { title: "Leading in the Age of AI", speaker: "Collins Onyemaobi" },
      { title: "Leading Through Uncertainty", speaker: "Dr. Aishatu Kabir" },
    ],
  },
  {
    title: "The Iftar and Lent Dinner",
    paragraphs: [
      "A community milestone that united a diverse alumni base and reinforced ties with the University. Attendees pointed to the professional organisation of the evening and the presence of University leadership as the standout highlights.",
      "74% of attendees expressed interest in further engagement, from mentorship to advisory roles and strategic partnerships.",
    ],
    stats: [{ value: "74%", label: "Interested in further engagement" }],
  },
  {
    title: "Alumni Mentorship Programme",
    paragraphs: [
      "Connecting alumni willing to mentor with students and fellow graduates seeking guidance in their career journey.",
    ],
    cta: { label: "Mentor Registration Form", href: mentorRegistrationUrl },
  },
  {
    title: "Nile Alumni SME Exhibition 2026",
    meta: "30 October 2026",
    paragraphs: [
      "An exhibition giving alumni entrepreneurs a platform to showcase and sell their products and services, alongside opportunities for business support.",
    ],
    stats: [{ value: "80", label: "Alumni vendors — food, clothing, jewellery & beverages" }],
  },
  {
    title: "Nile Alumni Charity Outreach 2026",
    meta: "“Learning Without Barriers”",
    paragraphs: [
      "Supporting the School for the Deaf, Kuje, with funding for ICT resources and digital learning, building on the …3,000,000 raised for the Kuchingoro back-to-school outreach in 2025.",
    ],
    stats: [
      { value: "…5,000,000", label: "Fundraising target" },
      { value: "~598", label: "Students supported" },
    ],
    cta: { label: "Nile University Alumni Volunteer Network", href: volunteerRegistrationUrl },
  },
  {
    title: "Volunteering",
    paragraphs: [
      "Alumni can register their interest in volunteering by sharing their skills, interests, availability and preferred areas of involvement.",
    ],
    cta: { label: "Register as a volunteer", href: volunteerRegistrationUrl },
  },
  {
    title: "Vice Chancellor's Business Excellence and Community Impact Award",
    meta: "2026 Winners",
    paragraphs: [
      "Recognising alumni-led businesses and community initiatives that exemplify excellence and impact.",
    ],
    winners: ["AAYAN", "Nightowl Woodworks"],
  },
]

export const alumniBenefits = [
  {
    title: "Keeping in contact",
    body: "After graduation, you and your classmates will join the workforce or go on to further study all over the world with your qualifications. By joining Nile's alumni associations and regularly participating in their social events, you will be able to stay in touch with your university classmates.",
  },
  {
    title: "Assistance",
    body: "An alumni network is comprised of people who have been in the same position as you and have grown both personally and professionally from their experiences. As a result, they are an excellent source of professional assistance.",
  },
  {
    title: "Employment and Career Guidance",
    body: "Having fellow alumni from Nile University who are now working in your field can prove to be an invaluable asset when embarking on your career journey. This network of individuals can offer you not only essential guidance on how to excel in your industry but also provide you with valuable insights into potential job opportunities.",
  },
  {
    title: "Collaboration",
    body: "Through our alumni association, students can easily get enrolled in the CELL program for advanced career or professional studies.",
  },
  {
    title: "Fun Activities together",
    body: "By joining our vibrant alumni groups, you get the opportunity to reestablish connections with your former classmates while engaging in a wide range of thrilling activities such as sports events, picnics, and much more.",
  },
]

export const executiveCommitteeTerm = "December 2024 – December 2027"

export const alumniExecutives: AlumniMember[] = [
  { name: "Engr. Tahir Aminu", role: "President", photo: "/alumni/tahir-aminu.jpg" },
  { name: "Dr. Faiza Maitala", role: "Financial Secretary", photo: "/alumni/faiza-maitala.jpg" },
  { name: "Zainab Hussein Jibril", role: "Vice President", photo: "/alumni/zainab-hussein-jibril.jpg" },
  { name: "Saleh Yerima", role: "Welfare Secretary", photo: "/alumni/saleh-yerima.jpg" },
  { name: "Simfa Rimfa", role: "Public Relations Officer", photo: "/alumni/simfa-rimfa.jpg" },
]

export const alumniRegistrationUrl =
  "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=629pK1KvCk-nfFgRZ0idTzTMQTf-OuBGgpj2hq71V8dUMVFVNkIxSU9NUE1TT1VPOEYwUUZSNEFMSS4u"

export const alumniResources = [
  { label: "AlumNile Newsletter", href: "https://bit.ly/3OzBOqj?r=qr" },
  { label: "Instagram", href: "https://www.instagram.com/nilealumni/" },
  { label: "TikTok", href: "https://www.tiktok.com/@nilealumni" },
]

export const alumniContact = {
  phone: "09139586634",
  address: "Alumni Relations Department, Room 016, Nile Student Center, Nile University of Nigeria, Jabi",
}
