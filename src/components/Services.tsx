import { Brain, Code, Palette, BarChart, Shield, Users } from"lucide-react";

const services = [
 {
 icon: <Brain className="w-8 h-8 text-champagne" />,
 title:"AI & Emerging Tech",
 description:"Unlock new possibilities with AI, machine learning, and IoT solutions adapted to your needs.",
 },
 {
 icon: <Code className="w-8 h-8 text-champagne" />,
 title:"Software Development",
 description:"Scalable, high-performance software built with the latest technologies to drive your business.",
 },
 {
 icon: <Palette className="w-8 h-8 text-champagne" />,
 title:"UI/UX Design",
 description:"Create engaging, intuitive user experiences that delight your customers and boost conversion.",
 },
 {
 icon: <BarChart className="w-8 h-8 text-champagne" />,
 title:"Data Analytics",
 description:"Transform raw data into actionable insights to make smarter, data-driven decisions.",
 },
 {
 icon: <Shield className="w-8 h-8 text-champagne" />,
 title:"Cyber Security",
 description:"Protect your digital assets with advanced security measures and compliance strategies.",
 },
 {
 icon: <Users className="w-8 h-8 text-champagne" />,
 title:"IT Outsourcing & Staffing",
 description:"Access top-tier talent and dedicated teams to accelerate your project delivery.",
 },
];

export default function Services() {
 return (
 <section className="py-20 px-6 container mx-auto relative z-10">
 <div className="text-center mb-16">
        <h2 className="section-heading text-3xl md:text-5xl mb-6">
 Services We Provide
 </h2>
 <p className="text-gray-400 max-w-2xl mx-auto">
 We transform businesses through innovative technology solutions.
 </p>
 </div>

 <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
 {services.map((service, index) => (
 <div
 key={index}
 className="p-8 glass transition-all group hover:-translate-y-1 hover:border-champagne/40"
 >
 <div className="bg-white/[0.04] w-16 h-16 flex items-center justify-center mb-6 group-hover:border-champagne/40 transition-all border border-white/15 text-champagne">
 {service.icon}
 </div>
 <h3 className="font-display text-xl font-semibold text-white mb-4">
 {service.title}
 </h3>
 <p className="text-gray-400 leading-relaxed">
 {service.description}
 </p>
 </div>
 ))}
 </div>
 </section>
 );
}
