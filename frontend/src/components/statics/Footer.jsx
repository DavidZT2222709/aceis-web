import { FaInstagram, FaTiktok, FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaLocationDot, FaHeart, FaCode } from 'react-icons/fa6'
import { companyInfo } from '../../data/company'
import LogoBlanco from '../../assets/logoblanco.png'
import { Link } from 'react-router-dom'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = [
    {
      title: "Navegación",
      links: [
        { name: "Inicio", path: "/" },
        { name: "Nosotros", path: "/nosotros" },
        { name: "Eventos", path: "/eventos" },
        { name: "Noticias", path: "/noticias" },
        { name: "Proyectos", path: "/proyectos" },
        { name: "Equipo", path: "/equipo" },
        { name: "Contacto", path: "/contacto" },
      ]
    },
    {
      title: "Contacto",
      links: [
        { name: companyInfo.contact.email, path: `mailto:${companyInfo.contact.email}`, icon: FaEnvelope },
        { name: companyInfo.contact.phone, path: `tel:${companyInfo.contact.phone}`, icon: FaPhone },
        { name: companyInfo.contact.location, path: "#", icon: FaLocationDot },
      ]
    }
  ]

  const socialLinks = [
    { icon: FaInstagram, href: companyInfo.contact.social.instagram, label: "Instagram" },
    { icon: FaTiktok, href: companyInfo.contact.social.tiktok, label: "TikTok" },
    { icon: FaGithub, href: companyInfo.contact.social.github, label: "GitHub" },
    { icon: FaLinkedin, href: companyInfo.contact.social.linkedin, label: "LinkedIn" },
  ]

  return (
    <footer className="relative bg-[#0B1120] border-t border-gray-800/50 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-20 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <img src={LogoBlanco} alt="ACEIS Logo" className="h-12" />
              <span className="text-2xl font-bold text-white tracking-wider">ACEIS</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              {companyInfo.shortDescription}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-lg bg-gray-800/50 flex items-center justify-center text-gray-400 hover:bg-cyan-500/20 hover:text-cyan-400 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link) => {
                  const Icon = link.icon
                  return (
                    <li key={link.name}>
                      {link.path.startsWith('http') || link.path.startsWith('mailto') || link.path.startsWith('tel') ? (
                        <a
                          href={link.path}
                          className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm group"
                        >
                          {Icon && <Icon size={12} className="text-cyan-500/50 group-hover:text-cyan-400 transition-colors" />}
                          <span className="hover:translate-x-1 transition-transform">{link.name}</span>
                        </a>
                      ) : (
                        <Link
                          to={link.path}
                          className="flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors text-sm group"
                        >
                          {Icon && <Icon size={12} className="text-cyan-500/50 group-hover:text-cyan-400 transition-colors" />}
                          <span className="hover:translate-x-1 transition-transform">{link.name}</span>
                        </Link>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-5">Equipos</h4>
            <ul className="space-y-4">
              <li>
                <div className="text-cyan-400 text-sm font-medium">Equipo Político</div>
                <div className="text-gray-500 text-xs mt-1">politico.aceis@gmail.com</div>
              </li>
              <li>
                <div className="text-cyan-400 text-sm font-medium">Equipo Académico</div>
                <div className="text-gray-500 text-xs mt-1">academico.aceis@gmail.com</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="relative pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs flex items-center gap-1">
              &copy; {currentYear} ACEIS UIS. Todos los derechos reservados.
            </p>
            <p className="text-gray-500 text-xs flex items-center gap-1">
              Hecho con <FaHeart className="text-red-500" size={10} /> por la comunidad de Ingeniería de Sistemas UIS
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
