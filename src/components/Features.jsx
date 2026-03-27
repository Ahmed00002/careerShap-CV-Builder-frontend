import React from "react";
import { Zap, CheckCircle, Settings, Download } from "lucide-react";
import SectionHeader from "./shared/SectionHeader";

const featuresData = [
  {
    title: "Fast CV Builder",
    description:
      "Create your professional resume in minutes with our lightning-fast, easy-to-use editor.",
    icon: <Zap className="w-7 h-7 text-primary" />,
    iconBg: "bg-primary/10",
  },
  {
    title: "ATS Friendly",
    description:
      "Our templates are optimized to pass Applicant Tracking Systems and land you interviews.",
    icon: <CheckCircle className="w-7 h-7 text-accent" />,
    iconBg: "bg-accent/10",
  },
  {
    title: "Easy Customization",
    description:
      "Personalize fonts, colors, and layouts effortlessly to match your unique professional style.",
    icon: <Settings className="w-7 h-7 text-primary" />,
    iconBg: "bg-primary/10",
  },
  {
    title: "PDF Download",
    description:
      "Export your customized CV in high-quality PDF format instantly with a single click.",
    icon: <Download className="w-7 h-7 text-accent" />,
    iconBg: "bg-accent/10",
  },
];

const Features = () => {
  return (
    <section>
      <div className="max-w-360 mx-auto px-12 margin-top">
        <SectionHeader
          title={"Powerful Features for"}
          span={"Your Career Growth"}
          description={
            "Everything you need to create a professional resume that stands out from the crowd and gets you hired."
          }
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuresData.map((feature, i) => (
            <div
              key={i}
              className="p-8 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 flex flex-col items-center text-center group"
            >
              <div
                className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 ${feature.iconBg} group-hover:scale-110`}
              >
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
