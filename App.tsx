import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Wrench, Shield, Zap, HardDrive, Monitor, Cpu,
  ChevronDown, Menu, X, Check, Phone, Mail, MapPin,
  Clock, Star, ArrowRight, Send
} from 'lucide-react'

/* ===========================
   NAVBAR
   =========================== */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Precios', href: '#precios' },
    { label: 'Contacto', href: '#contacto' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#inicio" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Monitor className="w-7 h-7 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold gradient-text leading-none">ablavoPC&apos;s</span>
              <span className="text-[10px] text-gray-400 tracking-[0.3em] uppercase">Servicio Técnico</span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-300 hover:text-white hover:gradient-text transition-all relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FF6B35] to-[#FF006E] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
            <a
              href="#contacto"
              className="btn-primary text-sm flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Solicitar Servicio
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass-strong border-t border-white/10"
          >
            <div className="px-4 py-6 space-y-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-lg font-medium text-gray-300 hover:text-white py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setMobileOpen(false)}
                className="btn-primary text-sm inline-flex items-center gap-2 mt-4"
              >
                <Zap className="w-4 h-4" />
                Solicitar Servicio
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

/* ===========================
   HERO SECTION
   =========================== */
function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/hero-bg.jpg"
          alt="Técnico reparando PC"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F23]/80 via-[#0F0F23]/60 to-[#0F0F23]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#FF6B35]/20 via-transparent to-[#8338EC]/20" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: 10 + i * 15,
              height: 10 + i * 15,
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              background: `radial-gradient(circle, ${['#FF6B35', '#FFD23F', '#06FFA5', '#FF006E', '#8338EC', '#004E98'][i]}40, transparent)`,
            }}
            animate={{
              y: [0, -30, 0],
              x: [0, 15, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-6 py-2 rounded-full glass text-[#FFD23F] text-sm font-semibold mb-6 tracking-wide">
            <Star className="w-4 h-4 inline mr-2" />
            Servicio Técnico Especializado en PCs
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 leading-tight"
        >
          Mantenimiento{' '}
          <span className="gradient-text">Integral</span>
          <br />
          de <span className="gradient-text-blue">Computadoras</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          En <span className="text-[#FF6B35] font-semibold">ablavoPC&apos;s</span> brindamos servicios integrales de reparación y mantenimiento de computadoras.
          Tu equipo en manos expertas: optimizamos su rendimiento y resolvemos fallas comunes.
          <span className="text-[#06FFA5] font-medium"> ¡Rápido, confiable y garantizado!</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <a href="#contacto" className="btn-primary text-lg flex items-center justify-center gap-2 group">
            <Zap className="w-5 h-5" />
            Solicitar Servicio
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#precios" className="btn-secondary text-lg flex items-center justify-center gap-2">
            <Check className="w-5 h-5" />
            Ver Precios
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto"
        >
          {[
            { value: '500+', label: 'PCs Reparadas', color: '#FF6B35' },
            { value: '98%', label: 'Clientes Satisfechos', color: '#06FFA5' },
            { value: '5+', label: 'Años de Experiencia', color: '#FFD23F' },
            { value: '24h', label: 'Tiempo de Respuesta', color: '#8338EC' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-2xl p-4 text-center"
            >
              <div className="text-3xl md:text-4xl font-black" style={{ color: stat.color }}>
                {stat.value}
              </div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="mt-16"
        >
          <a href="#servicios" className="text-gray-500 hover:text-white transition-colors">
            <ChevronDown className="w-8 h-8 mx-auto" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ===========================
   SERVICIOS SECTION
   =========================== */
const services = [
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Mantenimiento Preventivo',
    desc: 'Limpieza interna completa, cambio de pasta térmica, verificación de componentes y actualización de software para prevenir fallas.',
    color: '#06FFA5',
    gradient: 'from-[#06FFA5] to-[#00B4D8]',
  },
  {
    icon: <Wrench className="w-8 h-8" />,
    title: 'Reparación de Hardware',
    desc: 'Diagnóstico preciso y reemplazo de piezas defectuosas: disco duro, fuente de poder, pantalla, placa madre y más.',
    color: '#FF6B35',
    gradient: 'from-[#FF6B35] to-[#FF006E]',
  },
  {
    icon: <Monitor className="w-8 h-8" />,
    title: 'Optimización de Sistemas',
    desc: 'Eliminación de virus y malware, limpieza de disco, configuración del sistema operativo y mejora de rendimiento.',
    color: '#FFD23F',
    gradient: 'from-[#FFD23F] to-[#FF6B35]',
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: 'Actualización de Componentes',
    desc: 'Instalación de RAM, SSD, tarjetas gráficas y otros componentes para darle nueva vida a tu equipo.',
    color: '#8338EC',
    gradient: 'from-[#8338EC] to-[#004E98]',
  },
  {
    icon: <HardDrive className="w-8 h-8" />,
    title: 'Respaldo de Datos',
    desc: 'Copia de seguridad completa de tus archivos importantes antes de cualquier intervención. Protege tus documentos, fotos y videos.',
    color: '#004E98',
    gradient: 'from-[#004E98] to-[#06FFA5]',
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Soporte a Domicilio',
    desc: 'Atendemos tu PC en tu hogar u oficina. Servicio rápido sin necesidad de moverte. ¡Nosotros vamos hasta ti!',
    color: '#FF006E',
    gradient: 'from-[#FF006E] to-[#8338EC]',
  },
]

function Services() {
  return (
    <section id="servicios" className="relative section-padding gradient-bg grid-pattern">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10">
        <img src="/services-bg.jpg" alt="" className="w-full h-full object-cover" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FF6B35]/20 text-[#FF6B35] text-sm font-semibold mb-4">
            NUESTROS SERVICIOS
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            ¿Qué <span className="gradient-text">hacemos</span>?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Ofrecemos soluciones completas para el cuidado y mantenimiento de tu computadora.
            Desde limpieza preventiva hasta reparaciones complejas de hardware.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-6 card-hover group cursor-pointer"
            >
              <div
                className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-4 shadow-lg group-hover:scale-110 transition-transform`}
              >
                <div className="text-white">{service.icon}</div>
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:gradient-text transition-all">
                {service.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{service.desc}</p>
              <div className="mt-4 flex items-center text-sm font-medium" style={{ color: service.color }}>
                <span>Más información</span>
                <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a href="#contacto" className="btn-primary inline-flex items-center gap-2">
            <Zap className="w-5 h-5" />
            Solicitar Presupuesto Gratis
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ===========================
   PRECIOS SECTION
   =========================== */
const plans = [
  {
    name: 'Plan Básico',
    price: '$25.000',
    period: 'por servicio',
    description: 'Ideal para mantenimiento regular',
    features: [
      'Limpieza externa completa',
      'Escaneo antivirus básico',
      'Optimización de inicio',
      'Eliminación de archivos temporales',
      'Diagnóstico general',
    ],
    color: '#06FFA5',
    gradient: 'from-[#06FFA5] to-[#00B4D8]',
    popular: false,
  },
  {
    name: 'Plan Avanzado',
    price: '$45.000',
    period: 'por servicio',
    description: 'El más elegido por nuestros clientes',
    features: [
      'Todo del Plan Básico',
      'Limpieza interna completa',
      'Cambio de pasta térmica',
      'Optimización avanzada de Windows',
      'Respaldo de datos (hasta 100GB)',
      'Eliminación de virus y malware',
      'Actualización de drivers',
    ],
    color: '#FF6B35',
    gradient: 'from-[#FF6B35] to-[#FF006E]',
    popular: true,
  },
  {
    name: 'Plan Premium',
    price: '$75.000',
    period: 'por servicio',
    description: 'Solución integral para tu PC',
    features: [
      'Todo del Plan Avanzado',
      'Instalación de SSD (sin incluir)',
      'Ampliación de RAM (sin incluir)',
      'Formateo e instalación de SO',
      'Configuración completa de software',
      'Garantía extendida 6 meses',
      '2 horas de soporte remoto incluidas',
      'Prioridad de atención',
    ],
    color: '#8338EC',
    gradient: 'from-[#8338EC] to-[#004E98]',
    popular: false,
  },
]

function Pricing() {
  return (
    <section id="precios" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F23] via-[#1A1A3E] to-[#0F0F23]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#FFD23F]/20 text-[#FFD23F] text-sm font-semibold mb-4">
            PRECIOS TRANSPARENTES
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Nuestros <span className="gradient-text">Planes</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Precios claros sin sorpresas. Elige el plan que mejor se adapte a las necesidades de tu computadora.
            Todos incluyen garantía de satisfacción.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -10 }}
              className={`relative rounded-2xl overflow-hidden ${plan.popular ? 'md:-mt-4 md:mb-4' : ''}`}
            >
              {plan.popular && (
                <div className={`absolute top-0 left-0 right-0 py-2 bg-gradient-to-r ${plan.gradient} text-center text-white text-sm font-bold z-10`}>
                  MÁS POPULAR
                </div>
              )}
              <div
                className={`glass rounded-2xl p-8 h-full ${plan.popular ? 'border-2' : 'border border-white/10'}`}
                style={plan.popular ? { borderColor: plan.color } : {}}
              >
                <h3 className="text-2xl font-bold mb-2" style={{ color: plan.color }}>
                  {plan.name}
                </h3>
                <p className="text-gray-400 text-sm mb-6">{plan.description}</p>
                <div className="mb-8">
                  <span className="text-4xl md:text-5xl font-black" style={{ color: plan.color }}>
                    {plan.price}
                  </span>
                  <span className="text-gray-500 text-sm ml-2">{plan.period}</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contacto"
                  className={`block w-full py-3 px-6 rounded-full text-center font-semibold text-white bg-gradient-to-r ${plan.gradient} hover:opacity-90 transition-all hover:shadow-lg`}
                  style={plan.popular ? { boxShadow: `0 4px 20px ${plan.color}40` } : {}}
                >
                  Contratar Ahora
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Nota */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 text-sm">
            * Los precios no incluyen repuestos. Consultá por descuentos en contrataciones recurrentes y promociones especiales.
          </p>
          <p className="text-gray-500 text-sm mt-1">
            Aceptamos transferencia, efectivo y todas las tarjetas de crédito/débito.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

/* ===========================
   CONTACTO SECTION
   =========================== */
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setSubmitting(false)
    setSubmitted(true)
    setFormData({ name: '', email: '', phone: '', service: '', message: '' })

    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <section id="contacto" className="relative section-padding overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#0F0F23] via-[#16213E] to-[#0F0F23]" />

      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-[#8338EC]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#06FFA5]/20 text-[#06FFA5] text-sm font-semibold mb-4">
            CONTACTANOS
          </span>
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            ¿Listo para <span className="gradient-text">empezar</span>?
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            ¿Tienes alguna duda o necesitas soporte inmediato? Envíanos un mensaje o llamanos.
            ¡Estamos aquí para ayudarte!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass rounded-2xl p-6">
              <h3 className="text-2xl font-bold mb-6 gradient-text">Información de Contacto</h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-orange flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Teléfono / WhatsApp</p>
                    <p className="text-gray-400 text-sm">+54 11 1234-5678</p>
                    <p className="text-gray-400 text-sm">+54 11 8765-4321</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Email</p>
                    <p className="text-gray-400 text-sm">info@ablavopc.com.ar</p>
                    <p className="text-gray-400 text-sm">soporte@ablavopc.com.ar</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Ubicación</p>
                    <p className="text-gray-400 text-sm">Lanús, Buenos Aires</p>
                    <p className="text-gray-400 text-sm">Argentina</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl gradient-yellow flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-white">Horarios de Atención</p>
                    <p className="text-gray-400 text-sm">Lunes a Viernes: 9:00 - 18:00</p>
                    <p className="text-gray-400 text-sm">Sábados: 9:00 - 13:00</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="glass rounded-2xl overflow-hidden h-48 relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d26208.123456789!2d-58.404239!3d-34.699043!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccd219d6d8c5f%3A0x4695e6d8e8a9b8e0!2sLan%C3%BAs%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación ablavoPC's"
              />
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="glass rounded-2xl p-6 md:p-8">
              <h3 className="text-2xl font-bold mb-6 text-white">Envianos un Mensaje</h3>

              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="text-center py-12"
                  >
                    <div className="w-20 h-20 rounded-full gradient-green flex items-center justify-center mx-auto mb-6">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                    <h4 className="text-2xl font-bold text-[#06FFA5] mb-2">¡Mensaje Enviado!</h4>
                    <p className="text-gray-400">
                      Gracias por contactarnos. Te responderemos dentro de las próximas 24 horas hábiles.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Nombre completo *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35] transition-all"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Email *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35] transition-all"
                          placeholder="tu@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Teléfono / WhatsApp</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35] transition-all"
                          placeholder="+54 11 1234-5678"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Servicio de interés</label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35] transition-all appearance-none"
                        >
                          <option value="" className="bg-[#1A1A3E]">Seleccionar servicio</option>
                          <option value="preventivo" className="bg-[#1A1A3E]">Mantenimiento Preventivo</option>
                          <option value="reparacion" className="bg-[#1A1A3E]">Reparación de Hardware</option>
                          <option value="optimizacion" className="bg-[#1A1A3E]">Optimización de Sistemas</option>
                          <option value="actualizacion" className="bg-[#1A1A3E]">Actualización de Componentes</option>
                          <option value="domicilio" className="bg-[#1A1A3E]">Soporte a Domicilio</option>
                          <option value="otro" className="bg-[#1A1A3E]">Otro / Consulta general</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">Mensaje *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={4}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#FF6B35] focus:ring-1 focus:ring-[#FF6B35] transition-all resize-none"
                        placeholder="Contanos qué necesitás... ¿Qué problema tiene tu PC? ¿Qué servicio te interesa?"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60"
                    >
                      {submitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Enviar Mensaje
                        </>
                      )}
                    </button>

                    <p className="text-xs text-gray-500 text-center">
                      Al enviar este formulario, aceptás nuestra política de privacidad. Te responderemos a la brevedad.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

/* ===========================
   FOOTER
   =========================== */
function Footer() {
  return (
    <footer className="relative bg-[#0a0a1a] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <a href="#inicio" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-orange flex items-center justify-center">
                <Monitor className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">ablavoPC&apos;s</span>
            </a>
            <p className="text-gray-500 text-sm leading-relaxed">
              Servicio técnico especializado en mantenimiento y reparación de computadoras.
              Soluciones rápidas, confiables y garantizadas.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4">Navegación</h4>
            <ul className="space-y-2">
              {['Inicio', 'Servicios', 'Precios', 'Contacto'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-gray-500 hover:text-[#FF6B35] transition-colors text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4">Servicios</h4>
            <ul className="space-y-2">
              {[
                'Mantenimiento Preventivo',
                'Reparación de Hardware',
                'Optimización de Sistemas',
                'Actualización de Componentes',
                'Soporte a Domicilio',
              ].map((item) => (
                <li key={item}>
                  <a href="#servicios" className="text-gray-500 hover:text-[#06FFA5] transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4">Contacto</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <Phone className="w-4 h-4 text-[#FF6B35]" />
                +54 11 1234-5678
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <Mail className="w-4 h-4 text-[#8338EC]" />
                info@ablavopc.com.ar
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <MapPin className="w-4 h-4 text-[#06FFA5]" />
                Lanús, Buenos Aires
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <Clock className="w-4 h-4 text-[#FFD23F]" />
                Lun-Vie: 9:00-18:00
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm text-center md:text-left">
            &copy; 2025 ablavoPC&apos;s. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-gray-600 text-xs">Hecho con</span>
            <Zap className="w-4 h-4 text-[#FF6B35]" />
            <span className="text-gray-600 text-xs">en Buenos Aires, Argentina</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ===========================
   APP
   =========================== */
function App() {
  return (
    <div className="min-h-screen bg-[#0F0F23] text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
