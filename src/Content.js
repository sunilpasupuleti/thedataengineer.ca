// import images
import Hero_person from "./assets/images/Hero/person.png";
import Hero_person1 from "./assets/images/Hero/person1.png";

import web_dev from "./assets/images/Services/web_development.png";
import app_dev from "./assets/images/Services/app_development.png";
import custom_software from "./assets/images/Services/custom_software.png";
import ecommerce from "./assets/images/Services/ecommerce.png";
import database from "./assets/images/Services/database.png";
import api from "./assets/images/Services/api.png";
import frontend from "./assets/images/Services/frontend.png";
import backend from "./assets/images/Services/backend.png";
import performance from "./assets/images/Services/performance.png";
import cloud from "./assets/images/Services/cloud.png";
import consult from "./assets/images/Services/consult.png";
import integration from "./assets/images/Services/integration.png";
import support from "./assets/images/Services/support.png";
import migration from "./assets/images/Services/migration.png";
import testing from "./assets/images/Services/testing.png";

import person_project from "./assets/images/Projects/person.png";

import expenses from "./assets/images/Featured/expenses.jpeg";
import play_store from "./assets/images/Featured/playstore.png";
import app_store from "./assets/images/Featured/appstore.png";

import Hireme_person from "./assets/images/Hireme/person.png";
import Hireme_person2 from "./assets/images/Hireme/person1.png";

// import icons from react-icons
import { GrCertificate, GrGithub, GrMail } from "react-icons/gr";
import { MdCheckCircle, MdDownload, MdPhone, MdWhatsapp } from "react-icons/md";
import { BsEyeFill, BsInstagram, BsLinkedin, BsPerson } from "react-icons/bs";
import { TbCertificate, TbSmartHome } from "react-icons/tb";
import { BiBriefcase, BiTime, BiUser } from "react-icons/bi";
import { AiOutlinePlayCircle } from "react-icons/ai";

import {
  RiServiceLine,
  RiProjectorLine,
  RiGraduationCapFill,
} from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";
import { HiBriefcase } from "react-icons/hi";
import { FaUserGraduate, FaBriefcase, FaPlus } from "react-icons/fa";
import { GoOrganization } from "react-icons/go";

export const content = {
  nav: [
    {
      link: "#home",
      icon: TbSmartHome,
      id: "home",
    },
    {
      link: "#skills",
      icon: BiUser,
      id: "skills",
    },
    {
      link: "#works",
      icon: BiBriefcase,
      id: "works",
    },
    {
      link: "#certificates",
      icon: TbCertificate,
      id: "certificates",
    },
    {
      link: "#services",
      icon: RiServiceLine,
      id: "services",
    },
    {
      link: "#projects",
      icon: RiProjectorLine,
      id: "projects",
    },
    {
      link: "#contact",
      icon: MdOutlinePermContactCalendar,
      id: "contact",
    },
  ],
  hero: {
    title: "Data Engineer",
    roles: [
      "Data Engineer",
      "Cloud Data Engineer",
      "Big Data Engineer",
      "ETL/ELT Pipeline Specialist",
      "Azure Data Engineer",
      "AWS Data Engineer",
      "GCP Data Engineer",
    ],
    firstName: "PASUPULETI",
    lastName: "SUNIL",
    cvLink: "https://thedataengineer.ca/Sunil-Cv.pdf",
    btnText: "Download CV",
    btnIcon: MdDownload,
    images: [Hero_person, Hero_person1],
    hero_content: [
      {
        count: "6+",
        text: "Years of Experience in Data Engineering",
      },
      {
        count: "25+",
        text: "Data Pipelines & Projects Delivered",
      },
      {
        count: "10+",
        text: "Organizations Supported Across Domains",
      },
    ],
  },
  skills: {
    title: "Skills",
    subtitle: "MY TOP SKILLS",
    skills_content: [
      // Programming
      { name: "Python" },
      { name: "SQL" },
      { name: "Scala" },

      // Big Data & Processing
      { name: "Apache Spark" },
      { name: "Hadoop" },

      // ETL & Orchestration
      { name: "Apache Airflow" },
      { name: "Apache NiFi" },
      { name: "Talend" },

      // Cloud Data Warehousing
      { name: "Snowflake" },
      { name: "Amazon Redshift" },
      { name: "Google BigQuery" },
      { name: "Azure Synapse" },

      // Streaming & Real-Time
      { name: "Apache Kafka" },
      { name: "AWS Kinesis" },

      // Databases
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB" },
      { name: "Cassandra" },

      // BI & Visualization
      { name: "Tableau" },
      { name: "Power BI" },

      // Cloud & DevOps
      { name: "AWS" },
      { name: "Azure" },
      { name: "GCP" },
      { name: "Docker" },
      { name: "Kubernetes" },
    ],
    icon: MdCheckCircle,
  },
  services: {
    title: "Services",
    subtitle: "WHAT I OFFER",
    service_content: [
      {
        title: "Data Pipeline Development",
        para: "Design and build scalable ETL/ELT pipelines using tools like Apache Airflow, NiFi, and Talend for batch and real-time processing.",
        logo: web_dev,
      },
      {
        title: "Cloud Data Solutions",
        para: "Implement and manage cloud-based data architectures on AWS, Azure, and GCP, ensuring scalability, reliability, and cost-efficiency.",
        logo: app_dev,
      },
      {
        title: "Data Warehousing",
        para: "Develop and optimize cloud data warehouses using Snowflake, Amazon Redshift, Google BigQuery, and Azure Synapse for analytics.",
        logo: custom_software,
      },
      {
        title: "Streaming & Real-Time Data",
        para: "Build real-time streaming solutions with Apache Kafka, AWS Kinesis, and Azure Event Hubs for instant insights and monitoring.",
        logo: ecommerce,
      },
      {
        title: "Database Management",
        para: "Design, manage, and optimize relational and NoSQL databases including PostgreSQL, MySQL, MongoDB, and Cassandra.",
        logo: database,
      },
      {
        title: "Data Integration & APIs",
        para: "Integrate diverse data sources, APIs, and third-party systems to create unified data platforms supporting BI and machine learning.",
        logo: api,
      },
      {
        title: "Big Data Processing",
        para: "Leverage Apache Spark, Hadoop, and Databricks for large-scale data processing, advanced analytics, and machine learning pipelines.",
        logo: frontend,
      },
      {
        title: "Data Architecture & Strategy",
        para: "Provide technical guidance and architect end-to-end data ecosystems that support BI, reporting, and predictive analytics.",
        logo: backend,
      },
      {
        title: "Data Security & Compliance",
        para: "Implement data governance, encryption, and compliance frameworks to ensure secure, reliable, and regulation-compliant systems.",
        logo: performance,
      },
      {
        title: "Cloud Deployment & Automation",
        para: "Automate deployments with CI/CD, Docker, and Kubernetes, ensuring scalable, reliable, and fault-tolerant data platforms.",
        logo: cloud,
      },
      {
        title: "Analytics & BI Solutions",
        para: "Deliver business intelligence dashboards and reports using Tableau, Power BI, and Looker for data-driven decision making.",
        logo: consult,
      },
      {
        title: "Monitoring & Optimization",
        para: "Set up monitoring and alerting with Prometheus, Grafana, and Azure Monitor to ensure pipeline performance and uptime.",
        logo: integration,
      },
      {
        title: "Support & Maintenance",
        para: "Provide ongoing support, bug fixes, and optimization for data pipelines, cloud systems, and production workloads.",
        logo: support,
      },
      {
        title: "Data Migration",
        para: "Migrate on-premise and legacy systems to modern cloud data platforms, ensuring minimal downtime and data integrity.",
        logo: migration,
      },
      {
        title: "Testing & Data Quality",
        para: "Conduct rigorous testing, validation, and data quality checks to ensure accuracy, consistency, and reliability of datasets.",
        logo: testing,
      },
    ],
  },
  journey: {
    title: "Qualification & Experiences",
    subtitle: "My Personal Journey",
    showMoreIcon: FaPlus,
    content: {
      experience: {
        title: "Work & Internships",
        icon: FaBriefcase,
        content: [
          {
            title: "Azure Data Engineer",
            para: "ATS Corportation's - Cambridge, Ontario, Canada",
            period: "Feb 2025 - Present",
            icon: HiBriefcase,
          },
          {
            title: "AWS Date Engineer",
            para: "Canadian Tire Corporation Limited -  Toronto, Ontario, Canada",
            period: "May 2024 - Jan 2025",
            icon: HiBriefcase,
          },
          {
            title: "GCP Date Engineer",
            para: "RGA Reinsurance Company's - Bangalore, India",
            period: "Aug 2023 – Apr 2024",
            icon: HiBriefcase,
          },
          {
            title: "Data Engineer",
            para: "Bajaj Allianz General Insurance - Bangalore, India",
            period: "July 2022 – July 2023",
            icon: HiBriefcase,
          },
        ],
      },

      education: {
        title: "Education",
        icon: FaUserGraduate,
        content: [
          {
            title: "B.TECH in Information Technology",
            para: "Dhanekula Institute of Engineering & Technology - India",
            period: "2019-2023",
            icon: RiGraduationCapFill,
          },
          {
            title: "12th Standard",
            para: "Narayana Junior College - India",
            period: "2017-2019",
            icon: RiGraduationCapFill,
          },
          {
            title: "10th Standard",
            para: "Nirmala High School - India",
            period: "2016-2017",
            icon: RiGraduationCapFill,
          },
        ],
      },
    },
  },
  certificates: {
    title: "Certifications",
    subtitle:
      "My knowledge, experience letters, certifications and offer letters.",
    viewIcon: BsEyeFill,
    certificates_content: [],
  },
  Projects: {
    title: "Projects",
    subtitle: "MY CREATION",
    image: person_project,
    project_content: [],
  },
  Featured: {
    title: "Featured",
    subtitle: "MY TOP CREATION",
    image: expenses,
    firstName: "Expenses",
    lastName: "Aura",
    content: {
      description:
        "Seamlessly manage expenses with my Expenses Aura App - Simple and effortless! ",
      btnText: "VIEW NOW",
      btnUrl: "https://expensesmanager.app",
      buttons: [
        {
          icon: play_store,
          url: "https://play.google.com/store/apps/details?id=com.webwizard.expensesmanager",
        },
        {
          icon: app_store,
          url: "https://apps.apple.com/in/app/expenses-aura-track-smart/id6450874945",
        },
      ],
    },
  },
  Testimonials: {
    title: "Testimonials",
    subtitle: "MY CLIENT REVIEWS",
    testimonials_content: [],
  },
  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    image1: Hireme_person,
    image2: Hireme_person2,
    para: "Skilled Data Engineer with hands-on expertise in building data pipelines, ETL workflows, and cloud-based solutions. Proficient in SQL, Python, Spark, and modern data platforms (AWS, Azure, GCP, Snowflake, Databricks). Let’s transform raw data into powerful insights for your business!",
    btnText: "Hire Me",
  },
  Contact: {
    title: "Contact Me",
    subtitle: "GET IN TOUCH",
    social_media: [
      {
        text: "sunilpasupuleti",
        icon: GrGithub,
        link: "https://github.com/sunilpasupuleti",
      },

      {
        text: "sunil.dtech17@gmail.com",
        icon: GrMail,
        link: "mailto:sunil.dtech17@gmail.com",
      },
      {
        text: "+1 226-254-0908",
        icon: MdPhone,
        link: "tel:2262540908",
      },
      {
        text: "sunil-kumar-pasupuleti",
        icon: BsLinkedin,
        link: "https://www.linkedin.com/in/sunil-kumar-pasupuleti/",
      },
    ],
  },
  Footer: {
    text: "All © Copy Right Reserved 2022",
  },
};
