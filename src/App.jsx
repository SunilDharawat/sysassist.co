// import React, { useState } from "react";
// import {
//   Menu,
//   X,
//   Laptop,
//   Users,
//   Database,
//   Cloud,
//   TestTube,
//   Briefcase,
//   Headphones,
//   Settings,
//   Target,
//   ChevronDown,
// } from "lucide-react";

// // Navigation Component
// const Navigation = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-gradient-to-r from-teal-700 to-teal-600 text-white sticky top-0 z-50 shadow-lg">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-20">
//           <div className="flex items-center">
//             <div className="w-20 h-20 p-3 backdrop-blur-sm">
//               <img src="/Sys.png" alt="logo" className="rounded-full" />
//             </div>
//           </div>

//           <div className="hidden md:flex space-x-8">
//             <a
//               href="#home"
//               className="hover:text-teal-200 transition duration-300 font-medium"
//             >
//               IT Consulting
//             </a>
//             <a
//               href="#services"
//               className="hover:text-teal-200 transition duration-300 font-medium"
//             >
//               IT Staffing
//             </a>
//             <a
//               href="#team"
//               className="hover:text-teal-200 transition duration-300 font-medium"
//             >
//               About Us
//             </a>
//             <a
//               href="#contact"
//               className="hover:text-teal-200 transition duration-300 font-medium"
//             >
//               Contact Us
//             </a>
//             <a
//               href="#partners"
//               className="hover:text-teal-200 transition duration-300 font-medium"
//             >
//               Our Partners
//             </a>
//           </div>

//           <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
//             {isOpen ? <X size={24} /> : <Menu size={24} />}
//           </button>
//         </div>
//       </div>

//       {isOpen && (
//         <div className="md:hidden bg-teal-800 px-4 pt-2 pb-4 space-y-2">
//           <a href="#home" className="block py-2 hover:text-teal-200 transition">
//             IT Consulting
//           </a>
//           <a
//             href="#services"
//             className="block py-2 hover:text-teal-200 transition"
//           >
//             IT Staffing
//           </a>
//           <a href="#team" className="block py-2 hover:text-teal-200 transition">
//             About Us
//           </a>
//           <a
//             href="#contact"
//             className="block py-2 hover:text-teal-200 transition"
//           >
//             Contact Us
//           </a>
//           <a
//             href="#partners"
//             className="block py-2 hover:text-teal-200 transition"
//           >
//             Our Partners
//           </a>
//         </div>
//       )}
//     </nav>
//   );
// };

// // Hero Section
// const Hero = () => {
//   return (
//     <section
//       id="home"
//       className="bg-linear-to-br from-teal-700 via-teal-600 to-cyan-600 text-white py-20 lg:py-32"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-2 gap-12 items-center">
//           <div className="space-y-8">
//             <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold ">
//               SysAssist is an IT solutions company committed to delivering
//               high-quality, timely, and cost-effective services.
//             </h1>
//             <p className="text-lg lg:text-xl text-teal-100">
//               We specialize in offering comprehensive software solutions
//               tailored to the diverse needs of our clients.
//             </p>
//             <button className="bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transform hover:scale-105 transition duration-300 shadow-xl">
//               About Us
//             </button>
//           </div>

//           <div className="flex justify-center">
//             <div className="relative">
//               <img src="/Home.png" alt="home" className="rounded-2xl" />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // IT Services Section
// const ITServices = () => {
//   const services = [
//     {
//       title: "Custom/Bespoke Applications Development",
//       description:
//         "In today's fast-paced digital landscape, off-the-shelf solutions often fall short of meeting unique business needs. That's where our Custom/Bespoke Applications Development service comes into play. We specialize in crafting tailor-made software solutions that align perfectly with your organization's objectives and processes.",
//       icon: <Laptop className="text-teal-600" size={48} />,
//     },
//     {
//       title: "Maintenance of Existing Applications",
//       description:
//         "Complete rewrites of existing applications using modern technologies. Update to most recent versions of already used technologies. Performance improvements and scalability of existing applications. Data migration and/or transformation services. High Availability, Disaster Recovery and more database services.",
//       icon: <Settings className="text-purple-600" size={48} />,
//     },
//     {
//       title: "Cloud Migration and Business Decisions using AI/ML",
//       description:
//         "In an era where agility and scalability are paramount, migrating your applications to cloud and use AI/ML based indicators for your business decisions is a strategic move. It can help you make smarter, data-driven decisions. Whether you're looking to develop new applications or transition existing ones, our cloud migration services ensure a seamless shift to public or private cloud environments, tailored to your specific needs.",
//       icon: <Cloud className="text-blue-600" size={48} />,
//     },
//     {
//       title: "Quality Assurance Services and Automations",
//       description:
//         "In today's competitive market, delivering high-quality software is a necessity. Our comprehensive Quality Assurance services ensure that your applications meet the highest standards of functionality, performance, and security. With a focus on both manual and automated testing, we help you deliver reliable, efficient, and secure software solutions.",
//       icon: <TestTube className="text-green-600" size={48} />,
//     },
//     {
//       title: "Automation of Build, Test, Deployment Processes",
//       description:
//         "Automating your build, test, and deployment processes can significantly streamline your workflow, reduce errors, and accelerate time-to-market. Our comprehensive automation services cover the entire software development lifecycle, ensuring that your software is delivered faster, more reliably, and with higher quality.",
//       icon: <Target className="text-orange-600" size={48} />,
//     },
//   ];

//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             IT Services for Your Business
//           </h2>
//           <p className="text-xl text-teal-600 max-w-3xl mx-auto">
//             SysAssist provides a wide range of IT services to help you start,
//             scale, and optimize your business. Need something specific? Contact
//             us for customized solutions tailored to your unique needs.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {services.map((service, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-2"
//             >
//               <div className="mb-6">{service.icon}</div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">
//                 {service.title}
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 {service.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // IT Consulting Section
// const ITConsulting = () => {
//   const consulting = [
//     {
//       title: "Project Management",
//       description:
//         "Navigating the complexities of project management requires more than just experience—it demands a strategic approach, deep expertise, and a keen understanding of your business needs. Our Project Management Consulting services are designed to help you achieve project success, from initial planning through to successful execution and delivery.",
//       icon: <Briefcase className="text-teal-600" size={48} />,
//     },
//     {
//       title: "Agile Processes",
//       description:
//         "In today's rapidly evolving business landscape, agility is key to staying competitive and responsive. Our Agile Processes Consulting services are designed to transform your organization's approach to project management, enhancing flexibility, collaboration, and efficiency. Whether you're new to Agile or looking to optimize your existing practices, we provide tailored solutions to help you harness the full potential of Agile methodologies.",
//       icon: <Users className="text-green-600" size={48} />,
//     },
//     {
//       title: "Technology Upgrades",
//       description:
//         "In a rapidly evolving technological world, keeping your applications up-to-date is crucial for maintaining competitive advantage, enhancing performance, and ensuring security. Our Technology Upgrades services are designed to modernize your existing applications, leveraging the latest advancements to improve functionality, efficiency, and user experience.",
//       icon: <Cloud className="text-blue-600" size={48} />,
//     },
//     {
//       title: "Automation",
//       description:
//         "Testing, Build, Deployment, Release - Automating your build, test, and deployment processes can significantly streamline your workflow, reduce errors, and accelerate time-to-market. Our comprehensive automation services are designed to optimize your development lifecycle, ensuring that your software is delivered faster, more reliably, and with higher quality.",
//       icon: <Settings className="text-purple-600" size={48} />,
//     },
//     {
//       title: "Database Services",
//       description:
//         "In today's data-driven world, the efficiency, security, and reliability of your database systems are critical to the success of your business. Our comprehensive Database Services are designed to ensure that your data management is optimized, secure, and aligned with your business objectives. We offer Database Administration, Upgrades, High Availability, Disaster Recovery, Data Migration / Transformations / Integration consulting services to your specific needs.",
//       icon: <Database className="text-orange-600" size={48} />,
//     },
//   ];

//   return (
//     <section className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             IT Consulting
//           </h2>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {consulting.map((item, index) => (
//             <div
//               key={index}
//               className="bg-linear-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100"
//             >
//               <div className="mb-6">{item.icon}</div>
//               <h3 className="text-2xl font-bold text-gray-900 mb-4">
//                 {item.title}
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 {item.description}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // IT Staffing Section
// const ITStaffing = () => {
//   const staffing = [
//     { title: "Software Developers", icon: <Laptop size={40} /> },
//     { title: "Database Services", icon: <Database size={40} /> },
//     { title: "Cloud Integrations / Migrations", icon: <Cloud size={40} /> },
//     {
//       title: "Software Testing",
//       subtitle: "Functional, Performance, Security",
//       icon: <TestTube size={40} />,
//     },
//     {
//       title: "Product Management",
//       subtitle: "Product Owners / Managers",
//       icon: <Briefcase size={40} />,
//     },
//     {
//       title: "Software Technology Support",
//       subtitle: "Level 1, Level 2 and Level 3 support",
//       icon: <Headphones size={40} />,
//     },
//     {
//       title: "Automations",
//       subtitle: "Testing and Software Development and Integration Processes",
//       icon: <Settings size={40} />,
//     },
//     {
//       title: "Project Management",
//       subtitle: "Project Managers, Program Managers, Scrum Masters",
//       icon: <Target size={40} />,
//     },
//     {
//       title: "Agile Consultants",
//       subtitle:
//         "Planners, Product Owners, Scrum Masters, Release Train Engineers",
//       icon: <Users size={40} />,
//     },
//   ];

//   return (
//     <section className="py-20 bg-gray-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             IT Staffing
//           </h2>
//           <p className="text-xl text-teal-600">
//             We can help you find right talents by providing skilled/trained IT
//             Staff.
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//           {staffing.map((item, index) => (
//             <div
//               key={index}
//               className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition duration-300 border-l-4 border-teal-500"
//             >
//               <div className="flex items-start space-x-4">
//                 <div className="text-teal-600">{item.icon}</div>
//                 <div>
//                   <h3 className="text-xl font-bold text-gray-900 mb-2">
//                     {item.title}
//                   </h3>
//                   {item.subtitle && (
//                     <p className="text-gray-600">{item.subtitle}</p>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// // Team Section
// const Team = () => {
//   const team = [
//     {
//       name: "Vijay Dwivedi",
//       role: "Director",
//       bio: "Vijay Dwivedi is a computer science post graduate with 30+ years of software industry experience. He is a seasoned IT professional with over 30 years of experience in database administration, primarily focused on Oracle Databases and MS SQL Server. He has a strong background in database design, implementation, performance tuning, and troubleshooting. With a 25+ year tenure serving the Government of Oman, he has contributed significantly to One-of-the Ministry's IT infrastructure. His expertise also extends to Oracle Application Servers and front-end tools.",
//     },
//     {
//       name: "Sanjay Agrawal",
//       role: "Director",
//       bio: "Sanjay Agrawal is a computer science post graduate with 30+ years of software industry experience. He has been associated with senior management roles with multiple software companies providing payments services, telecom services and software development services to prestigious global clients. He has demonstrated success in establishing and managing offshore software development centers, delivering critical projects/products, underpinned by a strong grasp of technical and financial dimensions. He has spent about 25+ years in card payments solutions and about 3+ years in telecom network solutions.",
//     },
//   ];

//   return (
//     <section
//       id="team"
//       className="py-20 bg-linear-to-br from-teal-700 to-teal-600 text-white"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold mb-4">
//             Join Our Team at SysAssist IT Solutions
//           </h2>
//           <h3 className="text-2xl lg:text-3xl font-semibold mb-8">
//             Empower Your Career with Innovation and Growth Opportunities
//           </h3>
//           <p className="text-lg lg:text-xl max-w-4xl mx-auto mb-8">
//             Dedicated Professionals who are passionate about technology and
//             committed to delivering excellence in every project. Whether you are
//             an experienced IT professional or just starting your career,
//             SysAssist offers a dynamic and supportive environment where you can
//             grow and thrive.
//           </p>
//           <button className="bg-white text-teal-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-teal-50 transform hover:scale-105 transition duration-300 shadow-xl">
//             Contact Us
//           </button>
//         </div>

//         <div className="mt-20">
//           <h3 className="text-3xl font-bold text-center mb-12">
//             SysAssist IT Solution Pvt. Ltd.
//           </h3>
//           <div className="grid md:grid-cols-2 gap-12">
//             {team.map((member, index) => (
//               <div
//                 key={index}
//                 className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl"
//               >
//                 <h4 className="text-2xl font-bold mb-2">
//                   {member.role} - {member.name}
//                 </h4>
//                 <p className="text-teal-100 leading-relaxed">{member.bio}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // Partners Section
// const Partners = () => {
//   return (
//     <section id="partners" className="py-20 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
//             Our Partners
//           </h2>
//         </div>

//         <div className="max-w-3xl mx-auto bg-linear-to-br from-gray-50 to-white rounded-2xl shadow-xl overflow-hidden">
//           <div className="bg-linear-to-r from-teal-600 to-cyan-600 p-8 text-center">
//             <h3 className="text-3xl font-bold text-white mb-2">
//               NET TECH INOVATIONS S.P.C.
//             </h3>
//             <p className="text-teal-100 text-lg">(Sultanate of Oman)</p>
//           </div>

//           <div className="p-8">
//             <p className="text-gray-700 leading-relaxed mb-6">
//               With deep roots in Oman and over 8 years of experience in the
//               telecom and IT industry, Abhijeet Singh Rana leads the company
//               with a strong understanding of the local market and a commitment
//               to delivering reliable, high-quality technology solutions. Under
//               his leadership, the company has become a trusted provider of IT,
//               software, and basic AV services, and is proudly recognized as a
//               B2B channel partner for Vodafone Oman. We have successfully
//               executed a wide range of projects for clients across various
//               sectors, including Nakheel Oman Development Company, Azzan Bin
//               Qais Education Group, Mohsin Haider Darwish (MHD), and many
//               others.
//             </p>

//             <div className="flex items-center space-x-6 border-t pt-6">
//               <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg">
//                 <Users size={48} className="text-white" />
//               </div>
//               <div>
//                 <h4 className="text-xl font-bold text-gray-900">
//                   Abhijeet Singh Rana
//                 </h4>
//                 <p className="text-teal-600 font-semibold">
//                   Founder & Managing Partner
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // Contact Section
// const Contact = () => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     phone: "",
//     message: "",
//     captcha: "",
//   });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Thank you for your enquiry! We will get back to you soon.");
//     setFormData({
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//       message: "",
//       captcha: "",
//     });
//   };

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   return (
//     <section
//       id="contact"
//       className="py-20 bg-gradient-to-br from-gray-50 to-gray-100"
//     >
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
//             Contact with us
//           </h2>
//         </div>

//         <div className="grid md:grid-cols-2 gap-12">
//           <div className="bg-white rounded-2xl p-8 shadow-xl">
//             <div className="space-y-6">
//               <div>
//                 <h3 className="text-2xl font-bold text-gray-900 mb-6">
//                   SysAssist IT Solution Pvt. Ltd.
//                 </h3>
//                 <div className="space-y-3 text-gray-700">
//                   <p>739, Sai Kripa Colony,</p>
//                   <p>Sai Kripa Main Road 2,</p>
//                   <p>Indore, Madhya Pradesh, India</p>
//                   <p>PIN - 452010</p>
//                   <p className="pt-4">
//                     <span className="font-semibold">Phone:</span> +91-9987986053
//                   </p>
//                   <p>
//                     <span className="font-semibold">Email:</span>{" "}
//                     inquiry@sysassist.co
//                   </p>
//                   <p>
//                     <span className="font-semibold">Web:</span> www.sysassist.co
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="bg-white rounded-2xl p-8 shadow-xl">
//             <div className="space-y-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   First Name*
//                 </label>
//                 <input
//                   type="text"
//                   name="firstName"
//                   value={formData.firstName}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Last Name*
//                 </label>
//                 <input
//                   type="text"
//                   name="lastName"
//                   value={formData.lastName}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Company Email*
//                 </label>
//                 <input
//                   type="email"
//                   name="email"
//                   value={formData.email}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Contact Number*
//                 </label>
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Please send a message to get the conversation started
//                 </label>
//                 <textarea
//                   rows="4"
//                   name="message"
//                   value={formData.message}
//                   onChange={handleChange}
//                   className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                 ></textarea>
//               </div>

//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Enter the CAPTCHA code*
//                 </label>
//                 <div className="flex space-x-4">
//                   <input
//                     type="text"
//                     name="captcha"
//                     value={formData.captcha}
//                     onChange={handleChange}
//                     placeholder="2605"
//                     className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
//                   />
//                 </div>
//               </div>

//               <button
//                 onClick={handleSubmit}
//                 className="w-full bg-linear-to-r from-teal-600 to-cyan-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-teal-700 hover:to-cyan-700 transform hover:scale-105 transition duration-300 shadow-lg"
//               >
//                 Submit Enquiry
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// // Footer Component
// const Footer = () => {
//   return (
//     <footer className="bg-linear-to-r from-gray-900 to-gray-800 text-white py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid md:grid-cols-4 gap-8 mb-8">
//           <div>
//             <h4 className="text-xl font-bold mb-4">
//               SysAssist IT Solution Pvt. Ltd.
//             </h4>
//             <p className="text-gray-400">
//               Delivering high-quality, timely, and cost-effective IT solutions.
//             </p>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Services</h4>
//             <ul className="space-y-2 text-gray-400">
//               <li>
//                 <a href="#" className="hover:text-teal-400 transition">
//                   IT Staffing
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-teal-400 transition">
//                   IT Consulting
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Company</h4>
//             <ul className="space-y-2 text-gray-400">
//               <li>
//                 <a href="#" className="hover:text-teal-400 transition">
//                   About Us
//                 </a>
//               </li>
//               <li>
//                 <a href="#" className="hover:text-teal-400 transition">
//                   Contact Us
//                 </a>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Connect</h4>
//             <div className="flex space-x-4">
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-teal-400 transition"
//               >
//                 LinkedIn
//               </a>
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-teal-400 transition"
//               >
//                 Facebook
//               </a>
//               <a
//                 href="#"
//                 className="text-gray-400 hover:text-teal-400 transition"
//               >
//                 Github
//               </a>
//             </div>
//           </div>
//         </div>

//         <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
//           <p>
//             &copy; 2024 SysAssist IT Solution Pvt. Ltd. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// // Main App Component
// const App = () => {
//   return (
//     <div className="min-h-screen">
//       <Navigation />
//       <Hero />
//       <ITServices />
//       <ITConsulting />
//       <ITStaffing />
//       <Team />
//       <Partners />
//       <Contact />
//       <Footer />
//     </div>
//   );
// };

// export default App;

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Laptop,
  Users,
  Database,
  Cloud,
  TestTube,
  Briefcase,
  Headphones,
  Settings,
  Target,
} from "lucide-react";

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

// Navigation Component
const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-gradient-to-r from-blue-700 to-blue-600 text-white sticky top-0 z-50 shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <motion.div
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className=" bg-opacity-20 rounded-full p-3 backdrop-blur-sm">
              <span className="text-xl font-bold">SysAssist</span>
            </div>
          </motion.div>

          <div className="hidden md:flex space-x-8">
            {[
              "IT Consulting",
              "IT Staffing",
              "About Us",
              "Contact Us",
              "Our Partners",
            ].map((item, index) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="hover:text-blue-200 transition duration-300 font-medium"
                whileHover={{ scale: 1.1 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item}
              </motion.a>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-blue-800 px-4 pt-2 pb-4 space-y-2"
        >
          {[
            "IT Consulting",
            "IT Staffing",
            "About Us",
            "Contact Us",
            "Our Partners",
          ].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="block py-2 hover:text-blue-200 transition"
              whileHover={{ x: 10 }}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

// Hero Section
const Hero = () => {
  return (
    <section
      id="home"
      className="bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-600 text-white py-20 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.h1
              className="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight"
              variants={fadeIn}
            >
              SysAssist is an IT solutions company committed to delivering
              high-quality, timely, and cost-effective services.
            </motion.h1>
            <motion.p
              className="text-lg lg:text-xl text-blue-100"
              variants={fadeIn}
            >
              We specialize in offering comprehensive software solutions
              tailored to the diverse needs of our clients.
            </motion.p>
            <motion.button
              className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 shadow-xl"
              variants={fadeIn}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              About Us
            </motion.button>
          </motion.div>

          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center shadow-2xl">
                <div className="w-72 h-72 lg:w-88 lg:h-88 rounded-full bg-white bg-opacity-10 backdrop-blur-lg flex items-center justify-center">
                  <Cloud size={120} className="text-white opacity-80" />
                </div>
              </div>
              <motion.div
                className="absolute top-10 left-10 bg-white rounded-full p-4 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Laptop size={32} className="text-blue-600" />
              </motion.div>
              <motion.div
                className="absolute bottom-10 right-10 bg-white rounded-full p-4 shadow-xl"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Database size={32} className="text-blue-600" />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// IT Services Section
const ITServices = () => {
  const services = [
    {
      title: "Custom/Bespoke Applications Development",
      description:
        "In today's fast-paced digital landscape, off-the-shelf solutions often fall short of meeting unique business needs. That's where our Custom/Bespoke Applications Development service comes into play. We specialize in crafting tailor-made software solutions that align perfectly with your organization's objectives and processes.",
      icon: <Laptop className="text-blue-600" size={48} />,
    },
    {
      title: "Maintenance of Existing Applications",
      description:
        "Complete rewrites of existing applications using modern technologies. Update to most recent versions of already used technologies. Performance improvements and scalability of existing applications. Data migration and/or transformation services. High Availability, Disaster Recovery and more database services.",
      icon: <Settings className="text-purple-600" size={48} />,
    },
    {
      title: "Cloud Migration and Business Decisions using AI/ML",
      description:
        "In an era where agility and scalability are paramount, migrating your applications to cloud and use AI/ML based indicators for your business decisions is a strategic move. It can help you make smarter, data-driven decisions. Whether you're looking to develop new applications or transition existing ones, our cloud migration services ensure a seamless shift to public or private cloud environments, tailored to your specific needs.",
      icon: <Cloud className="text-cyan-600" size={48} />,
    },
    {
      title: "Quality Assurance Services and Automations",
      description:
        "In today's competitive market, delivering high-quality software is a necessity. Our comprehensive Quality Assurance services ensure that your applications meet the highest standards of functionality, performance, and security. With a focus on both manual and automated testing, we help you deliver reliable, efficient, and secure software solutions.",
      icon: <TestTube className="text-green-600" size={48} />,
    },
    {
      title: "Automation of Build, Test, Deployment Processes",
      description:
        "Automating your build, test, and deployment processes can significantly streamline your workflow, reduce errors, and accelerate time-to-market. Our comprehensive automation services cover the entire software development lifecycle, ensuring that your software is delivered faster, more reliably, and with higher quality.",
      icon: <Target className="text-orange-600" size={48} />,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            IT Services for Your Business
          </h2>
          <p className="text-xl text-blue-600 max-w-3xl mx-auto">
            SysAssist provides a wide range of IT services to help you start,
            scale, and optimize your business. Need something specific? Contact
            us for customized solutions tailored to your unique needs.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300"
              variants={fadeIn}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className="mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// IT Consulting Section
const ITConsulting = () => {
  const consulting = [
    {
      title: "Project Management",
      description:
        "Navigating the complexities of project management requires more than just experience—it demands a strategic approach, deep expertise, and a keen understanding of your business needs. Our Project Management Consulting services are designed to help you achieve project success, from initial planning through to successful execution and delivery.",
      icon: <Briefcase className="text-blue-600" size={48} />,
    },
    {
      title: "Agile Processes",
      description:
        "In today's rapidly evolving business landscape, agility is key to staying competitive and responsive. Our Agile Processes Consulting services are designed to transform your organization's approach to project management, enhancing flexibility, collaboration, and efficiency. Whether you're new to Agile or looking to optimize your existing practices, we provide tailored solutions to help you harness the full potential of Agile methodologies.",
      icon: <Users className="text-green-600" size={48} />,
    },
    {
      title: "Technology Upgrades",
      description:
        "In a rapidly evolving technological world, keeping your applications up-to-date is crucial for maintaining competitive advantage, enhancing performance, and ensuring security. Our Technology Upgrades services are designed to modernize your existing applications, leveraging the latest advancements to improve functionality, efficiency, and user experience.",
      icon: <Cloud className="text-cyan-600" size={48} />,
    },
    {
      title: "Automation",
      description:
        "Testing, Build, Deployment, Release - Automating your build, test, and deployment processes can significantly streamline your workflow, reduce errors, and accelerate time-to-market. Our comprehensive automation services are designed to optimize your development lifecycle, ensuring that your software is delivered faster, more reliably, and with higher quality.",
      icon: <Settings className="text-purple-600" size={48} />,
    },
    {
      title: "Database Services",
      description:
        "In today's data-driven world, the efficiency, security, and reliability of your database systems are critical to the success of your business. Our comprehensive Database Services are designed to ensure that your data management is optimized, secure, and aligned with your business objectives. We offer Database Administration, Upgrades, High Availability, Disaster Recovery, Data Migration / Transformations / Integration consulting services to your specific needs.",
      icon: <Database className="text-orange-600" size={48} />,
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            IT Consulting
          </h2>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {consulting.map((item, index) => (
            <motion.div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition duration-300 border border-gray-100"
              variants={fadeIn}
              whileHover={{ y: -10, scale: 1.02 }}
            >
              <motion.div
                className="mb-6"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                {item.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// IT Staffing Section
const ITStaffing = () => {
  const staffing = [
    { title: "Software Developers", icon: <Laptop size={40} /> },
    { title: "Database Services", icon: <Database size={40} /> },
    { title: "Cloud Integrations / Migrations", icon: <Cloud size={40} /> },
    {
      title: "Software Testing",
      subtitle: "Functional, Performance, Security",
      icon: <TestTube size={40} />,
    },
    {
      title: "Product Management",
      subtitle: "Product Owners / Managers",
      icon: <Briefcase size={40} />,
    },
    {
      title: "Software Technology Support",
      subtitle: "Level 1, Level 2 and Level 3 support",
      icon: <Headphones size={40} />,
    },
    {
      title: "Automations",
      subtitle: "Testing and Software Development and Integration Processes",
      icon: <Settings size={40} />,
    },
    {
      title: "Project Management",
      subtitle: "Project Managers, Program Managers, Scrum Masters",
      icon: <Target size={40} />,
    },
    {
      title: "Agile Consultants",
      subtitle:
        "Planners, Product Owners, Scrum Masters, Release Train Engineers",
      icon: <Users size={40} />,
    },
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            IT Staffing
          </h2>
          <p className="text-xl text-blue-600">
            We can help you find right talents by providing skilled/trained IT
            Staff.
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          {staffing.map((item, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition duration-300 border-l-4 border-blue-500"
              variants={fadeIn}
              whileHover={{ x: 10, scale: 1.03 }}
            >
              <div className="flex items-start space-x-4">
                <motion.div
                  className="text-blue-600"
                  whileHover={{ scale: 1.2 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  {item.subtitle && (
                    <p className="text-gray-600">{item.subtitle}</p>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

// Team Section
const Team = () => {
  const team = [
    {
      name: "Vijay Dwivedi",
      role: "Director",
      bio: "Vijay Dwivedi is a computer science post graduate with 30+ years of software industry experience. He is a seasoned IT professional with over 30 years of experience in database administration, primarily focused on Oracle Databases and MS SQL Server. He has a strong background in database design, implementation, performance tuning, and troubleshooting. With a 25+ year tenure serving the Government of Oman, he has contributed significantly to One-of-the Ministry's IT infrastructure. His expertise also extends to Oracle Application Servers and front-end tools.",
    },
    {
      name: "Sanjay Agrawal",
      role: "Director",
      bio: "Sanjay Agrawal is a computer science post graduate with 30+ years of software industry experience. He has been associated with senior management roles with multiple software companies providing payments services, telecom services and software development services to prestigious global clients. He has demonstrated success in establishing and managing offshore software development centers, delivering critical projects/products, underpinned by a strong grasp of technical and financial dimensions. He has spent about 25+ years in card payments solutions and about 3+ years in telecom network solutions.",
    },
  ];

  return (
    <section
      id="team"
      className="py-20 bg-gradient-to-br from-blue-700 to-blue-600 text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl lg:text-5xl font-bold mb-4"
            variants={fadeIn}
          >
            Join Our Team at SysAssist IT Solutions
          </motion.h2>
          <motion.h3
            className="text-2xl lg:text-3xl font-semibold mb-8"
            variants={fadeIn}
          >
            Empower Your Career with Innovation and Growth Opportunities
          </motion.h3>
          <motion.p
            className="text-lg lg:text-xl max-w-4xl mx-auto mb-8"
            variants={fadeIn}
          >
            Dedicated Professionals who are passionate about technology and
            committed to delivering excellence in every project. Whether you are
            an experienced IT professional or just starting your career,
            SysAssist offers a dynamic and supportive environment where you can
            grow and thrive.
          </motion.p>
          <motion.button
            className="bg-white text-blue-700 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 shadow-xl"
            variants={fadeIn}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Contact Us
          </motion.button>
        </motion.div>

        <div className="mt-20">
          <motion.h3
            className="text-3xl font-bold text-center mb-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            SysAssist IT Solution Pvt. Ltd.
          </motion.h3>
          <motion.div
            className="grid md:grid-cols-2 gap-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-white bg-opacity-10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl"
                variants={fadeIn}
                whileHover={{ scale: 1.05 }}
              >
                <h4 className="text-2xl font-bold mb-2">
                  {member.role} - {member.name}
                </h4>
                <p className="text-blue-100 leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Partners Section
const Partners = () => {
  return (
    <section id="partners" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
            Our Partners
          </h2>
        </motion.div>

        <motion.div
          className="max-w-3xl mx-auto bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl overflow-hidden"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-8 text-center">
            <h3 className="text-3xl font-bold text-white mb-2">
              NET TECH INOVATIONS S.P.C.
            </h3>
            <p className="text-blue-100 text-lg">(Sultanate of Oman)</p>
          </div>

          <div className="p-8">
            <p className="text-gray-700 leading-relaxed mb-6">
              With deep roots in Oman and over 8 years of experience in the
              telecom and IT industry, Abhijeet Singh Rana leads the company
              with a strong understanding of the local market and a commitment
              to delivering reliable, high-quality technology solutions. Under
              his leadership, the company has become a trusted provider of IT,
              software, and basic AV services, and is proudly recognized as a
              B2B channel partner for Vodafone Oman. We have successfully
              executed a wide range of projects for clients across various
              sectors, including Nakheel Oman Development Company, Azzan Bin
              Qais Education Group, Mohsin Haider Darwish (MHD), and many
              others.
            </p>

            <div className="flex items-center space-x-6 border-t pt-6">
              <motion.div
                className="w-24 h-24 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
              >
                <Users size={48} className="text-white" />
              </motion.div>
              <div>
                <h4 className="text-xl font-bold text-gray-900">
                  Abhijeet Singh Rana
                </h4>
                <p className="text-blue-600 font-semibold">
                  Founder & Managing Partner
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// Contact Section
const Contact = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
    captcha: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your enquiry! We will get back to you soon.");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
      captcha: "",
    });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-br from-gray-50 to-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
        >
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Contact with us
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="bg-white rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  SysAssist IT Solution Pvt. Ltd.
                </h3>
                <div className="space-y-3 text-gray-700">
                  <p>739, Sai Kripa Colony,</p>
                  <p>Sai Kripa Main Road 2,</p>
                  <p>Indore, Madhya Pradesh, India</p>
                  <p>PIN - 452010</p>
                  <p className="pt-4">
                    <span className="font-semibold">Phone:</span> +91-9987986053
                  </p>
                  <p>
                    <span className="font-semibold">Email:</span>{" "}
                    inquiry@sysassist.co
                  </p>
                  <p>
                    <span className="font-semibold">Web:</span> www.sysassist.co
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-2xl p-8 shadow-xl"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter the CAPTCHA code*
                </label>
                <div className="flex space-x-4">
                  <input
                    type="text"
                    name="captcha"
                    value={formData.captcha}
                    onChange={handleChange}
                    placeholder="2605"
                    className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                  />
                </div>
              </div>

              <motion.button
                onClick={handleSubmit}
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-lg font-semibold text-lg hover:from-blue-700 hover:to-cyan-700 shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Submit Enquiry
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// Footer Component
const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="grid md:grid-cols-4 gap-8 mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeIn}>
            <h4 className="text-xl font-bold mb-4">
              SysAssist IT Solution Pvt. Ltd.
            </h4>
            <p className="text-gray-400">
              Delivering high-quality, timely, and cost-effective IT solutions.
            </p>
          </motion.div>

          <motion.div variants={fadeIn}>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <motion.a
                  href="#"
                  className="hover:text-blue-400 transition"
                  whileHover={{ x: 5 }}
                >
                  IT Staffing
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="hover:text-blue-400 transition"
                  whileHover={{ x: 5 }}
                >
                  IT Consulting
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeIn}>
            <h4 className="text-lg font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <motion.a
                  href="#"
                  className="hover:text-blue-400 transition"
                  whileHover={{ x: 5 }}
                >
                  About Us
                </motion.a>
              </li>
              <li>
                <motion.a
                  href="#"
                  className="hover:text-blue-400 transition"
                  whileHover={{ x: 5 }}
                >
                  Contact Us
                </motion.a>
              </li>
            </ul>
          </motion.div>

          <motion.div variants={fadeIn}>
            <h4 className="text-lg font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
                whileHover={{ scale: 1.2 }}
              >
                LinkedIn
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
                whileHover={{ scale: 1.2 }}
              >
                Facebook
              </motion.a>
              <motion.a
                href="#"
                className="text-gray-400 hover:text-blue-400 transition"
                whileHover={{ scale: 1.2 }}
              >
                Github
              </motion.a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="border-t border-gray-700 pt-8 text-center text-gray-400"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p>
            &copy; 2024 SysAssist IT Solution Pvt. Ltd. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

// Main App Component
const App = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <ITServices />
      <ITConsulting />
      <ITStaffing />
      <Team />
      <Partners />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
