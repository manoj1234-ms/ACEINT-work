import slugify from "./slugify";

const rawCompanies = [
  {
    name: "Amazon",
    experiences: "48+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  },
  {
    name: "Microsoft",
    experiences: "27+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
  },
  {
    name: "Google",
    experiences: "20+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
  },
  {
    name: "Oracle",
    experiences: "16+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/5/50/Oracle_logo.svg",
  },
  {
    name: "Goldman Sachs",
    experiences: "12+ Experiences",
    type: "Service Based",
    category: "Service Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/7/79/Goldman_Sachs.svg",
  },
  {
    name: "Uber",
    experiences: "10+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png",
  },
  {
    name: "Meta",
    experiences: "10+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
  },
  {
    name: "PhonePe",
    experiences: "10+ Experiences",
    type: "Product Based",
    category: "Start-up",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/f6/PhonePe_Logo.svg",
  },
  {
    name: "Walmart",
    experiences: "9+ Experiences",
    type: "Product Based",
    category: "Others",
    logo: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
  },
  {
    name: "Adobe",
    experiences: "8+ Experiences",
    type: "Product Based",
    category: "Product Based",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fb/Adobe_Systems_logo_and_wordmark.svg",
  },
];

export const companies = rawCompanies.map((c) => ({
  ...c,
  slug: slugify(c.name),
}));

export default companies;
