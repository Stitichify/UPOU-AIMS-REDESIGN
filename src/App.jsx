const { useState, useEffect, useRef } = React;

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "./assets/180341ec222b0010.svg" },
  { id: "enrollment", label: "Enrollment", icon: "./assets/7cf12986545c5ba5.svg" },
  { id: "academic-records", label: "Academic Records", icon: "./assets/092687797d412606.svg" },
  { id: "documents", label: "Document & Requests", icon: "./assets/a0ec7607b5f4e389.svg" },
  { id: "resources", label: "Resources", icon: "./assets/be387320a999201e.svg" },
  { id: "announcements", label: "Announcements", icon: "./assets/6c9267840ff3cf9c.svg" },
  { id: "offices", label: "UPOU Offices", icon: "./assets/17873d6e2860f6ef.svg" },
  { id: "help", label: "Help", icon: "./assets/17058025164d82b8.svg" },
];

const UPCOMING_EVENTS = [
  {
    id: 1,
    title: "Empathy Map",
    course: "MMS 150: Introduction to UX/UI Design",
    date: "Today, June 12, 2026",
    time: "11:59 pm",
  },
  {
    id: 2,
    title: "[Final Assignment] Responsive Prototype",
    course: "MMS 150: Introduction to UX/UI Design",
    date: "Today, June 12, 2026",
    time: "11:59 pm",
  },
  {
    id: 3,
    title: "Group Video Requirement",
    course: "MMS 130: Knowledge Management",
    date: "Tomorrow, June 13, 2026",
    time: "11:59 pm",
  },
  {
    id: 4,
    title: "WCAG 2.2 Accessibility Audit",
    course: "MMS 141: Introduction to Web Accessibility",
    date: "June 15, 2026",
    time: "11:59 pm",
  },
  {
    id: 5,
    title: "REST API Integration Lab",
    course: "MMS 142: Introduction to Web Development",
    date: "June 18, 2026",
    time: "11:59 pm",
  },
];

const COURSES = [
  {
    code: "MMS 150",
    title: "MMS 150: Introduction to UX/UI Design",
    faculty: "Maria Clara Ibarra",
    progress: 45,
    banner: "./assets/1a7c4.png",
  },
  {
    code: "MMS 141",
    title: "MMS 141: Introduction to Web Accessibility",
    faculty: "Jose Marie Landayag",
    progress: 67,
    banner: "./assets/c8aca.png",
  },
  {
    code: "MMS 142",
    title: "MMS 142: Introduction to Web Development",
    faculty: "Jose Marie Landayag",
    progress: 72,
    banner: "./assets/62fb3.png",
  },
  {
    code: "MMS 130",
    title: "MMS 130: Knowledge Management",
    faculty: "Dr. Elena Santos",
    progress: 80,
    banner: "./assets/8ae4972dfd057566.png",
  },
];

const GWA_RECORDS = [
  { ay: "2025-2026", term: "1st Term", course: "MMS 150 - Introduction to UX/UI Design", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2025-2026", term: "1st Term", course: "MMS 142 - Introduction to Web Development", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2025-2026", term: "1st Term", course: "MMS 140 - Introduction to Programming", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2025-2026", term: "1st Term", course: "MMS 141 - Introduction to Web Accessibility", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "3rd Term", course: "MMS 131 - Introduction to Knowledge Management", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "3rd Term", course: "MMS 130 - ICT for Development", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "3rd Term", course: "MMS 112 - Multimedia and Society", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "3rd Term", course: "MMS 171 - Text in Multimedia", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "2nd Term", course: "MMS 172 - Graphics in Multimedia", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "2nd Term", course: "MMS 170 - Aesthetics in Multimedia", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "2nd Term", course: "MMS 145 - Multimedia Communications and Networking", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "2nd Term", course: "MMS 150 - Introduction to UX/UI Design", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2024-2025", term: "2nd Term", course: "MMS 130 - ICT for Development", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2023-2024", term: "1st Term", course: "MMS 102 - Theories in Multimedia", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2023-2024", term: "1st Term", course: "MMS 101 - Introduction to Information Technology", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
  { ay: "2023-2024", term: "1st Term", course: "MMS 100 - Introduction to Multimedia Studies", units: 3, grade: "1.25", comp: "", remarks: "Passed" },
];

const DOCUMENT_REQUESTS = [
  { id: "loa", kind: "REQUEST", title: "Application for LOA", description: "Apply for an official Leave of Absence for the upcoming trimester." },
  { id: "completion", kind: "REQUEST", title: "Application for Completion/Removal", description: "Submit an application to complete an INC grade or take a removal examination." },
  { id: "dropping", kind: "REQUEST", title: "Application for Dropping", description: "Request to officially drop an enrolled course before the deadline." },
  { id: "clearance", kind: "REQUEST", title: "Application for Clearance", description: "Request university clearance for graduation, transfer, or record release." },
  { id: "overload", kind: "REQUEST", title: "Application for Overload/Underload", description: "Request permission to take more or fewer units than the standard trimestral load." },
  { id: "toc", kind: "REQUEST FOR", title: "Transfer of Credits", description: "Apply for evaluation and crediting of courses taken from previous institutions." },
  { id: "change-mat", kind: "REQUEST", title: "Application for Change of Matriculation", description: "Add, change, or cancel courses during the official change of matriculation period." },
  { id: "mrr", kind: "REQUEST FOR", title: "Extension Waiver/MRR", description: "Request an extension or waiver of the Maximum Residency Rule (MRR)." },
  { id: "readmission", kind: "REQUEST FOR", title: "Readmission Application", description: "Apply for readmission after an approved Leave of Absence or AWOL status." },
  { id: "cross-enroll", kind: "REQUEST FOR", title: "Cross Enrollment", description: "Request permission to cross-enroll in courses offered by another UP constituent unit." },
  { id: "form-transfer", kind: "REQUEST FOR", title: "Form Transfer", description: "Request official transfer credentials and supporting academic forms." },
];

const SUBSCRIPTION_RESOURCES = [
  { name: "The New York Times", desc: "Politics, Business, Technology, Food, Travel, Sports, Arts", badge: "NYT", href: "https://www.nytimes.com/" },
  { name: "EBSCOhost", desc: "Full-text academic journals, e-books, and research databases", badge: "EB", href: "https://search.ebscohost.com/" },
  { name: "ProQuest", desc: "Dissertations, theses, periodicals, and scholarly archives", badge: "PQ", href: "https://www.proquest.com/" },
  { name: "ScienceDirect", desc: "Peer-reviewed scientific, technical, and medical research", badge: "SD", href: "https://www.sciencedirect.com/" },
  { name: "JSTOR", desc: "Humanities, social sciences, and interdisciplinary journals", badge: "JS", href: "https://www.jstor.org/" },
  { name: "IEEE Xplore", desc: "Computing, engineering, and digital technology publications", badge: "IE", href: "https://ieeexplore.ieee.org/" },
  { name: "SpringerLink", desc: "Books, reference works, and research articles across disciplines", badge: "SL", href: "https://link.springer.com/" },
  { name: "SAGE Journals", desc: "Communication, multimedia studies, and social science research", badge: "SG", href: "https://journals.sagepub.com/" },
  { name: "Emerald Insight", desc: "Management, education, and information studies journals", badge: "EM", href: "https://www.emerald.com/insight/" },
];

const STUDENT_LIFE_GUIDES = [
  { title: "Student General UPOU Orientation", image: "./assets/03057a3821e37ea8.png", href: "https://www.upou.edu.ph/" },
  { title: "Navigating the UPOU Student Portal", image: "./assets/1a7c4.png", href: "https://myportal.upou.edu.ph/" },
  { title: "Navigating the OUR Website", image: "./assets/62fb3.png", href: "https://registrar.upou.edu.ph/" },
  { title: "Distance Learning Study Toolkit", image: "./assets/c8aca.png", href: "https://www.upou.edu.ph/" },
  { title: "University Library & Research Guide", image: "./assets/a36d9.png", href: "https://library.upou.edu.ph/" },
  { title: "Student Organizations & Tagpuan", image: "./assets/8ae4972dfd057566.png", href: "https://tagpuan.upou.edu.ph/" },
];

const UPOU_OFFICES = [
  { name: "Office of the University Registrar", email: "registrar@upou.edu.ph", tel: "(049) 536-6001 loc. 199", contact: "Ms. Maria Clara" },
  { name: "Office of Student Affairs", email: "osa@upou.edu.ph", tel: "(049) 536-6001 loc. 310", contact: "Dr. Ana Reyes" },
  { name: "Office of the University Library", email: "library@upou.edu.ph", tel: "(049) 536-6001 loc. 240", contact: "Ms. Lorna Cruz" },
  { name: "Faculty of Information & Communication Studies", email: "fics@upou.edu.ph", tel: "(049) 536-6001 loc. 420", contact: "FICS Secretariat" },
  { name: "Faculty of Education", email: "fed@upou.edu.ph", tel: "(049) 536-6001 loc. 430", contact: "FEd Secretariat" },
  { name: "Faculty of Management & Development Studies", email: "fmds@upou.edu.ph", tel: "(049) 536-6001 loc. 440", contact: "FMDS Secretariat" },
  { name: "ICT Development Office (ICTDO)", email: "techsupport@upou.edu.ph", tel: "(049) 536-6001 loc. 510", contact: "IT Support Desk" },
  { name: "Cashier's Office", email: "cash@upou.edu.ph", tel: "(049) 536-6001 loc. 215", contact: "Mr. Ramon Diaz" },
  { name: "Accounting Office", email: "accounting@upou.edu.ph", tel: "(049) 536-6001 loc. 212", contact: "Ms. Evelyn Tan" },
  { name: "Office of the Chancellor", email: "oc@upou.edu.ph", tel: "(049) 536-6001 loc. 101", contact: "Chancellor's Staff" },
  { name: "Office of Public Affairs", email: "opa@upou.edu.ph", tel: "(049) 536-6001 loc. 350", contact: "Public Affairs Desk" },
  { name: "Center for Open and Digital Teaching & Learning", email: "codtl@upou.edu.ph", tel: "(049) 536-6001 loc. 610", contact: "Learning Support" },
];

const ANNOUNCEMENTS_FEED = [
  {
    id: 1,
    date: "Today, 12 June 2026 · 2:35 PM",
    title: "DON'T MISS OUT! CAST YOUR VOTE NOW!",
    excerpt: "1 day left to cast your vote for the UPOU University Student Council General Elections 2025! Voting is extended via tagpuan.upou.edu.ph.",
    fullText: "1 day left to cast your vote for the UPOU University Student Council General Elections 2025! Voting is extended until December 13, 2025, 12 noon via the tagpuan.upou.edu.ph platform. Don't miss the chance to exercise your right to vote and let your voice be heard.",
    image: "./assets/03057a3821e37ea8.png",
  },
  {
    id: 2,
    date: "Tuesday, 12 November 2025 · 4:40 PM",
    title: "Call for Applications: Student Assistants and Graduate Assistants",
    excerpt: "Are you looking for an opportunity to gain professional experience while pursuing your education? The Office of Student Affairs (OSA) is now accepting applications...",
    fullText: "The Office of Student Affairs (OSA) is now accepting applications for Student Assistants and Graduate Assistants for the upcoming trimester. Check the list of participating offices, qualifications, and deadlines on the OSA website.",
    image: "./assets/f9555.png",
  },
  {
    id: 3,
    date: "Tuesday, 12 November 2025 · 4:40 PM",
    title: "University Scholar? Faculty Scholar? Honorific Titles Sensing Form",
    excerpt: "The UPOU University Student Council invites qualified honorific scholars to accomplish the sensing form for upcoming recognition activities.",
    fullText: "Help the UPOU University Student Council coordinate recognition ceremonies and academic support programs by completing the official Honorific Titles Sensing Form using your UP Mail account.",
    image: "./assets/eb0f5.png",
  },
  {
    id: 4,
    date: "Wednesday, 11 November 2025 · 7:00 AM",
    title: "Maglingkod nang bukas loob, tara't mag-Pahinungód!",
    excerpt: "Join our corps of volunteers in serving the people through open and distance e-learning (ODeL), health, and digital literacy initiatives.",
    fullText: "Get involved in UPOU Ugnayan ng Pahinungód volunteer programs including the Online Bridge Program, E-Guro, and digital literacy workshops across partner communities.",
    image: "./assets/d1824.png",
  },
  {
    id: 5,
    date: "Tuesday, 12 November 2025 · 4:40 PM",
    title: "UPOU Blood Donation Drive 2025",
    excerpt: "Are you ready to save lives? The UPOU Blood Donation Drive will be held at the Academic Residences, UP Open University Headquarters, Los Baños, Laguna.",
    fullText: "The UPOU Blood Donation Drive 2025 is happening at the Academic Residences, UP Open University Headquarters, Los Baños, Laguna. Ensure you are well-rested and hydrated before donating.",
    image: "./assets/c4e28.png",
  },
  {
    id: 6,
    date: "Wednesday, 11 November 2025 · 7:00 AM",
    title: "[Call for Submissions] Speech Communication Conference 2025",
    excerpt: "The UPOU Faculty of Information and Communication Studies (FICS) invites you to participate in the Speech Communication Conference 2025.",
    fullText: "The UPOU Faculty of Information and Communication Studies (FICS), together with UP Diliman DSCTA and UP Los Baños DHum, invites abstract submissions for the 2025 Speech Communication Conference themed 'On Speaking Terms'.",
    image: "./assets/04325.png",
  },
];

const FAQS = [
  { q: "1. What is UP Open University?", a: "The University of the Philippines Open University (UPOU) is the fifth constituent university of the UP System, established in 1995 to widen access to quality higher education through open and distance e-learning (ODeL)." },
  { q: "2. What is an autonomous university of the UP System?", a: "As an autonomous constituent university, UPOU has its own Chancellor, academic faculties, and degree-granting authority under the University of the Philippines Board of Regents." },
  { q: "3. What is an Open University?", a: "An Open University removes traditional geographic and schedule barriers to higher education by offering flexible, learner-centered programs accessible from anywhere in the world." },
  { q: "4. What is Distance Education?", a: "Distance Education is a mode of instruction where learners and faculty are separated by time and/or space, interacting primarily through digital learning management systems like MyPortal." },
  { q: "5. What are the advantages of Distance Education?", a: "Students gain schedule flexibility for work or family commitments, develop independent digital learning skills, and collaborate with peers across the Philippines and abroad." },
  { q: "6. How is distance education different from traditional mode of learning?", a: "Instead of daily in-person lectures, courses rely on structured course guides, asynchronous discussion forums, multimedia resources, and scheduled online assessments." },
  { q: "7. What is UPOU's mode of instruction?", a: "UPOU delivers courses 100% online via MyPortal (Moodle-based LMS), combining asynchronous modules, interactive forums, webinars, and online or proctored examinations." },
  { q: "8. How do students and teachers interact with each other in UPOU?", a: "Faculty-in-Charge (FICs) and tutors engage with students through MyPortal discussion boards, announcements, messaging, video consultations, and assignment feedback." },
  { q: "9. Can I enroll in UPOU even if I am based abroad?", a: "Yes. UPOU welcomes offshore Filipino and international students; all coursework and most examinations can be completed online from abroad." },
  { q: "10. Do students have to take examinations?", a: "Depending on the course, assessments may include online timed exams, project portfolios, research papers, or proctored examinations arranged through UPOU testing centers." },
  { q: "11. Is there an entrance or admission exam to UPOU?", a: "Undergraduate applicants may qualify via UPCAT or the UPOU Undergraduate Assessment Test (UgAT), while graduate programs evaluate academic credentials and program-specific requirements." },
  { q: "12. What is UPCAT? What is UgAT?", a: "UPCAT is the University of the Philippines College Admission Test for incoming freshmen. UgAT is UPOU's Undergraduate Assessment Test for applicants who did not take UPCAT or are applying as transferees/second-degree students." },
];

function Toast({ message, onClose }) {
  if (!message) return null;
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#03421E] text-white px-4 py-3 rounded-[10px] shadow-xl flex items-center gap-3 animate-modal-enter"
    >
      <span className="w-2 h-2 rounded-full bg-[#F4AB23] shrink-0" />
      <p className="text-[13px] leading-snug">{message}</p>
      <button
        type="button"
        onClick={onClose}
        className="ml-auto text-white/80 hover:text-white text-lg leading-none px-1"
        aria-label="Dismiss notification"
      >
        ×
      </button>
    </div>
  );
}

function Sidebar({ activePage, onSelectPage, isOpen, onClose, onLogout }) {
  return (
    <>
      {/* Mobile/Tablet Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`fixed inset-0 bg-black/40 backdrop-blur-[1px] z-30 lg:hidden transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <aside
        aria-label="Sidebar navigation"
        className={`fixed lg:sticky top-0 lg:top-[76px] left-0 z-40 h-screen lg:h-[calc(100vh-76px)] w-[277px] shrink-0 bg-[#F8FAFD] border-r border-[#e4e8ee] flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-out select-none ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div>
          {/* Mobile Drawer Header */}
          <div className="flex lg:hidden items-center justify-between px-4 py-3.5 border-b border-[#d9e0ea]">
            <div className="flex items-center gap-2.5">
              <img src="./assets/de83c2269e40055b.png" alt="UPOU Seal" className="w-9 h-9 object-contain" />
              <span className="font-bold text-[#03421E] text-sm">UPOU AIMS</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg text-[#323233] hover:bg-[#eaf0f6]"
              aria-label="Close navigation menu"
            >
              ✕
            </button>
          </div>

          {/* Clickable Profile Card */}
          <button
            type="button"
            onClick={() => {
              onSelectPage("profile");
              onClose();
            }}
            className={`w-full flex items-center gap-3 px-5 py-4 border-b border-[#e4e8ee] text-left transition-colors ${
              activePage === "profile" ? "bg-[#eaf3ee]" : "hover:bg-[#eef3f8]"
            }`}
          >
            <img
              src="./assets/81495572f3f9ff03.png"
              alt="Juan Dela Cruz"
              className="w-[62px] h-[62px] rounded-full object-cover shrink-0 ring-2 ring-white shadow-sm"
            />
            <div className="min-w-0">
              <p className="font-bold text-[18px] leading-[22px] text-[#323233] truncate">
                Juan Dela Cruz
              </p>
              <div className="mt-1 pl-2 border-l border-[#999] text-[12px] leading-[16px] text-[#707070]">
                <p>2022-0461</p>
                <p className="truncate">BA Multimedia Studies</p>
              </div>
            </div>
          </button>

          {/* Main Navigation */}
          <nav className="py-3 flex flex-col gap-1 pr-3" aria-label="Main navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelectPage(item.id);
                    onClose();
                  }}
                  className={`w-full flex items-center gap-4 px-5 py-3 rounded-r-[6px] text-left text-[14px] leading-[20px] transition-all duration-150 ${
                    isActive
                      ? "bg-[#03421E] text-white font-semibold shadow-sm"
                      : "text-[#323233] hover:bg-[#e9eff5] hover:translate-x-0.5"
                  }`}
                >
                  <img
                    src={item.icon}
                    alt=""
                    className={`w-[22px] h-[22px] shrink-0 transition-all ${
                      isActive ? "brightness-0 invert" : ""
                    }`}
                  />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions + Mobile Quick Links */}
        <div className="pt-3 pb-5 border-t border-[#e4e8ee] pr-3 space-y-1">
          <button
            type="button"
            onClick={() => {
              onSelectPage("settings");
              onClose();
            }}
            className={`w-full flex items-center gap-4 px-5 py-2.5 rounded-r-[6px] text-left text-[14px] transition-colors ${
              activePage === "settings"
                ? "bg-[#03421E] text-white font-semibold"
                : "text-[#323233] hover:bg-[#e9eff5]"
            }`}
          >
            <img
              src="./assets/7e3faeef59e99c0e.svg"
              alt=""
              className={`w-[22px] h-[22px] shrink-0 ${activePage === "settings" ? "brightness-0 invert" : ""}`}
            />
            <span>Settings</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onLogout();
            }}
            className="w-full flex items-center gap-4 px-5 py-2.5 rounded-r-[6px] text-left text-[14px] text-[#7C0C10] hover:bg-red-50 transition-colors"
          >
            <img src="./assets/e01439b2a4182cbd.svg" alt="" className="w-[22px] h-[22px] shrink-0" />
            <span>Logout</span>
          </button>

          {/* Quick links shown inside drawer on mobile & tablet */}
          <div className="flex lg:hidden items-center gap-4 px-5 pt-3 mt-2 border-t border-[#e4e8ee] text-xs font-semibold text-[#323233]">
            <a href="https://myportal.upou.edu.ph/" target="_blank" rel="noreferrer" className="hover:text-[#03421E]">
              MyPortal ↗
            </a>
            <a href="https://tagpuan.upou.edu.ph/" target="_blank" rel="noreferrer" className="hover:text-[#03421E]">
              Tagpuan ↗
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}

function Header({
  searchQuery,
  onSearchChange,
  onToggleMenu,
  onLogoClick,
  a11y,
  onToggleA11y,
}) {
  const [openMenu, setOpenMenu] = useState(null); // "notif" | "a11y" | null
  const menuRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[#F8FAFD] border-b border-[#e4e8ee] px-4 sm:px-6 py-3">
      <div className="flex items-center justify-between gap-3 sm:gap-5">
        {/* Left: Hamburger + UPOU AIMS Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleMenu}
            className="lg:hidden p-2 rounded-lg text-[#323233] hover:bg-[#e9eff5] transition-colors"
            aria-label="Open navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onLogoClick}
            className="flex items-center gap-2.5 text-left group"
          >
            <img
              src="./assets/de83c2269e40055b.png"
              alt="UP Open University Seal"
              className="w-[42px] h-[42px] sm:w-[50px] sm:h-[50px] object-contain shrink-0"
            />
            <div className="leading-none">
              <p className="font-serif text-[16px] sm:text-[20px] text-[#060101] tracking-tight">
                UP <span className="text-[#7C0C10]">O</span>pen <span className="text-[#7C0C10]">U</span>niversity
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="font-serif font-bold text-[22px] sm:text-[28px] leading-none text-[#060101]">
                  AIMS
                </span>
                <span className="hidden sm:inline-block font-serif text-[8px] leading-[9px] text-[#323233] max-w-[92px]">
                  Academic Information Management System
                </span>
              </div>
            </div>
          </button>
        </div>

        {/* Center: Search Bar (Tablet & Desktop) */}
        <div className="hidden md:block relative flex-1 max-w-[540px]">
          <img
            src="./assets/9a85fbc89fd52188.svg"
            alt=""
            className="w-[20px] h-[20px] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search here"
            className="w-full h-[42px] pl-11 pr-4 bg-white border border-[#b3b3b3] rounded-[21px] text-[14px] text-[#313131] placeholder:italic placeholder:text-[#959698] focus:outline-none focus:border-[#03421E] focus:ring-2 focus:ring-[#03421E]/15 transition-all"
          />
        </div>

        {/* Right: Bell, Accessibility, MyPortal, Tagpuan, Date */}
        <div ref={menuRef} className="flex items-center gap-2 sm:gap-4 text-[#323233] shrink-0">
          {/* Bell */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "notif" ? null : "notif")}
              className="p-2 rounded-full hover:bg-[#e9eff5] transition-colors relative"
              aria-label="Notifications"
              aria-expanded={openMenu === "notif"}
            >
              <img src="./assets/523aac5a1ec96063.svg" alt="" className="w-[22px] h-[22px]" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#7C0C10]" />
            </button>

            {openMenu === "notif" && (
              <div className="absolute right-0 mt-2 w-72 sm:w-80 bg-white border border-[#c6c8ca] rounded-[12px] shadow-xl p-4 z-40 animate-modal-enter">
                <div className="flex items-center justify-between mb-2">
                  <p className="font-bold text-[14px] text-[#323233]">Notifications</p>
                  <span className="text-[11px] bg-[#edf5f0] text-[#03421E] px-2 py-0.5 rounded-full font-medium">
                    2 New
                  </span>
                </div>
                <div className="divide-y divide-gray-100 text-[13px]">
                  <div className="py-2">
                    <p className="font-medium text-[#323233]">Upcoming Deadlines</p>
                    <p className="text-[#636465] text-xs mt-0.5">2 assignments in MMS 150 due today at 11:59 pm.</p>
                  </div>
                  <div className="pt-2">
                    <p className="font-medium text-[#323233]">USC General Elections</p>
                    <p className="text-[#636465] text-xs mt-0.5">Voting extended via Tagpuan until Dec 13, 12 noon.</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Accessibility Menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === "a11y" ? null : "a11y")}
              className={`p-2 rounded-full transition-colors ${
                a11y.largeText || a11y.highContrast || a11y.reducedMotion
                  ? "bg-[#edf5f0] ring-1 ring-[#03421E]"
                  : "hover:bg-[#e9eff5]"
              }`}
              aria-label="Accessibility options"
              aria-expanded={openMenu === "a11y"}
            >
              <img src="./assets/525552844813db01.svg" alt="" className="w-[24px] h-[24px]" />
            </button>

            {openMenu === "a11y" && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-[#c6c8ca] rounded-[12px] shadow-xl p-4 z-40 animate-modal-enter space-y-3 text-[13px]">
                <p className="font-bold text-[14px] text-[#323233]">Accessibility</p>
                {[
                  { key: "largeText", label: "Larger Text" },
                  { key: "highContrast", label: "High Contrast Borders" },
                  { key: "reducedMotion", label: "Reduce Motion" },
                ].map((opt) => (
                  <label key={opt.key} className="flex items-center justify-between cursor-pointer">
                    <span className="text-[#323233]">{opt.label}</span>
                    <input
                      type="checkbox"
                      checked={a11y[opt.key]}
                      onChange={() => onToggleA11y(opt.key)}
                      className="w-4 h-4 accent-[#03421E]"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>

          <a
            href="https://myportal.upou.edu.ph/"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline font-serif font-bold text-[17px] xl:text-[19px] hover:text-[#03421E] transition-colors"
          >
            MyPortal
          </a>
          <a
            href="https://tagpuan.upou.edu.ph/"
            target="_blank"
            rel="noreferrer"
            className="hidden lg:inline font-serif font-bold text-[17px] xl:text-[19px] hover:text-[#03421E] transition-colors"
          >
            Tagpuan
          </a>
          <div className="hidden xl:block text-[13px] leading-[16px] text-[#33363f] pl-2 border-l border-[#d9e0ea]">
            <p>Tuesday,</p>
            <p>May 20, 2026</p>
          </div>
        </div>
      </div>

      {/* Mobile Search Bar */}
      <div className="mt-3 md:hidden relative">
        <img
          src="./assets/9a85fbc89fd52188.svg"
          alt=""
          className="w-[18px] h-[18px] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
        />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search courses, records, offices, or FAQs..."
          className="w-full h-[40px] pl-10 pr-4 bg-white border border-[#b3b3b3] rounded-[21px] text-[14px] text-[#313131] placeholder:italic placeholder:text-[#959698] focus:outline-none focus:border-[#03421E]"
        />
      </div>
    </header>
  );
}

function ViewInMyPortalButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 bg-[#03421E] hover:bg-[#022e15] text-white text-[12px] px-3 py-1.5 rounded-[5px] transition-colors shrink-0"
    >
      <span>View in MyPortal</span>
      <img src="./assets/5909f95439df4c4d.svg" alt="" className="w-[12px] h-[12px]" />
    </button>
  );
}

function DashboardView({ searchQuery, onNavigate, onNotify }) {
  const scrollRef = useRef(null);
  const q = searchQuery.trim().toLowerCase();

  const filteredEvents = UPCOMING_EVENTS.filter(
    (ev) => !q || ev.title.toLowerCase().includes(q) || ev.course.toLowerCase().includes(q)
  );
  const filteredCourses = COURSES.filter(
    (c) => !q || c.title.toLowerCase().includes(q) || c.faculty.toLowerCase().includes(q)
  );

  const scrollCourses = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
    }
  };

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="text-[#313131] font-bold text-[28px] sm:text-[36px] lg:text-[40px] leading-[1.08]">
        <h1>Hi, Juan</h1>
        <p>Welcome back!</p>
      </div>

      {/* Top Responsive Grid: Announcements + Status/Events */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Announcements Panel */}
        <section className="xl:col-span-7 bg-white border border-[#959698] rounded-[12px] overflow-hidden flex flex-col shadow-sm">
          <div className="px-5 py-3.5 border-b border-[#959698] flex items-center justify-between">
            <h2 className="text-[18px] sm:text-[20px] font-bold text-[#323233]">Announcements</h2>
            <button
              type="button"
              onClick={() => onNavigate("announcements")}
              className="text-xs font-semibold text-[#03421E] hover:underline"
            >
              View all →
            </button>
          </div>

          <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 flex-1">
            {/* Featured Announcement */}
            <article className="md:col-span-7 border border-[#959698] rounded-[10px] overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow">
              <div className="h-[165px] overflow-hidden border-b border-[#959698]">
                <img
                  src="./assets/03057a3821e37ea8.png"
                  alt="UPOU Student Orientation and Announcements"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col gap-2">
                <p className="text-[11px] text-[#636465]">Today, 12 June 2026 · 2:35 PM</p>
                <h3 className="text-[18px] font-bold leading-[22px] text-[#313131]">
                  DON&apos;T MISS OUT! CAST YOUR VOTE NOW!
                </h3>
                <p className="text-[12px] leading-[17px] text-[#323233]">
                  1 day left to cast your vote for the UPOU University Student Council General Elections 2025! 🗳️
                </p>
                <p className="text-[12px] leading-[17px] text-[#323233]">
                  Voting is extended until December 13, 2025, 12 noon via{" "}
                  <a
                    href="https://tagpuan.upou.edu.ph/"
                    target="_blank"
                    rel="noreferrer"
                    className="underline text-[#03421E] font-medium"
                  >
                    tagpuan.upou.edu.ph
                  </a>
                  . Let your voice be heard! ✨
                </p>
              </div>
            </article>

            {/* Secondary Stacked Advisories */}
            <div className="md:col-span-5 flex flex-col gap-4">
              {[
                {
                  date: "Friday, 12 December 2025 · 2:35 PM",
                  title: "29th Commencement Exercises of UPOU",
                  body: "Join us at the UPOU International Convention Center to celebrate our graduating scholars.",
                  img: "./assets/4e6c018424969c0f.png",
                },
                {
                  date: "Friday, 12 December 2025 · 2:35 PM",
                  title: "Call for Nominations: Student Council",
                  body: "The UPOU Committee on Elections is now accepting nominations for student leadership positions.",
                  img: "./assets/82267.png",
                },
              ].map((card) => (
                <article
                  key={card.title}
                  onClick={() => onNavigate("announcements")}
                  className="border border-[#959698] rounded-[10px] overflow-hidden bg-white flex-1 flex flex-col cursor-pointer hover:border-[#03421E] hover:shadow-sm transition-all"
                >
                  <div className="h-[74px] overflow-hidden border-b border-[#959698]">
                    <img src={card.img} alt={card.title} className="w-full h-full object-cover object-top" />
                  </div>
                  <div className="p-3">
                    <p className="text-[10px] text-[#636465]">{card.date}</p>
                    <h3 className="text-[13px] font-bold leading-[16px] text-[#313131] mt-1">{card.title}</h3>
                    <p className="text-[11px] leading-[15px] text-[#636465] mt-1 line-clamp-2">{card.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Right Column: Enrollment Status + Upcoming Events */}
        <div className="xl:col-span-5 flex flex-col gap-5">
          <section className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden shadow-sm">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#c6c8ca] flex items-center justify-between gap-2">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-[14px] text-[#636465]">Enrollment Status:</span>
                <span className="text-[16px] sm:text-[18px] font-bold text-[#323233]">
                  Term 2 | 2025-2026 | Enrolled
                </span>
              </div>
              <button
                type="button"
                onClick={() => onNavigate("enrollment")}
                className="text-xs font-semibold text-[#03421E] hover:underline shrink-0"
              >
                Form 5 →
              </button>
            </div>

            <div className="grid grid-cols-3 divide-x divide-[#c6c8ca] text-center py-4">
              <div className="px-2">
                <p className="text-[12px] sm:text-[14px] text-[#636465]">Estimated GWA</p>
                <p className="text-[30px] sm:text-[40px] font-bold leading-tight text-[#323233] mt-1">1.30</p>
              </div>
              <div className="px-2">
                <p className="text-[12px] sm:text-[14px] text-[#636465]">Units Earned</p>
                <p className="text-[30px] sm:text-[40px] font-bold leading-tight text-[#323233] mt-1">84</p>
              </div>
              <div className="px-2">
                <p className="text-[12px] sm:text-[14px] text-[#636465]">Remaining Units</p>
                <p className="text-[30px] sm:text-[40px] font-bold leading-tight text-[#323233] mt-1">123</p>
              </div>
            </div>
          </section>

          <section className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden flex-1 flex flex-col shadow-sm">
            <div className="px-4 sm:px-5 py-3.5 border-b border-[#c6c8ca] flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-[18px] sm:text-[20px] font-bold text-[#323233]">Upcoming Events</h2>
              <ViewInMyPortalButton onClick={() => onNotify("Opening Upcoming Events in MyPortal...")} />
            </div>

            <div className="divide-y divide-[#c6c8ca] max-h-[255px] overflow-y-auto">
              {filteredEvents.length === 0 ? (
                <p className="px-5 py-8 text-sm text-[#636465] text-center">No matching upcoming events.</p>
              ) : (
                filteredEvents.map((ev) => (
                  <div
                    key={ev.id}
                    className="px-4 sm:px-5 py-3 flex items-center justify-between gap-3 hover:bg-[#F8FAFD] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-[15px] sm:text-[17px] font-medium text-[#323233] truncate">{ev.title}</p>
                      <p className="text-[12px] sm:text-[13px] text-[#636465] truncate">{ev.course}</p>
                    </div>
                    <div className="text-right shrink-0 text-[11px] sm:text-[12px] leading-[15px] text-[#7C0C10]">
                      <p>{ev.date}</p>
                      <p>{ev.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Bottom: Course Progress */}
      <section className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden shadow-sm">
        <div className="px-5 py-3.5 border-b border-[#c6c8ca] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-[18px] sm:text-[20px] font-bold text-[#323233]">Course Progress</h2>
            <ViewInMyPortalButton onClick={() => onNotify("Opening Course Progress in MyPortal...")} />
          </div>
          <div className="hidden sm:flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollCourses(-1)}
              className="w-8 h-8 rounded-full border border-[#c6c8ca] hover:bg-[#F8FAFD] flex items-center justify-center text-[#323233]"
              aria-label="Scroll courses left"
            >
              ‹
            </button>
            <button
              type="button"
              onClick={() => scrollCourses(1)}
              className="w-8 h-8 rounded-full border border-[#c6c8ca] hover:bg-[#F8FAFD] flex items-center justify-center text-[#323233]"
              aria-label="Scroll courses right"
            >
              ›
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:overflow-x-auto gap-5 scroll-smooth"
        >
          {filteredCourses.length === 0 ? (
            <p className="col-span-full text-sm text-[#636465] text-center py-6 w-full">No matching courses.</p>
          ) : (
            filteredCourses.map((course) => (
              <article
                key={course.code}
                className="lg:w-[320px] lg:shrink-0 bg-white border border-[#c6c8ca] rounded-[10px] overflow-hidden flex flex-col justify-between hover:shadow-md hover:border-[#03421E] transition-all"
              >
                <div>
                  <div className="h-[116px] overflow-hidden border-b border-[#c6c8ca]">
                    <img src={course.banner} alt={course.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="px-4 pt-3">
                    <h3 className="text-[17px] leading-[21px] text-[#323233] font-medium">{course.title}</h3>
                  </div>
                </div>

                <div className="px-4 pb-4 pt-3 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src="./assets/d5b76dfc51549729.png"
                        alt={course.faculty}
                        className="w-[28px] h-[28px] rounded-full object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-[13px] leading-[15px] text-[#636465] truncate">{course.faculty}</p>
                        <p className="text-[10px] leading-[12px] text-[#636465]">Faculty in Charge</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onNotify(`Opened course files for ${course.code}`)}
                        className="p-1.5 rounded-md hover:bg-[#F8FAFD] transition-colors"
                        aria-label={`Files for ${course.code}`}
                      >
                        <img src="./assets/05f21f79b32a34b7.svg" alt="" className="w-[22px] h-[22px]" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNotify(`${course.title} — ${course.progress}% complete`)}
                        className="p-1.5 rounded-md hover:bg-[#F8FAFD] transition-colors"
                        aria-label={`Info for ${course.code}`}
                      >
                        <img src="./assets/3613daa2267bfac7.svg" alt="" className="w-[22px] h-[22px]" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] text-[#636465] mb-1">
                      <span>Course Progress</span>
                      <span className="font-semibold">{course.progress}%</span>
                    </div>
                    <div className="w-full h-[6px] bg-[#d9d9d9] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#F4AB23] rounded-full transition-all duration-500"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </div>
  );
}

function AcademicRecordsView({ searchQuery }) {
  const [activeTab, setActiveTab] = useState("GWA Record");
  const [selectedTerm, setSelectedTerm] = useState("ALL");
  const tabs = ["GWA Record", "Checklist", "TOC", "Free Tuition", "MRR"];
  const q = searchQuery.trim().toLowerCase();

  const termOptions = Array.from(
    new Set(GWA_RECORDS.map((r) => `${r.ay} · ${r.term}`))
  );

  const termFiltered =
    selectedTerm === "ALL"
      ? GWA_RECORDS
      : GWA_RECORDS.filter((r) => `${r.ay} · ${r.term}` === selectedTerm);

  const rows = termFiltered.filter(
    (r) =>
      !q ||
      r.course.toLowerCase().includes(q) ||
      r.ay.toLowerCase().includes(q) ||
      r.term.toLowerCase().includes(q)
  );

  const calcUnits = termFiltered.reduce((sum, r) => sum + r.units, 0);
  const calcGwa =
    calcUnits > 0
      ? (
          termFiltered.reduce((sum, r) => sum + parseFloat(r.grade) * r.units, 0) /
          calcUnits
        ).toFixed(2)
      : "0.00";

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="flex items-center gap-6 overflow-x-auto border-b border-[#d9d9d9] pb-px">
        {tabs.map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`pb-3 text-[15px] whitespace-nowrap transition-colors border-b-[4px] ${
                isActive
                  ? "border-[#03421E] text-[#03421E] font-bold"
                  : "border-transparent text-[#636465] hover:text-[#03421E]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Top Metrics + GWA Calculator (matches 211:68 Academic Record) */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-white border border-[#c6c8ca] rounded-[10px] px-5 py-3 text-center min-w-[140px]">
            <p className="text-[13px] text-[#636465]">Estimated GWA</p>
            <p className="text-[32px] font-bold text-[#323233] leading-tight mt-0.5">1.25</p>
          </div>
          <div className="bg-white border border-[#c6c8ca] rounded-[10px] px-5 py-3 text-center min-w-[175px]">
            <p className="text-[13px] text-[#636465]">Estimated Units Earned</p>
            <p className="text-[32px] font-bold text-[#323233] leading-tight mt-0.5">84</p>
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between lg:justify-end gap-5 flex-1">
          <div className="w-full sm:w-[290px]">
            <label htmlFor="gwa-term-select" className="block text-[13px] text-[#323233] mb-1.5">
              GWA Calculator
            </label>
            <select
              id="gwa-term-select"
              value={selectedTerm}
              onChange={(e) => setSelectedTerm(e.target.value)}
              className="w-full h-[38px] px-3 bg-white border border-[#c6c8ca] rounded-[6px] text-[13px] text-[#636465] italic focus:outline-none focus:border-[#03421E]"
            >
              <option value="ALL">Select Academic Year and Term</option>
              {termOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-6 text-center">
            <div>
              <p className="text-[13px] text-[#636465]">GWA</p>
              <p className="text-[32px] font-bold text-[#323233] leading-tight">{calcGwa}</p>
            </div>
            <div>
              <p className="text-[13px] text-[#636465]">Units</p>
              <p className="text-[32px] font-bold text-[#323233] leading-tight">{calcUnits}</p>
            </div>
          </div>
        </div>
      </div>

      {activeTab === "GWA Record" ? (
        <div className="space-y-2">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left border-collapse">
              <thead>
                <tr className="bg-[#7C0C10] text-white text-[12px] font-bold uppercase tracking-wide">
                  <th className="py-3 px-4 rounded-tl-[8px]">Academic Year</th>
                  <th className="py-3 px-4">Semester</th>
                  <th className="py-3 px-4">Course Name</th>
                  <th className="py-3 px-3 text-center">Units</th>
                  <th className="py-3 px-3 text-center">Final Grade</th>
                  <th className="py-3 px-3 text-center">Comp Grade</th>
                  <th className="py-3 px-4 text-center rounded-tr-[8px]">Remarks</th>
                </tr>
              </thead>
              <tbody className="bg-white border border-[#c6c8ca] divide-y divide-[#c6c8ca] text-[13px] text-[#323233]">
                {rows.map((r, idx) => (
                  <tr key={idx} className="hover:bg-[#F8FAFD] transition-colors">
                    <td className="py-2.5 px-4 whitespace-nowrap">{r.ay}</td>
                    <td className="py-2.5 px-4 whitespace-nowrap">{r.term}</td>
                    <td className="py-2.5 px-4">{r.course}</td>
                    <td className="py-2.5 px-3 text-center">{r.units}</td>
                    <td className="py-2.5 px-3 text-center">{r.grade}</td>
                    <td className="py-2.5 px-3 text-center">{r.comp}</td>
                    <td className="py-2.5 px-4 text-center">{r.comp ? r.remarks : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#c6c8ca] rounded-[12px] p-6 sm:p-8 text-[#323233] shadow-sm">
          <h2 className="text-[20px] font-bold mb-2">{activeTab}</h2>
          <p className="text-[14px] text-[#636465] leading-relaxed">
            {activeTab === "Checklist" && "BA Multimedia Studies curriculum checklist: 84 of 144 required units completed (58%)."}
            {activeTab === "TOC" && "Transfer of Credits: No pending credit transfer evaluations on file."}
            {activeTab === "Free Tuition" && "Free Higher Education (RA 10931) status: Eligible for AY 2025-2026."}
            {activeTab === "MRR" && "Maximum Residency Rule (MRR): Within regular residency period (Year 3 of 6)."}
          </p>
        </div>
      )}
    </div>
  );
}

function EnrollmentView({ onNotify }) {
  const form5Courses = [
    { code: "MMS 130", subject: "Knowledge Management", units: "3.00" },
    { code: "MMS 142", subject: "Introduction to Web Development", units: "3.00" },
    { code: "MMS 143", subject: "Introduction to Web Accessibility", units: "3.00" },
    { code: "MMS 150", subject: "Introduction to UX/UI Design", units: "3.00" },
  ];

  const fees = [
    { item: "Computer Fee - Energy", amount: "250.00" },
    { item: "Computer Fee - Technology", amount: "610.00" },
    { item: "Library Fee", amount: "1,100.00" },
    { item: "Registration Fee", amount: "40.00" },
    { item: "Inst. Materials Fee", amount: "400.00" },
    { item: "Tuition Fee", amount: "12,000.00" },
    { item: "Total Fees", amount: "14,400.00", bold: true },
    { item: "Less: Scholarship/Privileges", amount: "0.00" },
    { item: "Less: Tuition Subsidy", amount: "-12,000.00" },
    { item: "Less: Other School Fees Subsidy", amount: "-2,400.00" },
    { item: "Less: Loan", amount: "0.00" },
  ];

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {["A.Y 2025-2026", "Enrolled", "2nd Trimester"].map((label) => (
          <div
            key={label}
            className="bg-white border border-[#c6c8ca] rounded-[12px] px-5 py-4 text-center text-[22px] sm:text-[26px] font-bold text-[#323233] shadow-sm"
          >
            {label}
          </div>
        ))}
      </div>

      <section className="bg-white border border-[#c6c8ca] rounded-[16px] p-4 sm:p-6 space-y-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <img src="./assets/de83c2269e40055b.png" alt="UPOU Seal" className="w-[56px] h-[56px] sm:w-[68px] sm:h-[68px] object-contain" />
            <div>
              <p className="text-[12px] sm:text-[14px] font-bold text-[#1e1e1e] uppercase">
                University of the Philippines Open University
              </p>
              <p className="text-[15px] sm:text-[18px] font-bold text-[#7C0C10] uppercase">
                UP FORM 5. CERTIFICATE OF REGISTRATION
              </p>
            </div>
          </div>

          <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-2">
            <p className="text-[12px] text-[#313131] font-bold">Reg. No: 202512345678</p>
            <div className="flex items-center gap-3">
              <span className="text-[26px] sm:text-[30px] font-bold text-[#03421E] leading-none">Enrolled</span>
              <button
                type="button"
                onClick={() => {
                  onNotify("Preparing Form 5 for print...");
                  window.print();
                }}
                className="text-xs px-3 py-1.5 rounded-md border border-[#03421E] text-[#03421E] hover:bg-[#edf5f0] transition-colors"
              >
                Print
              </button>
            </div>
          </div>
        </div>

        <div className="border border-[#c6c8ca] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 text-[12px]">
          <div className="p-2.5 border-b sm:border-r border-[#c6c8ca] lg:col-span-2">
            <p className="text-[10px] text-[#636465]">Student Number</p>
            <p className="font-bold text-[#1e1e1e]">2022-0461</p>
          </div>
          <div className="p-2.5 border-b lg:border-r border-[#c6c8ca]">
            <p className="text-[10px] text-[#636465]">Name</p>
            <p className="font-bold text-[#1e1e1e]">Juan Dela Cruz</p>
          </div>
          <div className="p-2.5 border-b sm:border-r border-[#c6c8ca]">
            <p className="text-[10px] text-[#636465]">Sex / Citizenship</p>
            <p className="font-bold text-[#1e1e1e]">Male · Philippines</p>
          </div>
          <div className="p-2.5 border-b border-[#c6c8ca]">
            <p className="text-[10px] text-[#636465]">Civil Status</p>
            <p className="font-bold text-[#1e1e1e]">Single</p>
          </div>
          <div className="p-2.5 border-b sm:border-r border-[#c6c8ca] lg:col-span-2">
            <p className="text-[10px] text-[#636465]">Term</p>
            <p className="font-bold text-[#1e1e1e]">Second Trimester AY 2025-2026</p>
          </div>
          <div className="p-2.5 border-b lg:border-r border-[#c6c8ca] lg:col-span-2">
            <p className="text-[10px] text-[#636465]">Program/Major</p>
            <p className="font-bold text-[#1e1e1e]">Bachelor of Arts in Multimedia Studies</p>
          </div>
          <div className="p-2.5 border-b border-[#c6c8ca]">
            <p className="text-[10px] text-[#636465]">Batch</p>
            <p className="font-bold text-[#1e1e1e]">1st Trim AY 2023-2024</p>
          </div>
          <div className="p-2.5 border-b sm:border-b-0 sm:border-r border-[#c6c8ca] lg:col-span-4">
            <p className="text-[10px] text-[#636465]">Faculty</p>
            <p className="font-bold text-[#1e1e1e]">Faculty of Information and Communication Technology</p>
          </div>
          <div className="p-2.5">
            <p className="text-[10px] text-[#636465]">Career</p>
            <p className="font-bold text-[#1e1e1e]">Undergraduate</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 space-y-5">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[420px] border border-[#c6c8ca] text-[12px] border-collapse">
                <thead>
                  <tr className="bg-[#F8FAFD] border-b border-[#c6c8ca] text-left">
                    <th className="p-2.5 border-r border-[#c6c8ca]">Course Code</th>
                    <th className="p-2.5 border-r border-[#c6c8ca]">Course/Subject</th>
                    <th className="p-2.5 text-right">Units</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#c6c8ca]">
                  {form5Courses.map((c) => (
                    <tr key={c.code}>
                      <td className="p-2.5 border-r border-[#c6c8ca] font-medium">{c.code}</td>
                      <td className="p-2.5 border-r border-[#c6c8ca]">{c.subject}</td>
                      <td className="p-2.5 text-right">{c.units}</td>
                    </tr>
                  ))}
                  <tr className="bg-[#F8FAFD] font-bold">
                    <td colSpan="2" className="p-2.5 border-r border-[#c6c8ca]">Total Number of Units</td>
                    <td className="p-2.5 text-right">12.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="border border-[#c6c8ca] divide-y divide-[#c6c8ca] text-[12px]">
              <div className="p-2.5">
                <p className="text-[10px] text-[#636465]">Home Address</p>
                <p>#32 Brgy. Di Mapukawpukaw, Makati City, Philippines</p>
              </div>
              <div className="p-2.5">
                <p className="text-[10px] text-[#636465]">Email Address</p>
                <p>jdl123@up.edu.ph</p>
              </div>
              <div className="p-2.5">
                <p className="text-[10px] text-[#636465]">Telephone Number</p>
                <p>+63 912 345 6789</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <table className="w-full border border-[#c6c8ca] text-[12px] border-collapse">
              <thead>
                <tr className="bg-[#F8FAFD] border-b border-[#c6c8ca] text-left">
                  <th colSpan="2" className="p-2.5 font-bold">Payment Details</th>
                </tr>
                <tr className="border-b border-[#c6c8ca] text-[11px] text-[#636465]">
                  <th className="p-2 border-r border-[#c6c8ca] text-left">Item</th>
                  <th className="p-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c6c8ca]">
                {fees.map((f) => (
                  <tr key={f.item} className={f.bold ? "font-bold bg-[#F8FAFD]" : ""}>
                    <td className="p-2 border-r border-[#c6c8ca]">{f.item}</td>
                    <td className="p-2 text-right">{f.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            <div className="border border-[#c6c8ca] p-3 flex items-center justify-between font-bold text-[14px] bg-white text-[#1e1e1e]">
              <span>Amount Payable</span>
              <span>0.00</span>
            </div>
          </div>
        </div>

        {/* Student Pledge & Assent (matches UP Form 5 design) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
          <div className="border border-[#c6c8ca] p-4 text-[11px] leading-relaxed text-[#323233] space-y-2">
            <p className="font-bold text-[12px]">Student Pledge</p>
            <p>This is to certify that:</p>
            <p>All information provided above is true and correct.</p>
            <p>
              In consideration of my admission to the University of the Philippines System (UP) and of the privileges of a student in this institution, I hereby promise and pledge to abide by and comply with all the rules and regulations laid down by competent authority in the University System and in the College or School in which I am enrolled.
            </p>
            <p className="pt-1 text-[#636465]">Date: January 30, 2025</p>
          </div>

          <div className="border border-[#c6c8ca] p-4 text-[11px] leading-relaxed text-[#323233] space-y-2 flex flex-col justify-between">
            <div className="space-y-2">
              <p className="font-bold text-[12px]">Assent</p>
              <p>I have read and understood the latest UP Privacy Notice for Students.</p>
              <p>
                I therefore agree that my personal information will be processed by UP pursuant to our contract and that I necessarily grant UP consent for the processing of my sensitive personal information required by the applicable rules and regulations that UP adopted in order for the University to provide me with quality education such that there is no further need for UP to obtain my consent for such processing done in the exercise of UP&apos;s academic freedom.
              </p>
            </div>
            <p className="font-bold pt-2">sgd: Juan Dela Cruz</p>
          </div>
        </div>
      </section>
    </div>
  );
}

function DocumentsView({ searchQuery, onNotify }) {
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [notes, setNotes] = useState("");
  const q = searchQuery.trim().toLowerCase();
  const items = DOCUMENT_REQUESTS.filter(
    (d) => !q || d.title.toLowerCase().includes(q) || d.kind.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setSelectedDoc(item);
              setNotes("");
            }}
            className="bg-white border border-[#d9d9d9] rounded-[12px] shadow-sm p-5 flex items-center justify-between gap-4 text-left hover:border-[#03421E] hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-4 min-w-0">
              <img src="./assets/abf42.svg" alt="" className="w-[44px] h-[44px] shrink-0" />
              <div className="min-w-0">
                <p className="text-[11px] text-[#636465] uppercase tracking-wide">{item.kind}</p>
                <p className="text-[17px] sm:text-[19px] font-bold text-[#323233] leading-snug">
                  {item.title}
                </p>
              </div>
            </div>
            <div className="w-[40px] h-[40px] rounded-full bg-[#03421E] flex items-center justify-center shrink-0 group-hover:translate-x-0.5 transition-transform">
              <img src="./assets/75bdb.svg" alt="" className="w-[22px] h-[22px] brightness-0 invert" />
            </div>
          </button>
        ))}
      </div>

      {selectedDoc && (
        <div
          onClick={() => setSelectedDoc(null)}
          className="fixed inset-0 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[16px] max-w-md w-full p-6 shadow-2xl space-y-4 animate-modal-enter"
          >
            <div>
              <p className="text-xs uppercase text-[#636465]">{selectedDoc.kind}</p>
              <h3 className="text-xl font-bold text-[#323233] mt-0.5">{selectedDoc.title}</h3>
            </div>
            <p className="text-sm text-[#636465] leading-relaxed">{selectedDoc.description}</p>
            <div>
              <label className="block text-xs font-semibold text-[#323233] mb-1">
                Additional Notes (Optional)
              </label>
              <textarea
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Include course code, term, or special instructions..."
                className="w-full border border-[#c6c8ca] rounded-[8px] p-2.5 text-sm focus:outline-none focus:border-[#03421E]"
              />
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-4 py-2 text-sm rounded-[8px] border border-[#c6c8ca] hover:bg-[#F8FAFD]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onNotify(`Submitted ${selectedDoc.title} for Juan Dela Cruz (2022-0461).`);
                  setSelectedDoc(null);
                }}
                className="px-4 py-2 text-sm font-semibold rounded-[8px] bg-[#03421E] text-white hover:bg-[#022e15]"
              >
                Submit Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ResourcesView({ searchQuery }) {
  const q = searchQuery.trim().toLowerCase();
  const subs = SUBSCRIPTION_RESOURCES.filter(
    (r) => !q || r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q)
  );
  const guides = STUDENT_LIFE_GUIDES.filter(
    (g) => !q || g.title.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-8 animate-page-enter">
      {/* UP Subscription Resources */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#323233]">UP Subscription Resources</h2>
          <p className="text-[13px] text-[#636465] mt-1 max-w-2xl">
            We are pleased to inform you that the UP System subscription to the following databases has been renewed for Calendar Year 2026:
          </p>
        </div>

        <div className="bg-[#F8FAFD] border border-[#d9e0ea] rounded-[14px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {subs.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-[#c6c8ca] rounded-[10px] p-3.5 flex items-center gap-3 hover:border-[#03421E] hover:shadow-md transition-all group"
            >
              <div className="w-[44px] h-[44px] rounded-full bg-[#7C0C10] text-white font-serif font-bold text-sm flex items-center justify-center shrink-0">
                {item.badge}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-bold text-[14px] text-[#323233] truncate group-hover:text-[#03421E]">
                    {item.name}
                  </p>
                  <span className="text-xs text-[#636465] shrink-0">↗</span>
                </div>
                <p className="text-[11px] text-[#636465] line-clamp-2 mt-0.5">{item.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* UPOU Student Life Navigation */}
      <section className="space-y-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#323233]">UPOU Student Life Navigation</h2>
          <p className="text-[13px] text-[#636465] mt-1 max-w-2xl">
            Walkthrough guides to help you navigate student portals, academic policies, and online learning at UPOU.
          </p>
        </div>

        <div className="bg-[#F8FAFD] border border-[#d9e0ea] rounded-[14px] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {guides.map((g) => (
            <a
              key={g.title}
              href={g.href}
              target="_blank"
              rel="noreferrer"
              className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden hover:border-[#03421E] hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-[130px] overflow-hidden border-b border-[#e4e8ee]">
                <img src={g.image} alt={g.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-4 text-center flex-1 flex items-center justify-center">
                <p className="text-[14px] font-bold text-[#323233]">{g.title}</p>
              </div>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function AnnouncementsView({ searchQuery }) {
  const [page, setPage] = useState(1);
  const [activeArticle, setActiveArticle] = useState(null);
  const q = searchQuery.trim().toLowerCase();
  const items = ANNOUNCEMENTS_FEED.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-8 animate-page-enter">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((item) => (
          <article
            key={item.id}
            onClick={() => setActiveArticle(item)}
            className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden flex flex-col cursor-pointer hover:border-[#03421E] hover:shadow-md transition-all"
          >
            <div className="h-[160px] overflow-hidden border-b border-[#e4e8ee]">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4 flex-1 flex flex-col gap-2">
              <p className="text-[11px] text-[#636465]">{item.date}</p>
              <h3 className="text-[16px] font-bold leading-[20px] text-[#323233]">{item.title}</h3>
              <p className="text-[12px] leading-[17px] text-[#636465]">{item.excerpt}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="flex justify-center overflow-x-auto">
        <div className="inline-flex items-center gap-1 border border-[#c6c8ca] rounded-[8px] px-2.5 py-1.5 bg-white text-[13px]">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-2 py-1 hover:text-[#03421E]"
            aria-label="Previous page"
          >
            ‹
          </button>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setPage(n)}
              className={`w-7 h-7 rounded-[6px] flex items-center justify-center transition-colors ${
                page === n ? "bg-[#03421E] text-white font-bold" : "text-[#323233] hover:bg-gray-100"
              }`}
            >
              {n}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(10, p + 1))}
            className="px-2 py-1 hover:text-[#03421E]"
            aria-label="Next page"
          >
            ›
          </button>
        </div>
      </div>

      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 bg-black/45 backdrop-blur-[1px] flex items-center justify-center p-4 z-50"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-[16px] max-w-lg w-full overflow-hidden shadow-2xl animate-modal-enter"
          >
            <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-48 object-cover" />
            <div className="p-6 space-y-3">
              <p className="text-xs text-[#636465]">{activeArticle.date}</p>
              <h3 className="text-xl font-bold text-[#323233]">{activeArticle.title}</h3>
              <p className="text-sm text-[#444746] leading-relaxed">{activeArticle.fullText}</p>
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 text-sm font-semibold rounded-[8px] bg-[#03421E] text-white hover:bg-[#022e15]"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OfficesView({ searchQuery }) {
  const q = searchQuery.trim().toLowerCase();
  const offices = UPOU_OFFICES.filter(
    (o) =>
      !q ||
      o.name.toLowerCase().includes(q) ||
      o.email.toLowerCase().includes(q) ||
      o.contact.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Helpdesk Info Banner */}
      <div className="bg-[#F8FAFD] border border-[#c6c8ca] rounded-[12px] p-4 flex items-start sm:items-center gap-3">
        <img src="./assets/3613daa2267bfac7.svg" alt="" className="w-6 h-6 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-[13px] text-[#444746] leading-relaxed">
          The University provides support for admission procedures, academic concerns, enrollment processes, and more. For inquiries, file a ticket at the UP Open University Helpdesk:{" "}
          <a href="mailto:upouhelpdesk@upou.edu.ph" className="font-semibold text-[#03421E] underline">
            upouhelpdesk@upou.edu.ph
          </a>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {offices.map((office) => (
          <article
            key={office.name}
            className="bg-white border border-[#c6c8ca] rounded-[12px] p-4 flex flex-col justify-between gap-3 hover:border-[#03421E] hover:shadow-md transition-all"
          >
            <h3 className="font-bold text-[15px] leading-snug text-[#323233]">{office.name}</h3>
            <div className="space-y-1 text-[12px] text-[#636465]">
              <p className="truncate">
                Email:{" "}
                <a href={`mailto:${office.email}`} className="text-[#03421E] hover:underline">
                  {office.email}
                </a>
              </p>
              <p>Tel No.: {office.tel}</p>
              <p>Contact: {office.contact}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function HelpView({ searchQuery }) {
  const [openIndex, setOpenIndex] = useState(0);
  const q = searchQuery.trim().toLowerCase();
  const filtered = FAQS.filter(
    (f) => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)
  );

  return (
    <div className="space-y-6 animate-page-enter">
      <div className="bg-[#F8FAFD] border border-[#c6c8ca] rounded-[12px] p-4 flex items-start sm:items-center gap-3">
        <img src="./assets/3613daa2267bfac7.svg" alt="" className="w-6 h-6 shrink-0 mt-0.5 sm:mt-0" />
        <p className="text-[13px] text-[#444746] leading-relaxed">
          Need direct assistance? File a support ticket with the UP Open University Helpdesk at{" "}
          <a href="mailto:upouhelpdesk@upou.edu.ph" className="font-semibold text-[#03421E] underline">
            upouhelpdesk@upou.edu.ph
          </a>
        </p>
      </div>

      <div>
        <h2 className="text-[20px] font-bold text-[#323233] mb-3">FAQs on UP Open University</h2>
        <section className="bg-white border border-[#c6c8ca] rounded-[12px] overflow-hidden divide-y divide-[#d9e0ea] shadow-sm">
          {filtered.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-4 text-left hover:bg-[#F8FAFD] transition-colors"
                >
                  <span className="text-[14px] sm:text-[15px] font-medium text-[#323233]">{faq.q}</span>
                  <svg
                    className={`w-4 h-4 text-[#323233] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-[13px] sm:text-[14px] text-[#636465] leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
}

function ProfileView({ onNotify }) {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: "Juan",
    middleName: "Ibarra",
    lastName: "Dela Cruz",
    birthMonth: "February",
    birthDay: "28",
    birthYear: "2002",
    sex: "Male",
    status: "Single",
    homeAddress: "#32 Brgy. Di Mapukawpukaw, Makati City",
    workAddress: "N/A",
    mobile: "09123456789",
    telephone: "(02) 1234-5678",
    upMail: "jdl123@up.edu.ph",
    personalMail: "juandelacruz@gmail.com",
  });

  const fieldCls = (editable) =>
    `w-full rounded-full border px-3.5 py-2 text-[13px] transition-colors ${
      editable
        ? "bg-white border-[#03421E] text-[#323233] focus:outline-none focus:ring-2 focus:ring-[#03421E]/20"
        : "bg-[#F8FAFD] border-[#c6c8ca] text-[#636465]"
    }`;

  return (
    <div className="space-y-6 animate-page-enter">
      {/* Header Summary */}
      <div className="flex flex-col sm:flex-row items-center sm:items-center gap-5">
        <img
          src="./assets/3186c744cd2ed046.png"
          alt="Juan Dela Cruz"
          className="w-[130px] h-[130px] sm:w-[160px] sm:h-[160px] rounded-full object-cover shadow-md ring-4 ring-[#F8FAFD] shrink-0"
        />
        <div className="w-full max-w-md space-y-2.5">
          <div className="rounded-full border border-[#c6c8ca] bg-white px-4 py-2 text-[13px] text-[#323233]">
            <span className="text-[#636465]">Student Number:</span> <strong>2022-0461</strong>
          </div>
          <div className="rounded-full border border-[#c6c8ca] bg-white px-4 py-2 text-[13px] text-[#323233]">
            <span className="text-[#636465]">Name:</span>{" "}
            <strong>{profile.firstName} {profile.lastName}</strong>
          </div>
          <div className="rounded-full border border-[#c6c8ca] bg-white px-4 py-2 text-[13px] text-[#323233]">
            <span className="text-[#636465]">Program:</span>{" "}
            <strong>Bachelor of Arts in Multimedia Studies</strong>
          </div>
        </div>
      </div>

      {/* 2-Column Responsive Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <section className="bg-white border border-[#c6c8ca] rounded-[16px] p-5 sm:p-6 space-y-4 shadow-sm">
          <h2 className="text-[19px] font-bold text-[#323233]">Personal Information</h2>

          <div>
            <p className="text-xs font-bold text-[#323233] mb-1.5">Name</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <input
                disabled={!editing}
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                className={fieldCls(editing)}
              />
              <input
                disabled={!editing}
                value={profile.middleName}
                onChange={(e) => setProfile({ ...profile, middleName: e.target.value })}
                className={fieldCls(editing)}
              />
              <input
                disabled={!editing}
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                className={fieldCls(editing)}
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-bold text-[#323233] mb-1.5">Birthdate</p>
            <div className="grid grid-cols-3 gap-2.5">
              <input disabled={!editing} value={profile.birthMonth} onChange={(e) => setProfile({ ...profile, birthMonth: e.target.value })} className={fieldCls(editing)} />
              <input disabled={!editing} value={profile.birthDay} onChange={(e) => setProfile({ ...profile, birthDay: e.target.value })} className={fieldCls(editing)} />
              <input disabled={!editing} value={profile.birthYear} onChange={(e) => setProfile({ ...profile, birthYear: e.target.value })} className={fieldCls(editing)} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs font-bold text-[#323233] mb-1.5">Sex</p>
              <input disabled={!editing} value={profile.sex} onChange={(e) => setProfile({ ...profile, sex: e.target.value })} className={fieldCls(editing)} />
            </div>
            <div>
              <p className="text-xs font-bold text-[#323233] mb-1.5">Civil Status</p>
              <input disabled={!editing} value={profile.status} onChange={(e) => setProfile({ ...profile, status: e.target.value })} className={fieldCls(editing)} />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-[#323233]">Home & Work Address</p>
            <input disabled={!editing} value={profile.homeAddress} onChange={(e) => setProfile({ ...profile, homeAddress: e.target.value })} className={fieldCls(editing)} />
            <input disabled={!editing} value={profile.workAddress} onChange={(e) => setProfile({ ...profile, workAddress: e.target.value })} className={fieldCls(editing)} />
          </div>

          <div className="space-y-2">
            <p className="text-xs font-bold text-[#323233]">Contact Number & Email</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input disabled={!editing} value={profile.mobile} onChange={(e) => setProfile({ ...profile, mobile: e.target.value })} className={fieldCls(editing)} />
              <input disabled={!editing} value={profile.telephone} onChange={(e) => setProfile({ ...profile, telephone: e.target.value })} className={fieldCls(editing)} />
              <input disabled={!editing} value={profile.upMail} onChange={(e) => setProfile({ ...profile, upMail: e.target.value })} className={fieldCls(editing)} />
              <input disabled={!editing} value={profile.personalMail} onChange={(e) => setProfile({ ...profile, personalMail: e.target.value })} className={fieldCls(editing)} />
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              if (editing) {
                setEditing(false);
                onNotify("Personal information saved.");
              } else {
                setEditing(true);
              }
            }}
            className="w-full py-2.5 rounded-[10px] font-bold text-[14px] text-[#323233] bg-[#F4AB23]/45 hover:bg-[#F4AB23]/65 transition-colors"
          >
            {editing ? "Save Changes" : "Edit Information"}
          </button>
        </section>

        <section className="bg-white border border-[#c6c8ca] rounded-[16px] p-5 sm:p-6 space-y-5 shadow-sm">
          <h2 className="text-[19px] font-bold text-[#323233]">Academic Affiliations</h2>

          <div className="space-y-2">
            <p className="text-xs font-bold text-[#323233]">Organization Affiliations</p>
            {[
              ["Collegian", "Opinion Writer", "2020-2024"],
              ["UX/UI Society", "Marketing", "2023-2024"],
            ].map((row) => (
              <div key={row[0]} className="grid grid-cols-3 gap-2">
                {row.map((val) => (
                  <div key={val} className="rounded-full border border-[#c6c8ca] bg-[#F8FAFD] px-3 py-1.5 text-[12px] text-[#636465] truncate">
                    {val}
                  </div>
                ))}
              </div>
            ))}
          </div>

          {[
            { label: "Scholarship Programs", items: ["Iskolar ng Makati Program", "UP Iskolar ng Bayan Program"] },
            { label: "University Work", items: ["UPOU Student Assistant", "UPOU Researcher"] },
            { label: "Volunteer Programs", items: ["UPOU Ugnayan ng Pahinungód", "UP Diliman Ugnayan ng Pahinungód"] },
          ].map((group) => (
            <div key={group.label} className="space-y-2">
              <p className="text-xs font-bold text-[#323233]">{group.label}</p>
              {group.items.map((item) => (
                <div key={item} className="rounded-full border border-[#c6c8ca] bg-[#F8FAFD] px-4 py-2 text-[13px] text-[#636465]">
                  {item}
                </div>
              ))}
            </div>
          ))}

          <button
            type="button"
            onClick={() => onNotify("Affiliation update request opened.")}
            className="w-full py-2.5 rounded-[10px] font-bold text-[14px] text-[#323233] bg-[#F4AB23]/45 hover:bg-[#F4AB23]/65 transition-colors"
          >
            Edit Information
          </button>
        </section>
      </div>
    </div>
  );
}

function SettingsView({ a11y, onToggleA11y, onOpenLogin }) {
  return (
    <section className="bg-white border border-[#c6c8ca] rounded-[16px] p-6 max-w-2xl space-y-6 shadow-sm animate-page-enter">
      <div>
        <h2 className="text-[22px] font-bold text-[#323233]">Settings & Preferences</h2>
        <p className="text-sm text-[#636465] mt-1">Manage your accessibility and session preferences.</p>
      </div>

      <div className="space-y-3 border-t border-[#e4e8ee] pt-4">
        <p className="text-xs font-bold uppercase tracking-wide text-[#636465]">Display & Accessibility</p>
        {[
          { key: "largeText", label: "Larger Text", desc: "Increase readability across tables and cards." },
          { key: "highContrast", label: "High Contrast Borders", desc: "Strengthen card outlines and focus indicators." },
          { key: "reducedMotion", label: "Reduce Motion", desc: "Minimize transitions and page animations." },
        ].map((item) => (
          <label key={item.key} className="flex items-center justify-between gap-4 p-3 rounded-lg hover:bg-[#F8FAFD] cursor-pointer">
            <div>
              <p className="text-sm font-semibold text-[#323233]">{item.label}</p>
              <p className="text-xs text-[#636465]">{item.desc}</p>
            </div>
            <input
              type="checkbox"
              checked={a11y[item.key]}
              onChange={() => onToggleA11y(item.key)}
              className="w-4 h-4 accent-[#03421E]"
            />
          </label>
        ))}
      </div>

      <div className="border-t border-[#e4e8ee] pt-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[#323233]">Onboarding & Login Screen</p>
          <p className="text-xs text-[#636465]">Preview the UPOU AIMS Login and Forgot Password screens.</p>
        </div>
        <button
          type="button"
          onClick={onOpenLogin}
          className="px-4 py-2 rounded-[8px] bg-[#03421E] text-white text-sm font-semibold hover:bg-[#022e15] transition-colors"
        >
          Preview Login Screen
        </button>
      </div>
    </section>
  );
}

function AuthScreen({ mode, onSwitchMode, onLogin, onNotify }) {
  const [studentNo, setStudentNo] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex items-center justify-center lg:justify-end p-4 sm:p-8 lg:pr-[16%]">
      {/* Full-bleed UPOU Oblation background (node 1225:2245) preserving natural aspect ratio so the full statue & building base stay visible */}
      <img
        src="./assets/710ff23171f2c5d7.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[20%_25%] lg:inset-auto lg:h-[136.5%] lg:w-auto lg:min-w-[106%] lg:max-w-none lg:-left-[5.6%] lg:-top-[16.7%] lg:object-cover pointer-events-none select-none"
      />

      {mode === "login" ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onLogin();
          }}
          className="relative z-10 w-full max-w-[410px] bg-white rounded-[20px] shadow-[0px_4px_16px_rgba(0,0,0,0.28)] px-6 sm:px-8 py-8 sm:py-9 space-y-5 animate-modal-enter"
        >
          <div className="flex flex-col items-center text-center">
            <img
              src="./assets/a9ad7d7f90ad6a99.png"
              alt="UP Open University Seal"
              className="w-[126px] h-[126px] sm:w-[148px] sm:h-[148px] object-contain"
            />
            <div className="mt-4 font-serif font-bold text-[#060101]">
              <p className="text-[21px] sm:text-[25px] leading-tight sm:whitespace-nowrap">
                University of the Philippines
              </p>
              <p className="text-[32px] sm:text-[38px] leading-[1.02] mt-0.5">
                Open University
              </p>
              <p className="text-[12px] sm:text-[13px] text-[#62440e] mt-2">
                Academic Information Management System
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            <input
              type="text"
              value={studentNo}
              onChange={(e) => setStudentNo(e.target.value)}
              placeholder="Student Number"
              className="w-full h-[42px] px-4 bg-white border border-[#636465] rounded-[10px] text-[14px] text-[#323233] placeholder:text-[#636465] focus:outline-none focus:border-[#03421E] focus:ring-2 focus:ring-[#03421E]/20"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full h-[42px] px-4 bg-white border border-[#636465] rounded-[10px] text-[14px] text-[#323233] placeholder:text-[#636465] focus:outline-none focus:border-[#03421E] focus:ring-2 focus:ring-[#03421E]/20"
            />
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  onSwitchMode("forgot");
                }}
                className="text-[12px] text-[#636465] hover:text-[#03421E] hover:underline"
              >
                Forgot Password
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-[42px] rounded-[10px] bg-[#03421E] hover:bg-[#022e15] text-white font-bold text-[14px] transition-colors"
          >
            Log-In
          </button>
        </form>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            onNotify("Password reset instructions sent" + (email ? " to " + email : "."));
          }}
          className="relative z-10 w-full max-w-[440px] bg-white rounded-[12px] shadow-[0px_4px_16px_rgba(0,0,0,0.28)] px-7 sm:px-10 py-9 sm:py-11 space-y-6 animate-modal-enter"
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <img src="./assets/ab5a537f485af520.svg" alt="" className="w-10 h-10" />
            <p className="text-[17px] sm:text-[20px] leading-[24px] text-[#323233]">
              To reset your password, submit your University email address and Student Number below. If we can find you in the database, an email will be sent to your email address, with instructions how to reset password.
            </p>
          </div>

          {sent ? (
            <div className="bg-[#edf5f0] border border-[#03421E]/30 rounded-[10px] p-4 text-center text-sm text-[#03421E]">
              Verification email sent{email ? ` to ${email}` : ""}.
            </div>
          ) : (
            <div className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="University Email"
                className="w-full h-[45px] px-4 bg-white border border-[#636465] rounded-[10px] text-[15px] text-[#323233] placeholder:text-[#636465] focus:outline-none focus:border-[#03421E]"
              />
              <input
                type="text"
                value={studentNo}
                onChange={(e) => setStudentNo(e.target.value)}
                placeholder="Student Number"
                className="w-full h-[45px] px-4 bg-white border border-[#636465] rounded-[10px] text-[15px] text-[#323233] placeholder:text-[#636465] focus:outline-none focus:border-[#03421E]"
              />
              <button
                type="submit"
                className="w-full h-[45px] rounded-[10px] bg-[#03421E] hover:bg-[#022e15] text-white font-bold text-[15px] transition-colors"
              >
                Send Verification
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSwitchMode("login");
            }}
            className="w-full text-center text-sm text-[#636465] hover:text-[#03421E] hover:underline"
          >
            ← Back to Log-In
          </button>
        </form>
      )}
    </div>
  );
}

function App() {
  const [authMode, setAuthMode] = useState("login"); // "login" (Onboarding first!) | "forgot" | null (logged in)
  const [activePage, setActivePage] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [a11y, setA11y] = useState({
    largeText: false,
    highContrast: false,
    reducedMotion: false,
  });

  const notify = (msg) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("a11y-large-text", a11y.largeText);
    document.documentElement.classList.toggle("a11y-high-contrast", a11y.highContrast);
    document.documentElement.classList.toggle("a11y-reduced-motion", a11y.reducedMotion);
  }, [a11y]);

  const toggleA11y = (key) => {
    setA11y((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  if (authMode) {
    return (
      <>
        <AuthScreen
          mode={authMode}
          onSwitchMode={setAuthMode}
          onLogin={() => {
            setAuthMode(null);
            setActivePage("dashboard");
            notify("Welcome back, Juan Dela Cruz!");
          }}
          onNotify={notify}
        />
        <Toast message={toast} onClose={() => setToast(null)} />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white overflow-x-clip">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onToggleMenu={() => setDrawerOpen((prev) => !prev)}
        onLogoClick={() => setActivePage("dashboard")}
        a11y={a11y}
        onToggleA11y={toggleA11y}
      />

      <div className="flex-1 flex min-w-0">
        <Sidebar
          activePage={activePage}
          onSelectPage={setActivePage}
          isOpen={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onLogout={() => {
            setAuthMode("login");
            notify("Signed out of UPOU AIMS.");
          }}
        />

        <main className="flex-1 min-w-0 bg-white px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="max-w-[1140px] mx-auto">
            {activePage === "dashboard" && (
              <DashboardView searchQuery={searchQuery} onNavigate={setActivePage} onNotify={notify} />
            )}
            {activePage === "academic-records" && <AcademicRecordsView searchQuery={searchQuery} />}
            {activePage === "enrollment" && <EnrollmentView onNotify={notify} />}
            {activePage === "documents" && <DocumentsView searchQuery={searchQuery} onNotify={notify} />}
            {activePage === "resources" && <ResourcesView searchQuery={searchQuery} />}
            {activePage === "announcements" && <AnnouncementsView searchQuery={searchQuery} />}
            {activePage === "offices" && <OfficesView searchQuery={searchQuery} />}
            {activePage === "help" && <HelpView searchQuery={searchQuery} />}
            {activePage === "profile" && <ProfileView onNotify={notify} />}
            {activePage === "settings" && (
              <SettingsView
                a11y={a11y}
                onToggleA11y={toggleA11y}
                onOpenLogin={() => setAuthMode("login")}
              />
            )}
          </div>
        </main>
      </div>

      <Toast message={toast} onClose={() => setToast(null)} />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
