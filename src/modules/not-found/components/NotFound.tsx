import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, Home, Terminal } from 'lucide-react';
import Layout from '@/src/components/Layout';
import SEO from '@/src/components/SEO';

const quickLinks = [
  { name: 'Sobre', path: '/sobre', bg: 'bg-[#FB7DA8]', text: 'text-black' },
  { name: 'Projetos', path: '/projetos', bg: 'bg-[#058CD7]', text: 'text-white' },
  { name: 'Contato', path: '/contatos', bg: 'bg-[#00995E]', text: 'text-white' },
];

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <Layout>
      <SEO
        title="Página não encontrada (404) | Edgar Alexandre"
        description="A página que procura não existe ou foi movida."
        noindex
      />

      <section className="min-h-[70vh] flex flex-col justify-center items-center text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#FFC567] border-2 border-black rounded-lg shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] mb-8">
          <Terminal size={16} className="text-black" />
          <span className="font-mono text-xs text-black tracking-wider font-extrabold uppercase">
            // ERRO 404
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center gap-3 sm:gap-5 mb-10"
        >
          {[
            { n: '4', bg: 'bg-[#FD5A46]', text: 'text-white', rotate: '-rotate-3' },
            { n: '0', bg: 'bg-[#FFC567]', text: 'text-black', rotate: 'rotate-2' },
            { n: '4', bg: 'bg-[#FB7DA8]', text: 'text-black', rotate: '-rotate-2' },
          ].map((d, i) => (
            <span
              key={i}
              className={`${d.bg} ${d.text} ${d.rotate} font-black leading-none border-2 border-black rounded-2xl shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] px-4 sm:px-8 py-2 sm:py-4 text-[clamp(4rem,18vw,11rem)]`}
            >
              {d.n}
            </span>
          ))}
        </motion.div>

        <h1 className="text-fluid-h2 leading-tight mb-4 text-black">
          PÁGINA{' '}
          <span className="bg-[#552CB7] text-white border-2 border-black px-3 py-0.5 rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            NÃO ENCONTRADA.
          </span>
        </h1>

        <p className="text-fluid-body text-black max-w-xl font-medium leading-relaxed mb-10">
          O endereço que tentou aceder não existe ou foi movido. Volte ao início ou explore as secções abaixo.
        </p>

        <div className="w-full max-w-xl bg-[#FFFDF6] border-2 border-black rounded-2xl p-5 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-left mb-10">
          <div className="flex items-center justify-between border-b-2 border-black pb-3 mb-4">
            <div className="flex gap-2">
              <span className="w-3.5 h-3.5 rounded-full bg-[#FD5A46] border border-black" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#FFC567] border border-black" />
              <span className="w-3.5 h-3.5 rounded-full bg-[#00995E] border border-black" />
            </div>
            <span className="font-mono text-xs font-black uppercase text-black">error.log</span>
          </div>
          <p className="font-mono text-xs sm:text-sm font-bold text-black break-all">
            <span className="text-[#00995E]">$</span> GET {location.pathname}
          </p>
          <p className="font-mono text-xs sm:text-sm font-bold text-[#FD5A46] mt-2">
            &gt; 404: recurso não encontrado
          </p>
        </div>

        <div className="flex flex-wrap gap-4 items-center justify-center mb-8">
          <Link
            to="/"
            className="group inline-flex items-center gap-3 bg-[#FD5A46] text-white font-black text-sm py-4 px-8 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider"
          >
            <Home size={18} />
            Voltar ao início
          </Link>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 bg-[#FFFDF6] text-black font-extrabold text-sm py-4 px-8 rounded-xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:bg-[#FFC567] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all uppercase tracking-wider"
          >
            <ArrowLeft size={18} />
            Página anterior
          </button>
        </div>

        <div className="flex flex-wrap gap-3 justify-center">
          {quickLinks.map((l) => (
            <Link
              key={l.path}
              to={l.path}
              className={`${l.bg} ${l.text} font-mono text-xs font-black uppercase tracking-wider px-4 py-2 rounded-lg border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all`}
            >
              {l.name}
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}