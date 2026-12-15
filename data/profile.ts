type Entry = [date: string, title: string, detail: string]
type Profile = {
  name: string
  headline: string
  institution: string
  about: string
  skills: Record<string,string[]>
  research: string[]
  experience: Entry[]
  projects: string[]
  publications: Entry[]
  patents: Entry[]
  education: Entry[]
  certifications: Entry[]
  development: Entry[]
  achievements: string[]
  links: { email:string, phone:string }
}

export const profile: Profile = {
  name: "Dr. A. Thilaka",
  headline: "Assistant Professor, Computer Applications",
  institution: "SRM Institute of Science and Technology",
  about: "I teach and mentor B.Sc. and M.Sc. students at the College of Science and Humanities, SRM IST, Kattankulathur. My courses range from C programming and computer networks to machine learning. My research includes TCP performance in mobile ad hoc networks and the use of machine learning in cancer prediction.",
  skills: {
    Programming: ["C", "Object-oriented programming in C++", "Java", "VB.NET"],
    "Computer science": ["Data structures and algorithms", "Theory of computation", "Software engineering"],
    Systems: ["Operating systems", "Data communication and networking", "Microprocessors"],
    "Data science": ["Advanced database technology", "Fundamentals of data science", "Machine learning for data science"]
  },
  research: ["Machine learning", "Deep learning", "Internet of Things", "Cloud computing"],
  experience: [
    ["Oct 2023 – Present", "Assistant Professor", "SRM IST, Kattankulathur"],
    ["Apr 2022 – Oct 2023", "Assistant Professor", "New Prince Shri Bhavani Arts and Science College"],
    ["2016 – 2017, 2019 – 2021", "Computer Instructor", "Swami Matriculation Higher Secondary School"],
    ["2015 – 2016", "Assistant Professor", "Veltech Ranga Sanku Arts College, Avadi, Chennai"]
  ],
  projects: [],
  publications: [
    ["2025", "Non-Singular Convoluted Matrix Collaborative with Filtering and Sampling Techniques", "Communication and Applied Nonlinear Analysis · Vol. 32, No. 2"],
    ["2023", "Breast Cancer Forecasting Using Machine Learning Algorithms", "International Journal of Data Informatics and Intelligent Computing · Vol. 2, No. 3"],
    ["2019", "A Comprehensive Analysis and Comparison of TCP Reno and TCP Newreno", "International Journal of Engineering Research and Application · Vol. 9, Issue 12, pp. 58–62"],
    ["2018", "A Comparative Analysis and Classification of TCP Solutions for MANET", "International Journal of Computer Sciences and Engineering · Vol. 6, Special Issue 11"],
    ["2017", "A State-of-the-Art Survey on Manet Protocols", "International Journal of Pure and Applied Mathematics · Vol. 116, No. 10, pp. 471–480"]
  ],
  patents: [
    ["2024", "A System and Method for Oral Cancer Patients Detection Using Biosensor Chip and Product Thereof", "Published Indian patent application 202441015092"],
    ["2020", "Intelligent Drug Abuse Ascertain System", "Published Indian patent application 202041026079A"]
  ],
  education: [
    ["2017 – 2021", "Ph.D. in Computer Science", "Jairams Arts and Science College, Karur"],
    ["2014 – 2015", "M.Phil. in Computer Science", "Bharathidhasan University, Trichy"],
    ["2012 – 2014", "M.Sc. in Computer Science", "Cauvery College for Women, Trichy"],
    ["2011 – 2012", "B.Ed.", "Dhanalakshmi Srinivasan Educational College, Perambalur"],
    ["2008 – 2011", "B.Sc. in Computer Science", "Cauvery College for Women, Trichy"]
  ],
  achievements: ["University 10th rank in M.Sc. Computer Science"],
  certifications: [],
  development: [
    ["2024", "Exploring Generative AI from Theory to Practice", "SRM IST"],
    ["2023", "Advanced Excel with Data Visualization", "IIT Kanpur"],
    ["2023", "IoT and Drone", "IIT Kanpur"],
    ["2023", "DevOps workshop", "SRM Institute of Science and Technology, Ramapuram"]
  ],
  links: { email: "thilakaa@srmist.edu.in", phone: "9994070769" }
}

export const papers = ["Skin cancer prediction using CNN", "Predicting nutrition levels among children in northern and southern Tamil Nadu using machine learning"]
export const chapters = [
  {id:"about", title:"Introduction", caption:profile.name},
  {id:"skills", title:"Skills", caption:"Programming, systems and data science"},
  {id:"research", title:"Research", caption:"Machine learning and networks"},
  {id:"portfolio", title:"Publications", caption:`${profile.publications.length} papers and ${profile.patents.length} patent applications`},
  {id:"experience", title:"Experience", caption:"Teaching and mentoring"},
  {id:"education", title:"Education", caption:"Degrees and professional development"}
]
export const navigation = ["About me", "Skills", "Research", "Publications", "Contact me"]
export const anchor = (label:string) => label === "Publications" ? "#portfolio" : "#" + label.toLowerCase().split(" ")[0]
