// ============================================================
// content.js — SINGLE SOURCE OF TRUTH
// Sakshi Super Speciality Dental Clinic, Bidar
// ============================================================

const SITE = {

  // ── Global / Meta ──────────────────────────────────────────
  meta: {
    title: "Sakshi Super Speciality Dental Clinic Bidar",
    phone: "+91 9483615068",
    email: "sakshidentalclinic16@gmail.com",
    address: "Heeralal Pannalal School opp. Khb Colony, Nawadgeri, Bidar, Karnataka 585401",
    logo: "Images/Home/sakshi-logo1-1.png",
    primaryColor: "#396cf0",
    secondaryColor: "#1c58ef",
  },

  // ── Social Links ───────────────────────────────────────────
  social: {
    facebook: "https://www.facebook.com/people/Sakshi-Super-Speacility-Dental-Clinic/61579150880158/",
    twitter: "#",
    youtube: "https://www.youtube.com/@sakshidentalclinicbidar",
    instagram: "https://www.instagram.com/sakshi_dentalclinic/?hl=en",
    linkedin: "#",
  },

  // ── Top Bar ────────────────────────────────────────────────
  topBar: {
    phone: "+91 9483615068",
    email: "sakshidentalclinic16@gmail.com",
    address: "Heeralal Pannalal School opp. Bidar, Karnataka",
  },

  // ── Navigation ─────────────────────────────────────────────
  nav: [
    { label: "Home", href: "index.html", active: true },
    { label: "About", href: "about.html" },
    { label: "Services", href: "services.html" },
    { label: "Gallery", href: "gallery.html" },
    { label: "Testimonials", href: "testimonials.html" },
    { label: "Blog", href: "blog.html" },
    { label: "Faq's", href: "faq.html" },
    { label: "Contact", href: "contact.html" },
  ],

  // ── Hero Slider ────────────────────────────────────────────
  heroSlides: [
    {
      image: "Images/Home/slider.webp",
      subtitle: "We Take Care Of Your Healthy Smile",
      title: "Dental Treatments",
      btnText: "Read More",
      btnLink: "about.html",
    },
    {
      image: "Images/Home/slider2.webp",
      subtitle: "We Take Care Of Your Healthy Smile",
      title: "Caring for your dental health",
      btnText: "Read More",
      btnLink: "about.html",
    },
    {
      image: "Images/Home/slider3.webp",
      subtitle: "We Take Care Of Your Healthy Smile",
      title: "Modern Technology",
      btnText: "Read More",
      btnLink: "about.html",
    },
    {
      image: "Images/Home/slider4.webp",
      subtitle: "We Take Care Of Your Healthy Smile",
      title: "Best Dental Clinic in Bidar",
      btnText: "Read More",
      btnLink: "about.html",
    },
    {
      image: "Images/Home/slider5.webp",
      subtitle: "We Take Care Of Your Healthy Smile",
      title: "Expert Dental Care",
      btnText: "Read More",
      btnLink: "about.html",
    },
  ],

  // ── Info Bar (3 boxes below slider) ────────────────────────
  infoBar: [
    {
      icon: "Images/Home/24-hours.png",
      title: "Opening Hours",
      text: "Monday – Friday (9.00am – 10.00pm)",
    },
    {
      icon: "Images/Home/doctor1.png",
      title: "Emergency Case",
      text: "We Have Experienced Doctors",
    },
    {
      icon: "Images/Home/ambulance.png",
      title: "24/7 Hours Service",
      text: "+91 9483615068",
    },
  ],

  // ── Welcome / About Section ────────────────────────────────
  welcome: {
    title: 'Welcome To <span class="text-primary">Sakshi Super</span><br> Speciality Dental Clinic Bidar',
    paragraph: "Sakshi Super Speciality Dental Clinic, located in the heart of Bidar, is committed to delivering high-quality, comprehensive dental care in a comfortable and patient-friendly environment. With a team of experienced dental professionals and specialists, we offer a wide range of services including general dentistry, cosmetic procedures, orthodontics, root canal treatments, dental implants, pediatric dentistry, and more",
    btnText: "Read More",
    btnLink: "about.html",
    video: "Images/Home/Sakshi-Dental.mp4",
    videoPoster: "Images/Home/slider4.webp",
  },

  // ── Dental Services (Departments) ──────────────────────────
  services: {
    title: "Our Dental Services",
    subtitle: "Departments",
    doctorImage: "Images/Home/drnagesh.webp",
    items: [
      {
        iconWhite: "Images/Home/Root-Canal-W.png",
        label: "Root Canal Treatment",
        link: "root-canal-treatment.html",
      },
      {
        iconWhite: "Images/Home/Dental-Crowns-W.png",
        label: "Dental Crowns",
        link: "dental-crowns.html",
      },
      {
        iconWhite: "Images/Home/Laser-Dentistry-w.png",
        label: "Laser Dentistry",
        link: "laser-dentistry.html",
      },
      {
        iconWhite: "Images/Home/Clear-Aligners-w.png",
        label: "Clear Aligners / Invisible Braces",
        link: "clear-aligners.html",
      },
      {
        iconWhite: "Images/Home/Clear-Aligners-w (1).png",
        label: "Dental Fillings / Teeth Fillings",
        link: "dental-fillings.html",
      },
      {
        iconWhite: "Images/Home/Wisdom-Teeth-w.png",
        label: "Wisdom Teeth Removal",
        link: "wisdom-teeth-removal.html",
      },
      {
        iconWhite: "Images/Home/Braces-Aligners-w.png",
        label: "Teeth Whitening",
        link: "teeth-whitening.html",
      },
      {
        iconWhite: "Images/Home/Dental-Implants-w.png",
        label: "Dental Implants / Teeth Implants",
        link: "dental-implants-teeth-implants.html",
      },
    ],
  },

  // ── Choose Best / Trust Section ────────────────────────────
  chooseBest: {
    heading: "Choose the best for your health",
    paragraph: "your body deserves the finest care.<br>Fuel your life with wellness, balance, and mindful choices every day.",
    checklist: [
      "Best Consultation",
      "Quality Doctors",
      "Professional Experts",
      "Affordable Price",
      "24/7 Opened",
    ],
    image: "Images/Home/Trust-1-1.webp",
  },

  // ── Trusted Experts / Progress Bars ────────────────────────
  trustedExperts: {
    heading: "We are the trusted experts things simple",
    paragraph: "We are the trusted experts dedicated to simplifying your journey to better health.<br>With our experience and care, we make complex things easy and stress-free.",
    image: "Images/Home/Tur.webp",
    progressBars: [
      { label: "Efficency", value: 80 },
      { label: "Experience", value: 90 },
      { label: "Experience", value: 70 },
    ],
  },

  // ── Why Choose Us ──────────────────────────────────────────
  whyChooseUs: {
    beforeTitle: "WHY CHOOSE US",
    title: "We're Setting the New <br> Standards in Dental Sector",
    features: [
      {
        icon: "fa-stethoscope",
        title: "Modern Technology",
        text: "Modern technology is revolutionizing dental care with precision, comfort, and speed. From digital scans to painless treatments, your smile benefits from the latest innovations.",
      },
      {
        icon: "fa-user-md",
        title: "Certified Doctors",
        text: "Our team of certified doctors ensures you receive expert and trustworthy dental care.<br>With advanced training and experience, your smile is in safe hands.",
      },
      {
        icon: "fa-trophy",
        title: "Success Of Treatment",
        text: "The success of treatment lies in expert care, advanced technology, and personalized attention. We focus on lasting results that restore your smile and confidence.",
      },
    ],
  },

  // ── Appointment Form ───────────────────────────────────────
  appointment: {
    title: "Make An Appointment",
    departments: [
      "Select Department",
      "Root Canal Treatment",
      "Dental Crowns",
      "Laser Dentistry",
      "Clear Aligners",
      "Dental Fillings",
      "Wisdom Teeth Removal",
      "Braces & Aligners",
      "Dental Implants",
    ],
    doctors: ["Choose Doctor by Name", "Dr. Nagesh Patil"],
  },

  // ── About Doctor Section ───────────────────────────────────
  aboutDoctor: {
    image: "Images/Home/drnagesh1-268x315.webp",
    name: "Dr. Nagesh Patil",
    designation: "Master of Dental Surgery (MDS)<br>Prosthodontics and Implantology",
    title: 'About <span class="text-primary">Dr. Nagesh Patil</span>',
    paragraph: "Dr. Nagesh Patil is a distinguished dental specialist with over 15 years of clinical experience in providing high-quality dental care. Known for his gentle approach and precision, Dr. Patil has earned the trust of thousands of patients across the region.\n\nHe holds a Master of Dental Surgery (MDS) degree in Prosthodontics and Implantology, and is recognized for his expertise in full-mouth rehabilitation, cosmetic dentistry, and advanced dental implants.\n\nCurrently practicing at Sakshi Dental Multispeciality Dental Clinic, Dr. Patil combines the latest dental technologies with a patient-centric approach to ensure every individual receives personalized and comfortable treatment.",
    btnText: "Read More",
    btnLink: "about.html",
  },

  // ── CTA Banner ─────────────────────────────────────────────
  ctaBanner: {
    subtitle: "Need a Doctor for Check-up?",
    title: "just make an appointment & you're done!",
    btnText: "Make an Appointment",
    btnLink: "contact.html",
  },

  // ── Working Process ────────────────────────────────────────
  workingProcess: {
    title: "How it helps you stay Healthy",
    subtitle: "Working Process",
    steps: [
      {
        image: "Images/Home/care1-315x315.png",
        title: "Comfortable Care",
        text: "Comfortable care tailored to your needs, delivered with gentle precision.",
      },
      {
        image: "Images/Home/Docter1-315x315.webp",
        title: "Consultation",
        text: "Book your dental consultation today for expert advice and personalized care.",
      },
      {
        image: "Images/Home/care3-315x315.jpg",
        title: "Highest Quality",
        text: "We deliver the highest quality dental care with precision, passion, and professionalism.",
      },
      {
        image: "Images/Home/care4-315x315.jpg",
        title: "Always Smiling",
        text: "Always smiling with confidence — thanks to expert care and healthy teeth.",
      },
    ],
  },

  // ── Testimonials ───────────────────────────────────────────
  testimonials: [
    {
      image: "Images/Home/Female.webp",
      text: "\"Absolutely the best dental clinic I've visited. The staff is friendly, the environment is clean, and the treatment was quick and painless!\"",
      name: "Sneha R",
      role: "Software Engineer",
    },
    {
      image: "Images/Home/Male.webp",
      text: "\"From consultation to treatment, everything was handled with care and professionalism. Highly recommend!\"",
      name: "Raj Mehta",
      role: "Business Analyst",
    },
    {
      image: "Images/Home/Female.webp",
      text: "\"The technology they use is top-notch, and I felt completely at ease during my procedure.\"",
      name: "Priya Nair",
      role: "Architect",
    },
    {
      image: "Images/Home/Male.webp",
      text: "\"Thanks to their expert care, I finally got over my fear of the dentist. I'm smiling more than ever!\"",
      name: "Karan Verma",
      role: "College Student",
    },
    {
      image: "Images/Home/Female.webp",
      text: "\"Booking an online consultation was so easy and convenient. They truly care about patient comfort.\"",
      name: "Anjali Desai",
      role: "Digital Marketer",
    },
    {
      image: "Images/Home/Female.webp",
      text: "\"Every visit is a pleasant experience. The doctors are certified professionals who know exactly what they're doing.\"",
      name: "Mohit Gupta",
      role: "Banker",
    },
    {
      image: "Images/Home/Female.webp",
      text: "\"Their attention to detail and quality of care is unmatched. I wouldn't trust my smile with anyone else.\"",
      name: "Tanvi Kapoor",
      role: "Fashion Designer",
    },
    {
      image: "Images/Home/Male.webp",
      text: "\"The results exceeded my expectations. My teeth look amazing, and the process was smoother than I imagined.\"",
      name: "Nitesh Sinha",
      role: "Entrepreneur",
    },
    {
      image: "Images/Home/Male.webp",
      text: "\"They make dental treatment simple and stress-free. I feel confident and well-informed after every visit.\"",
      name: "Meera Joshi",
      role: "School Teacher",
    },
    {
      image: "Images/Home/Male.webp",
      text: "\"I'm so happy with my treatment outcome. The team genuinely cares and goes above and beyond for their patients.\"",
      name: "Rohit Malhotra",
      role: "Civil Engineer",
    },
  ],

  // ── Stats / Counters ───────────────────────────────────────
  stats: [
    { icon: "Images/Home/c12.png", value: 15, label: "Years of Experience" },
    { icon: "Images/Home/c13.png", value: 390, label: "Medical Specialist" },
    { icon: "Images/Home/c14.png", value: 20, label: "Modern Rooms" },
    { icon: "Images/Home/c15.png", value: 6930, label: "Happy Patients" },
  ],

  // ── Get In Touch Section (above footer) ────────────────────
  getInTouch: {
    beforeTitle: "Contact Us",
    title: "Get In Touch",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.3048115775123!2d77.5182572!3d17.917931600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcec7e48908e3ed%3A0xfaed1aa873b13df3!2sSakshi%20Super%20Specialty%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1783147801404!5m2!1sen!2sin",
    cards: [
      { icon: "fas fa-phone-alt", label: "Phone", value: "+91 9483615068", href: "tel:+919483615068" },
      { icon: "far fa-envelope", label: "Email", value: "sakshidentalclinic16@gmail.com", href: "mailto:sakshidentalclinic16@gmail.com" },
      { icon: "fas fa-map-marker-alt", label: "Address", value: "Heeralal Pannalal School opp. Khb Colony, Nawadgeri, Bidar, Karnataka 585401" },
    ],
    workingHours: [
      { day: "Monday – Friday", time: "09:00 AM – 10:00 PM" },
      { day: "Saturday – Sunday", time: "Closed" },
    ],
  },

  // ── Footer ─────────────────────────────────────────────────
  footer: {
    logo: "Images/Home/sakshi-logo1-1.png",
    about: "Sakshi Super Speciality Dental Clinic, Bidar is a modern dental care center offering advanced treatments with expert specialist",
    services: [
      { label: "Root Canal Treatment", link: "root-canal-treatment.html" },
      { label: "Dental Crowns", link: "dental-crowns.html" },
      { label: "Laser Dentistry", link: "laser-dentistry.html" },
      { label: "Clear Aligners / Invisible Braces", link: "clear-aligners.html" },
      { label: "Dental Fillings / Teeth Fillings", link: "dental-fillings.html" },
      { label: "Wisdom Teeth Removal", link: "wisdom-teeth-removal.html" },
      { label: "Teeth Whitening", link: "teeth-whitening.html" },
      { label: "Dental Implants / Teeth Implants", link: "dental-implants-teeth-implants.html" },
      { label: "Gum Diseases", link: "gum-diseases.html" },
    ],
    quickLinks: [
      { label: "Home", link: "/" },
      { label: "About", link: "about.html" },
      { label: "Services", link: "services.html" },
      { label: "Gallery", link: "gallery.html" },
      { label: "Testimonials", link: "testimonials.html" },
      { label: "Blog", link: "blog.html" },
      { label: "Faq's", link: "faq.html" },
      { label: "Contact", link: "contact.html" },
    ],
    openingHours: [
      { day: "Monday:", time: "09:00 am - 10.00 pm" },
      { day: "Tuesday:", time: "09:00 am - 10.00 pm" },
      { day: "Wednesday:", time: "09:00 am - 10.00 pm" },
      { day: "Thursday:", time: "09:00 am - 10.00 pm" },
      { day: "Friday:", time: "09:00 am - 10.00 pm" },
      { day: "Saturday:", time: "Closed", closed: true },
      { day: "Sunday:", time: "Closed", closed: true },
    ],
    newsletter: {
      title: "Sign in and don't miss anything!",
      placeholder: "Enter your e-mail",
      btnText: "SUBSCRIBE",
    },
    copyright: "© 2025 Sakshi Super Specialty Dental Clinic Bidar. All Rights Reserved by Hi-Ideals",
  },

  // ── Services Page Detail ───────────────────────────────────
  servicesPage: {
    bannerTitle: "Our Services",
    items: [
      {
        image: "Images/Services/Root1.webp",
        title: "Root Canal Treatment",
        description: "Root canal treatment saves an infected or damaged tooth by removing the affected inner tissue and sealing it for lasting protection.",
        link: "root-canal-treatment.html",
      },
      {
        image: "Images/Services/Dental.webp",
        title: "Dental Crowns",
        description: "Dental crowns restore damaged teeth by covering them with a custom-made cap, improving strength, shape, and appearance.",
        link: "dental-crowns.html",
      },
      {
        image: "Images/Services/Laser-1.webp",
        title: "Laser Dentistry",
        description: "Laser dentistry offers precise, painless treatments for gums, cavities, and more, ensuring faster healing and greater comfort.",
        link: "laser-dentistry.html",
      },
      {
        image: "Images/Services/Clear-2.webp",
        title: "Clear Aligners / Invisible Braces",
        description: "Clear aligners straighten your teeth discreetly with custom-made, removable trays, offering a comfortable alternative to braces.",
        link: "clear-aligners.html",
      },
      {
        image: "Images/Services/Dental-8-1.webp",
        title: "Dental Fillings / Teeth Fillings",
        description: "Dental fillings repair cavities and restore tooth structure using safe, durable materials for a natural look and feel.",
        link: "dental-fillings.html",
      },
      {
        image: "Images/Services/Wisdom-5.webp",
        title: "Wisdom Teeth Removal",
        description: "Wisdom teeth removal prevents pain, infection, and overcrowding by safely extracting impacted or problematic third molars.",
        link: "wisdom-teeth-removal.html",
      },
      {
        image: "Images/Services/Teeth-11.webp",
        title: "Teeth Whitening",
        description: "Teeth whitening brightens your smile by safely removing stains and discoloration, giving you a confident look.",
        link: "teeth-whitening.html",
      },
      {
        image: "Images/Services/Teeth-4.webp",
        title: "Dental Implants / Teeth Implants",
        description: "Dental implants permanently replace missing teeth with natural-looking, durable prosthetics anchored securely in the jawbone.",
        link: "dental-implants-teeth-implants.html",
      },
      {
        image: "Images/Services/Gum-3.webp",
        title: "Gum Diseases",
        description: "Gum disease treatment addresses infection and inflammation to restore gum health and prevent tooth loss.",
        link: "gum-diseases.html",
      }

    ],
  },

  // ── Gallery Page ───────────────────────────────────────────
  galleryPage: {
    bannerTitle: "Our Gallery",
    categories: ["All", "Sakshi Dental", "Clean Aligners", "Dental crowns", "Laser Dentistry", "Root Canal Treatment"],
    images: [
      // Sakshi Dental
      { src: "Images/Gallery/Sakshi Dental/sakshi.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-1.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-2.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-3.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-4.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-5.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-6.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-7.webp", category: "Sakshi Dental" },
      { src: "Images/Gallery/Sakshi Dental/sakshi-8.webp", category: "Sakshi Dental" },
      // Clean Aligners
      { src: "Images/Gallery/Clean Aligners/Clear.webp", category: "Clean Aligners" },
      { src: "Images/Gallery/Clean Aligners/Clear-1.webp", category: "Clean Aligners" },
      { src: "Images/Gallery/Clean Aligners/Clear-2.webp", category: "Clean Aligners" },
      { src: "Images/Gallery/Clean Aligners/Clear-3 (1).webp", category: "Clean Aligners" },
      // Dental crowns
      { src: "Images/Gallery/Dental crowns/Dental.webp", category: "Dental crowns" },
      { src: "Images/Gallery/Dental crowns/Dental-1.webp", category: "Dental crowns" },
      { src: "Images/Gallery/Dental crowns/Dental-2.webp", category: "Dental crowns" },
      { src: "Images/Gallery/Dental crowns/Dental-3.webp", category: "Dental crowns" },
      // Laser Dentistry
      { src: "Images/Gallery/Laser Dentistry/Laser.webp", category: "Laser Dentistry" },
      { src: "Images/Gallery/Laser Dentistry/Laser-1.webp", category: "Laser Dentistry" },
      { src: "Images/Gallery/Laser Dentistry/Laser-2.webp", category: "Laser Dentistry" },
      { src: "Images/Gallery/Laser Dentistry/Laser-3.webp", category: "Laser Dentistry" },
      // Root Canal Treatment
      { src: "Images/Gallery/Root Canal Treatment/Root.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root1.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root2.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root3.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root5.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root6.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root7.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root8.webp", category: "Root Canal Treatment" },
      { src: "Images/Gallery/Root Canal Treatment/Root9.webp", category: "Root Canal Treatment" },
    ],
  },

  // ── Blog Page ──────────────────────────────────────────────
  blogPage: {
    bannerTitle: "Our Blog",
    posts: [
      {
        image: "Images/Blog/blog1.jpg",
        date: "20 Aug",
        title: "Top 5 Tips for Maintaining Healthy Teeth and Gums",
        excerpt: "Discover simple daily habits that can help you maintain strong teeth and healthy gums for a lifetime.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
      {
        image: "Images/Blog/blog2-1-630x408.jpg",
        date: "21 Aug",
        title: "Understanding Root Canal Treatment: What You Need to Know",
        excerpt: "Root canal treatment can save your tooth. Learn how the procedure works and why it's nothing to fear.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
      {
        image: "Images/Blog/figure12-630x408.jpg",
        date: "22 Aug",
        title: "The Benefits of Dental Implants Over Dentures",
        excerpt: "Dental implants offer a permanent, natural-looking solution for missing teeth. Find out why they're the preferred choice.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
      {
        image: "Images/Blog/cardiology-630x408.jpg",
        date: "23 Aug",
        title: "How Laser Dentistry Is Changing Modern Dental Care",
        excerpt: "Laser dentistry provides minimally invasive treatments with faster healing. Learn about its many advantages.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
      {
        image: "Images/Blog/figure13-630x408.jpg",
        date: "24 Aug",
        title: "Clear Aligners vs Traditional Braces: Which Is Right for You?",
        excerpt: "Explore the pros and cons of clear aligners and traditional braces to find the best fit for your smile.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
      {
        image: "Images/Blog/medicine-630x408.jpg",
        date: "25 Aug",
        title: "Signs You May Need a Dental Crown",
        excerpt: "Cracked, weakened, or damaged teeth may benefit from a dental crown. Learn the key signs to watch for.",
        link: "blog.html",
        author: "Admin",
        comments: 0,
      },
    ],
  },

  // ── FAQ Page ───────────────────────────────────────────────
  faqPage: {
    bannerTitle: "Frequently Asked Questions",
    image: "Images/FAQ/FAQ-1.webp",
    items: [
      {
        question: "What services does Sakshi Super Speciality Dental Clinic offer?",
        answer: "We offer a wide range of dental services including root canal treatment, dental implants, dental crowns, laser dentistry, clear aligners, teeth whitening, braces, dental fillings, wisdom teeth removal, gum disease treatment, and more.",
      },
      {
        question: "Where is the clinic located?",
        answer: "We are located at Heeralal Pannalal School opp. Khb Colony, Nawadgeri, Bidar, Karnataka 585401.",
      },
      {
        question: "What are the clinic's opening hours?",
        answer: "Our clinic is open Monday to Friday from 9:00 AM to 10:00 PM. We are closed on Saturdays and Sundays.",
      },
      {
        question: "Who is the chief dentist at Sakshi Dental?",
        answer: "Dr. Nagesh Patil, a specialist in Prosthodontics and Implantology with over 15 years of experience, leads our team.",
      },
      {
        question: "Do you accept walk-in patients?",
        answer: "Yes, we welcome walk-in patients. However, we recommend booking an appointment in advance for a shorter wait time.",
      },
      {
        question: "Is parking available near the clinic?",
        answer: "Yes, there is ample parking space available near the clinic for the convenience of our patients.",
      },
      {
        question: "What makes Sakshi Dental different from other dental clinics?",
        answer: "We combine modern technology with experienced specialists to provide personalized, pain-free dental treatments in a comfortable environment.",
      },
      {
        question: "How can I book an appointment?",
        answer: "You can book an appointment by calling us at +91 9483615068, emailing sakshidentalclinic16@gmail.com, or using the appointment form on our website.",
      },
    ],
  },

  // ── Contact Page ───────────────────────────────────────────
  contactPage: {
    bannerTitle: "Contact Us",
    mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3796.3048115775123!2d77.5182572!3d17.917931600000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcec7e48908e3ed%3A0xfaed1aa873b13df3!2sSakshi%20Super%20Specialty%20Dental%20Clinic!5e0!3m2!1sen!2sin!4v1783147801404!5m2!1sen!2sin",
  },

  // ── About Page ─────────────────────────────────────────────
  aboutPage: {
    bannerTitle: "About Us",
    image: "Images/About/FAQ.webp",
    whyChooseAccordion: [
      {
        title: "Best Qualified Doctors",
        text: "Our team consists of highly qualified and experienced dental professionals dedicated to delivering the best care possible.",
        open: true,
      },
      {
        title: "Using Innovative Technology",
        text: "We use the latest dental technology including digital X-rays, laser treatments, and 3D imaging for accurate diagnosis and treatment.",
      },
      {
        title: "Guarantee Success of Treatments",
        text: "We stand behind our treatments with a commitment to quality and patient satisfaction, ensuring the best possible outcomes."
      },
    ],
  },
};
