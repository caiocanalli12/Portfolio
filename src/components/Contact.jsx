import { FaEnvelope, FaLinkedin, FaWhatsapp, FaGithub } from 'react-icons/fa';

const contacts = [
  {
    type: "E-mail",
    value: "caiocanalli22@gmail.com",
    url: "mailto:caiocanalli22@gmail.com",
    icon: FaEnvelope
  },
  {
    type: "WhatsApp",
    value: "(19) 98420-9981",
    url: "https://wa.me/5519984209981",
    icon: FaWhatsapp
  },
  {
    type: "LinkedIn",
    value: "Caio Canalli",
    url: "https://www.linkedin.com/in/caio-canalli-8a7161324/",
    icon: FaLinkedin
  },
  {
    type: "GitHub",
    value: "@caiocanalli12",
    url: "https://github.com/caiocanalli12",
    icon: FaGithub
  }
];

export default function Contact() {
  return (
    <section id="contact" className="w-full pt-20 pb-12 lg:pt-24 lg:pb-16 px-6 md:px-12 flex flex-col items-center">
      <div className="max-w-4xl w-full flex-grow">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-main mb-12 text-center">
          Contact
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {contacts.map((contact, index) => {
            const Icon = contact.icon;
            return (
              <a 
                key={index}
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col items-center text-center transition-transform hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-full bg-elevation flex items-center justify-center mb-4 transition-colors group-hover:border-accent border border-transparent">
                  <Icon className="w-7 h-7 text-main group-hover:text-accent transition-colors duration-300" />
                </div>
                
                <span className="font-heading font-bold text-base md:text-lg text-main mb-1">
                  {contact.type}
                </span>
                <span className="font-body text-sm text-main font-medium">
                  {contact.value}
                </span>
              </a>
            )
          })}
        </div>
      </div>

      <footer className="w-full max-w-4xl mt-24 text-center">
        <p className="font-body text-xs md:text-sm text-subtle">
          © 2026 Caio Canalli. Built with React, Tailwind & Bitter.
        </p>
      </footer>
    </section>
  )
}
