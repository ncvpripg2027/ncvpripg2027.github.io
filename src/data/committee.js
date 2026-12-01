import { asset } from '../lib/base';

// Official personal/academic homepages for committee members
const websites = {
  'raghuvir-singh-tomar': 'https://bio.iiserb.ac.in/Home/faculty_details/1311',
  'sanjit-konar': 'https://chm.iiserb.ac.in/faculty_profile/Ng==/c2tvbmFy',
  'cv-jawahar': 'https://faculty.iiit.ac.in/~jawahar/',
  'mayank-vatsa': 'https://home.iitj.ac.in/~mvatsa/',
  'prabir-kumar-biswas': 'https://facweb.iitkgp.ac.in/~pkb/',
  'anoop-namboodiri': 'https://faculty.iiit.ac.in/~anoop/',
  'badri-narayan-subudhi': 'https://badrisubudhi.github.io/',
  'preety-singh': 'https://lnmiit.ac.in/faculty-list/dr-preety-singh/',
  'akshay-agarwal': 'https://sites.google.com/iiitd.ac.in/agarwalakshay/home',
  'vinod-k-kurmi': 'https://vinodkkurmi.github.io/',
  'samiran-das': 'https://sites.google.com/view/samiran-das/home',
  'mohammed-javed': 'https://sites.google.com/site/mohammedjaved2016/',
  'tanmay-basu': 'https://sites.google.com/view/tanmaybasu/',
  'pb-sujit': 'https://moonlab.iiserb.ac.in/people/sujit/',
  'anand-mishra': 'https://anandmishra22.github.io/',
  'badri-narayan-patro': 'https://badripatro.github.io/',
  'aditya-nigam': 'https://faculty.iitmandi.ac.in/~aditya/',
  'sundaram-muthu': 'https://sites.google.com/view/sundaram-muthu',
  'vinay-verma': 'https://sites.google.com/view/vinaycse/home',
  'lokender-tiwari': 'https://lokender.github.io/',
  'pratibha-kumari': 'https://dr-pratibhakumari.github.io/',
  'haroon-rashid-lone': 'https://loneharoon.github.io/',
  'prithwijit-guha': 'https://www.iitg.ac.in/pguha/',
  'akash-anil': 'https://sites.google.com/view/akash-anil',
  'arijit-sen': 'https://sites.google.com/view/arijitsen1729/home',
  'biplab-banerjee': 'https://biplab-banerjee.github.io/',
  'zahid-akhtar': 'https://sites.google.com/site/zahidakhtarhome/',
  'sunny-manchanda': 'https://sites.google.com/view/sunnymanchanda',
  'puneet-gupta': 'https://people.iiti.ac.in/~puneet/',
  'vaibha-kumar': 'https://sites.google.com/view/vaibhavkumar1/home',
  'vivek-deulkar': 'https://vivekdeulkar.github.io/',
  'rini-thakur': 'https://sites.google.com/view/rini-smita-thakur/home',
  'sai-phani': 'https://che.iiserb.ac.in/read_more_content/faculty_read_more/saiphani',
};

// NCVPRIPG 2027 Committee (tentative).
// Photos live in /public/assets/img/committee/<slug>.jpg (square, 400×400).
// A missing photo falls back to the person's initials automatically.
const p = (name, affiliation, slug, note, website) => ({
  name,
  position: note ? `${affiliation} (${note})` : affiliation,
  image: asset(`/assets/img/committee/${slug}.jpg`),
  website: website ?? websites[slug] ?? websites[name] ?? null,
});

// On confirmation, replace the placeholder with the commented member entry below it.
const pendingChair = { name: 'To be announced', pending: true };

export const committee = [
  {
    title: 'Chief Patron / Patron',
    members: [
      p('Prof. Raghuvir Singh Tomar', 'Director, IISER Bhopal', 'raghuvir-singh-tomar'),
      p('Prof. Sanjit Konar', 'Deputy Director, IISER Bhopal', 'sanjit-konar'),
    ],
  },
  {
    title: 'General Chairs',
    members: [
      p('Prof. C. V. Jawahar', 'IIIT Hyderabad', 'cv-jawahar'),
      p('Prof. Mayank Vatsa', 'IIT Jodhpur', 'mayank-vatsa'),
    ],
  },
  {
    title: 'Monitoring Committee',
    members: [
      p('Prof. Prabir Kumar Biswas', 'IIT Kharagpur', 'prabir-kumar-biswas'),
      p('Prof. Anoop Namboodiri', 'IIIT Hyderabad', 'anoop-namboodiri'),
      p('Dr. Badri Narayan Subudhi', 'IIT Jammu', 'badri-narayan-subudhi'),
      p('Dr. Preety Singh', 'LNMIIT Jaipur', 'preety-singh'),
    ],
  },
  {
    title: 'Program Chairs',
    members: [
      p('Dr. Akshay Agarwal', 'IISER Bhopal', 'akshay-agarwal'),
      p('Dr. Vinod K. Kurmi', 'IISER Bhopal', 'vinod-k-kurmi'),
    ],
  },
  {
    title: 'AI for Science Chairs',
    members: [
      p('Dr. Sai Phani Kumar Vangala', 'IISER Bhopal', 'sai-phani'),
      pendingChair,
    ],
  },
  {
    title: 'Publication Chairs',
    members: [
      p('Dr. Samiran Das', 'IISER Bhopal', 'samiran-das'),
      p('Dr. Mohammed Javed', 'IIIT Allahabad', 'mohammed-javed'),
      p('Dr. Preety Singh', 'LNMIIT Jaipur', 'preety-singh'),
    ],
  },
  {
    title: 'Finance Chairs',
    members: [
      p('Dr. Tanmay Basu', 'IISER Bhopal', 'tanmay-basu'),
      p('Dr. Badri Narayan Subudhi', 'IIT Jammu', 'badri-narayan-subudhi'),
    ],
  },
  {
    title: 'Workshop Chairs',
    members: [
      p('Prof. P. B. Sujit', 'IISER Bhopal', 'pb-sujit'),
      pendingChair,
      // p('Dr. Aparna Bharati', 'Lehigh University', 'aparna-bharati', null, 'https://www.aparnabharati.com'),
      p('Dr. Anand Mishra', 'IIT Jodhpur', 'anand-mishra'),
    ],
  },
  {
    title: 'Tutorial Chairs',
    members: [
      pendingChair,
      // p('Dr. Abhinav Dhall', 'IIT Ropar', 'abhinav-dhall', null, 'https://sites.google.com/site/dhallabhinav'),
      p('Dr. Badri Narayan Patro', 'LG Electronics', 'badri-narayan-patro'),
      p('Dr. Aditya Nigam', 'IIT Mandi', 'aditya-nigam'),
    ],
  },
  {
    title: 'Industry / Demo Chairs (Startup Pitch)',
    members: [
      p('Dr. Sundaram Muthu', 'IISER Bhopal', 'sundaram-muthu'),
      pendingChair,
      // p('Dr. Maneet Singh', 'Mastercard', 'maneet-singh', null, 'https://sites.google.com/iiitd.ac.in/msingh/'),
      pendingChair,
      // p('Dr. Tejas Dhamecha', 'Adobe', 'tejas-dhamecha', null, 'https://scholar.google.com/citations?user=Fln8oI8AAAAJ'),
    ],
  },
  {
    title: 'Challenge Chairs',
    members: [
      p('Dr. Vinay Verma', 'Amazon', 'vinay-verma'),
      p('Dr. Lokender Tiwari', 'BotLab Dynamics / Vayudh', 'lokender-tiwari'),
    ],
  },
  {
    title: 'Publicity and Website Chairs',
    members: [
      p('Dr. Pratibha Kumari', 'IISER Bhopal', 'pratibha-kumari'),
      pendingChair,
      // p('Dr. Suman Kundu', 'IIT Jodhpur', 'suman-kundu', null, 'https://sumankundu.info'),
    ],
  },
  {
    title: 'Registration Chairs',
    members: [
      p('Dr. Haroon Rashid Lone', 'IISER Bhopal', 'haroon-rashid-lone'),
      p('Dr. Prithwijit Guha', 'IIT Guwahati', 'prithwijit-guha'),
    ],
  },
  {
    title: 'Sponsorship Chairs',
    members: [
      p('Dr. Akash Anil', 'IISER Bhopal', 'akash-anil'),
      p('Dr. Arijit Sen', 'IISER Bhopal', 'arijit-sen'),
      pendingChair,
      // p('Dr. Kartik Thakral', 'Dolby Research', 'kartik-thakral', null, 'https://thakral-kartik.github.io/'),
    ],
  },
  {
    title: 'Young Faculty Chairs (Early Career Spotlights)',
    members: [
      p('Dr. Biplab Banerjee', 'IIT Bombay', 'biplab-banerjee'),
      p('Dr. Zahid Akhtar', 'New York Polytechnic Institute', 'zahid-akhtar'),
    ],
  },
  {
    title: 'Blog Posts / Journal Track Chairs',
    members: [
      p('Dr. Sunny Manchanda', 'DRDO', 'sunny-manchanda'),
      pendingChair,
      // p('Dr. Brojeshwar Bhowmick', 'Dolby Research', 'brojeshwar-bhowmick', null, 'https://sites.google.com/view/brojeshwar/home'),
    ],
  },
  {
    title: 'Award / Position / Future of AI, CV, Graphics in India Chairs',
    members: [
      p('Dr. Puneet Gupta', 'IIT Indore', 'puneet-gupta'),
      pendingChair,
      // p('Dr. Joseph K. J', 'Adobe Research', 'joseph-kj', null, 'https://josephkj.in/'),
    ],
  },
  {
    title: 'Local Organizing Committee',
    members: [
      p('Dr. Akshay Agarwal', 'IISER Bhopal', 'akshay-agarwal', 'Convenor'),
      p('Dr. Akash Anil', 'IISER Bhopal', 'akash-anil'),
      p('Dr. Tanmay Basu', 'IISER Bhopal', 'tanmay-basu'),
      p('Dr. Samiran Das', 'IISER Bhopal', 'samiran-das'),
      p('Dr. Pratibha Kumari', 'IISER Bhopal', 'pratibha-kumari'),
      p('Dr. Vaibhav Kumar', 'IISER Bhopal', 'vaibha-kumar'),
      p('Dr. Vivek Deulkar', 'IISER Bhopal', 'vivek-deulkar'),
      p('Dr. Rini Thakur', 'IISER Bhopal', 'rini-thakur'),
      p('Dr. Sai Phani Kumar Vangala', 'IISER Bhopal', 'sai-phani'),
    ],
  },
];
