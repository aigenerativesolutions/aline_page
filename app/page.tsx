'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { FaWhatsapp, FaInstagram, FaLinkedin, FaEnvelope, FaChevronDown } from 'react-icons/fa';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.8]);

  return (
    <div className="overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md shadow-sm"
      >
        <div className="container-custom flex justify-between items-center py-4 px-6">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <Image
              src="/images/logo-full.png"
              alt="CValorize+"
              width={150}
              height={60}
              className="h-12 w-auto"
            />
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8 items-center">
            {['Início', 'Sobre', 'Serviços', 'Contato'].map((item) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                whileHover={{ scale: 1.1, color: '#D1B68A' }}
                className="text-azul-profundo font-medium transition-colors hover:text-dourado-areia"
              >
                {item}
              </motion.a>
            ))}
            <motion.a
              href="#contato"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-dourado-areia to-azul-profundo text-white px-6 py-2 rounded-full font-medium"
            >
              Fale Comigo
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-azul-profundo transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-azul-profundo transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-azul-profundo transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-white border-t"
          >
            <div className="flex flex-col gap-4 p-6">
              {['Início', 'Sobre', 'Serviços', 'Contato'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-azul-profundo font-medium hover:text-dourado-areia transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* Hero Section */}
      <section id="início" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-azul-profundo via-azul-profundo/90 to-azul-profundo/80"></div>

        {/* Animated Background Elements */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute top-20 right-20 w-72 h-72 bg-dourado-areia/20 rounded-full blur-3xl"
        ></motion.div>
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -90, 0],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute bottom-20 left-20 w-96 h-96 bg-rosa-cha/20 rounded-full blur-3xl"
        ></motion.div>

        {/* Content */}
        <div className="relative z-10 container-custom px-6 py-32 md:py-40">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-azul-profundo/30 backdrop-blur-sm p-8 md:p-10 rounded-3xl border border-white/10"
            >
              <motion.h1
                className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                Transforme seus <span className="text-dourado-areia drop-shadow-lg">relacionamentos</span>
              </motion.h1>
              <motion.p
                className="text-xl md:text-2xl text-white mb-8 font-light drop-shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                Unindo ciência, espiritualidade e inteligência relacional para construir conexões mais conscientes e saudáveis.
              </motion.p>
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <motion.a
                  href="#contato"
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(209, 182, 138, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-dourado-areia text-azul-profundo px-8 py-4 rounded-full font-bold text-lg shadow-lg"
                >
                  Agende sua Mentoria
                </motion.a>
                <motion.a
                  href="#sobre"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg"
                >
                  Conheça Mais
                </motion.a>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative hidden md:block"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-dourado-areia to-rosa-cha rounded-3xl rotate-6 blur-xl opacity-50"></div>
                <Image
                  src="/images/aline-speaking.jpeg"
                  alt="Aline Heylmann"
                  width={600}
                  height={700}
                  className="relative rounded-3xl shadow-2xl object-cover"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            style={{ opacity, scale }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="flex flex-col items-center gap-2 text-white"
            >
              <span className="text-sm font-light">Role para descobrir</span>
              <FaChevronDown className="text-2xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative"
              >
                <div className="absolute -inset-4 bg-gradient-to-br from-dourado-areia/30 to-rosa-cha/30 rounded-3xl blur-2xl"></div>
                <Image
                  src="/images/aline-casual.jpeg"
                  alt="Aline Heylmann"
                  width={500}
                  height={600}
                  className="relative rounded-3xl shadow-xl object-cover"
                />
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                className="text-4xl md:text-5xl font-bold mb-6 text-azul-profundo"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                Sobre <span className="text-gradient">Aline Heylmann</span>
              </motion.h2>

              <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
                <p>
                  Mentora e palestrante especializada em <strong>Inteligência Relacional e Emocional</strong>, com formação em Master Coach e Análise de Perfil Comportamental (Cis Assessment – Febracis).
                </p>
                <p>
                  Unindo <strong>ciência do comportamento, princípios bíblicos e as leis universais</strong>, conduzo mentorias e treinamentos que ajudam pessoas, líderes e empresas a reconhecerem e superarem padrões tóxicos, desenvolvendo relações mais leves, respeitosas e conscientes.
                </p>
                <motion.blockquote
                  className="border-l-4 border-dourado-areia pl-6 py-2 my-6 font-cormorant italic text-xl text-azul-profundo"
                  whileInView={{ opacity: 1, x: 0 }}
                  initial={{ opacity: 0, x: -20 }}
                  viewport={{ once: true }}
                >
                  "Cristo no centro. Você inteira."
                </motion.blockquote>
              </div>

              <motion.div
                className="flex gap-4 mt-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {[
                  { icon: FaWhatsapp, color: 'hover:bg-green-500' },
                  { icon: FaInstagram, color: 'hover:bg-pink-500' },
                  { icon: FaLinkedin, color: 'hover:bg-blue-600' },
                  { icon: FaEnvelope, color: 'hover:bg-dourado-areia' },
                ].map((social, idx) => (
                  <motion.a
                    key={idx}
                    href="#contato"
                    whileHover={{ scale: 1.2, rotate: 5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 rounded-full bg-azul-profundo text-white flex items-center justify-center transition-all ${social.color}`}
                  >
                    <social.icon className="text-xl" />
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section id="serviços" className="section-padding bg-gradient-to-br from-rosa-cha/20 to-cinza-avela/20">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-azul-profundo">
              Áreas de <span className="text-gradient">Atuação</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Programas personalizados para transformar pessoas e organizações
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Mentorias Individuais',
                description: 'Relacionamentos assertivos e saudáveis, comunicação emocional e fortalecimento da identidade feminina.',
                icon: '💝',
                color: 'from-rosa-cha to-dourado-areia'
              },
              {
                title: 'Mentorias em Grupo',
                description: 'Desenvolvimento coletivo com foco em autovalorização e posicionamento pessoal.',
                icon: '👥',
                color: 'from-dourado-areia to-azul-profundo'
              },
              {
                title: 'Consultorias Empresariais',
                description: 'Programas de Prevenção de Riscos Psicossociais (NR1) e desenvolvimento organizacional.',
                icon: '🏢',
                color: 'from-azul-profundo to-cinza-avela'
              },
              {
                title: 'Palestras e Treinamentos',
                description: 'Temas como liderança consciente, comunicação não-violenta e inteligência emocional.',
                icon: '🎤',
                color: 'from-cinza-avela to-rosa-cha'
              },
              {
                title: 'Análise de Perfil',
                description: 'Assessment comportamental para autoconhecimento e desenvolvimento de equipes.',
                icon: '📊',
                color: 'from-rosa-cha to-azul-profundo'
              },
              {
                title: 'Transformação Organizacional',
                description: 'Culturas baseadas em respeito, saúde emocional e produtividade sustentável.',
                icon: '🌟',
                color: 'from-dourado-areia to-rosa-cha'
              },
            ].map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10, boxShadow: '0 20px 60px rgba(0,0,0,0.15)' }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all cursor-pointer"
              >
                <div className={`text-5xl mb-4 bg-gradient-to-br ${service.color} w-16 h-16 rounded-2xl flex items-center justify-center`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-azul-profundo">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="section-padding bg-azul-profundo text-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              O que dizem sobre o <span className="text-dourado-areia">trabalho</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Maria Silva',
                role: 'Empresária',
                text: 'A mentoria com Aline transformou não apenas minha forma de liderar, mas também meus relacionamentos pessoais. Aprendi a me valorizar e a comunicar com empatia.'
              },
              {
                name: 'João Santos',
                role: 'Gestor de RH',
                text: 'Os treinamentos corporativos trouxeram mudanças significativas na cultura da nossa empresa. A equipe está mais unida e produtiva.'
              },
              {
                name: 'Ana Costa',
                role: 'Empreendedora',
                text: 'O programa de desenvolvimento pessoal me ajudou a superar padrões tóxicos e construir relacionamentos mais saudáveis. Gratidão imensa!'
              },
            ].map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                whileHover={{ y: -5 }}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-dourado-areia text-xl">★</span>
                  ))}
                </div>
                <p className="font-cormorant italic text-lg mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-dourado-areia/30 flex items-center justify-center text-2xl font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-white/70 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contato Section */}
      <section id="contato" className="section-padding bg-gradient-to-br from-white to-rosa-cha/30">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-azul-profundo">
                Vamos <span className="text-gradient">conversar?</span>
              </h2>
              <p className="text-xl text-gray-600">
                Dê o primeiro passo para transformar seus relacionamentos
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white rounded-3xl shadow-2xl p-8 md:p-12"
            >
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-azul-profundo mb-2">Nome</label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-dourado-areia focus:outline-none transition-colors"
                      placeholder="Seu nome completo"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-azul-profundo mb-2">Email</label>
                    <input
                      type="email"
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-dourado-areia focus:outline-none transition-colors"
                      placeholder="seu@email.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-azul-profundo mb-2">Telefone</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-dourado-areia focus:outline-none transition-colors"
                    placeholder="(00) 00000-0000"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-azul-profundo mb-2">Interesse</label>
                  <select className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-dourado-areia focus:outline-none transition-colors">
                    <option>Mentoria Individual</option>
                    <option>Mentoria em Grupo</option>
                    <option>Consultoria Empresarial</option>
                    <option>Palestra/Treinamento</option>
                    <option>Outro</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-azul-profundo mb-2">Mensagem</label>
                  <textarea
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-dourado-areia focus:outline-none transition-colors resize-none"
                    placeholder="Conte-me um pouco sobre o que você busca..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 10px 40px rgba(209, 182, 138, 0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-dourado-areia to-azul-profundo text-white py-4 rounded-full font-bold text-lg shadow-lg"
                >
                  Enviar Mensagem
                </motion.button>
              </form>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <div className="flex justify-center gap-6">
                  {[
                    { icon: FaWhatsapp, label: 'WhatsApp', color: 'hover:bg-green-500' },
                    { icon: FaInstagram, label: 'Instagram', color: 'hover:bg-pink-500' },
                    { icon: FaLinkedin, label: 'LinkedIn', color: 'hover:bg-blue-600' },
                    { icon: FaEnvelope, label: 'Email', color: 'hover:bg-dourado-areia' },
                  ].map((social, idx) => (
                    <motion.a
                      key={idx}
                      href="#"
                      whileHover={{ scale: 1.2, y: -5 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-14 h-14 rounded-full bg-azul-profundo text-white flex items-center justify-center transition-all ${social.color}`}
                      title={social.label}
                    >
                      <social.icon className="text-2xl" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-azul-profundo text-white py-12">
        <div className="container-custom px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <Image
                src="/images/logo-primary.jpeg"
                alt="CValorize+"
                width={120}
                height={48}
                className="h-12 w-auto"
              />
            </div>

            <div className="text-center md:text-right">
              <p className="text-white/80 mb-2">
                © 2025 CValorize+ | Aline Heylmann
              </p>
              <p className="text-white/60 text-sm font-cormorant italic">
                Cristo no centro. Você inteira.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
