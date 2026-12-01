import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Briefcase, Code2, Cpu, Languages, Megaphone, Package, Plus, Smartphone } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1] as const;
const VIDEO_LIGHT = // hand, white theme
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4';
const VIDEO_DARK = // jellyfish, dark theme
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260813_115057_94c3699b-0fd1-4124-bcf3-3626bb8c1f77.mp4';
const SWAP_MS = 15000; // light <-> dark cycle

const gridV = ['12.6%', '37.5%', '61.9%', '86.2%'];
const gridH = ['32.7%', '71.4%'];
const SLIMFIT_URL = 'https://slimfit.laopadit.com/';
const APP_STORE_URL = 'https://apps.apple.com/la/app/id6793449702';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.laopadit.slimfit';

const menuLinks = [
  { label: 'Products', lao: 'ຜະລິດຕະພັນ', href: '#products' },
  { label: 'SlimFit', lao: 'ສະລິມຟິດ', href: '#slimfit' },
  { label: 'Services', lao: 'ບໍລິການ', href: '#services' },
  { label: 'About', lao: 'ກ່ຽວກັບ', href: '#about' },
];

// One product per business activity in AIPADIT's registration (section 5).
const products: { label: string; lao: string; text: string; laoText: string; icon: LucideIcon }[] = [
  { label: 'App Development', lao: 'ພັດທະນາແອັບພລິເຄຊັນ', icon: Smartphone,
    text: 'Mobile and web apps, designed, built and launched — our own products and yours.',
    laoText: 'ສ້າງ ແລະ ພັດທະນາແອັບພລິເຄຊັນ ເພື່ອຈຳໜ່າຍ.' },
  { label: 'Software Solutions', lao: 'ພັດທະນາຊອບແວ', icon: Code2,
    text: 'Custom software and AI systems that run business operations.',
    laoText: 'ສ້າງ ແລະ ພັດທະນາຊອບແວ ເພື່ອຈຳໜ່າຍ.' },
  { label: 'Tech Consulting', lao: 'ທີ່ປຶກສາເຕັກໂນໂລຊີ', icon: Cpu,
    text: 'Technology and AI strategy, from planning to rollout.',
    laoText: 'ໃຫ້ຄຳປຶກສາທາງດ້ານເຕັກໂນໂລຊີ.' },
  { label: 'Business Advisory', lao: 'ທີ່ປຶກສາທຸລະກິດ', icon: Briefcase,
    text: 'Guidance on setting up and running a business in Laos.',
    laoText: 'ໃຫ້ຄຳປຶກສາດ້ານການສ້າງຕັ້ງ ແລະ ດຳເນີນທຸລະກິດ.' },
  { label: 'Marketing Consulting', lao: 'ທີ່ປຶກສາການຕະຫຼາດ', icon: Megaphone,
    text: 'Marketing strategy that reaches Lao customers online and offline.',
    laoText: 'ໃຫ້ຄຳປຶກສາທາງດ້ານການຕະຫຼາດ.' },
  { label: 'Translation', lao: 'ບໍລິການແປພາສາ', icon: Languages,
    text: 'Accurate Lao and English translation for documents, apps and products.',
    laoText: 'ບໍລິການແປພາສາ.' },
  { label: 'Electronics Import', lao: 'ນຳເຂົ້າເຄື່ອງອີເລັກໂທຣນິກ', icon: Package,
    text: 'Importing electronic devices for distribution within Laos.',
    laoText: 'ນຳເຂົ້າເຄື່ອງອີເລັກໂທຣນິກ ເພື່ອຈຳໜ່າຍພາຍໃນ.' },
];

function GridIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <circle cx="3" cy="3" r="1.6" /><circle cx="9" cy="3" r="1.6" />
      <circle cx="3" cy="9" r="1.6" /><circle cx="9" cy="9" r="1.6" />
    </svg>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const id = setInterval(() => setDark((d) => !d), SWAP_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={`site${dark ? ' dark' : ''}`}>
      <section className="hero">
        <motion.nav
          className="nav"
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: EASE }}
        >
          <div className="nav-left">
            <a href="#" className="logo" aria-label="AIPADIT home">
              <span className="logo-mark" />
              <span className="brand">AIPADIT · ເອໄອປະດິດ</span>
            </a>
            <button
              type="button"
              className={`menu-btn${menuOpen ? ' open' : ''}`}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span className="circle"><Plus size={12} strokeWidth={3} /></span>
              Menu
            </button>
            <div className="tags">
              <span>AI Technology</span>
              <span>Software Solutions</span>
            </div>
            {menuOpen && (
              <motion.div
                className="menu-panel"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                {menuLinks.map((l) => (
                  <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
                    {l.label} <span>{l.lao}</span>
                  </a>
                ))}
              </motion.div>
            )}
          </div>

          <a href="#products" className="nav-right">
            <span className="circle"><GridIcon /></span>
            <span className="nav-right-label">Made in Laos · ສ້າງໃນລາວ</span>
          </a>
        </motion.nav>

        <div className="video-wrap">
          <video className="video-light" src={VIDEO_LIGHT} autoPlay muted loop playsInline />
          <video className="video-dark" src={VIDEO_DARK} autoPlay muted loop playsInline />
        </div>

        <div className="grid-overlay" aria-hidden="true">
          {gridV.map((left) => <div key={left} className="grid-v" style={{ left }} />)}
          {gridH.map((top) => <div key={top} className="grid-h" style={{ top }} />)}
          {gridH.flatMap((top) => gridV.map((left) => <span key={top + left} className="plus" style={{ top, left }} />))}
        </div>

        <motion.div
          className="hero-footer"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: EASE }}
        >
          <div>
            <motion.p
              className="subtitle"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease: EASE }}
            >
              <span className="dot" />
              AIPADIT Technology Co., Ltd · Vientiane, Laos
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8, ease: EASE }}
            >
              <h1>
                AI <span className="gradient-text">Technology</span>
                <br />
                and Solution.
              </h1>
              <p className="slogan">Building what&rsquo;s next</p>
              <p className="tagline">Custom software · Application · AI — built in Laos</p>
              <p className="lao-line">ເຕັກໂນໂລຊີ ແລະ ວິທີແກ້ໄຂດ້ານ AI ຈາກລາວ</p>
            </motion.div>
            <motion.div
              className="buttons"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.0, ease: EASE }}
            >
              <a href="#products" className="btn btn-dark">See Products</a>
              <a href="#about" className="btn btn-outline">About Us</a>
            </motion.div>
          </div>

          <div className="pills">
            <span className="pill">SlimFit</span>
            <span className="pill">Apps &amp; Software</span>
            <span className="pill">Consulting</span>
          </div>
        </motion.div>
      </section>

      <section id="products" className="products">
        <p className="section-tag"><span className="dot" />Products &amp; Services</p>
        <h2>What we build.</h2>
        <p className="lao-line">ຜະລິດຕະພັນ ແລະ ບໍລິການ</p>

        <div className="grid">
          <article id="slimfit" className="card featured">
            <div>
              <span className="pill">Featured product · ຜະລິດຕະພັນເດັ່ນ</span>
              <img src="/slimfit-logo.svg" alt="SlimFit" />
              <p className="card-text">
                AI health app: scan food to count calories, log your workouts and follow a personal nutrition plan to
                lose fat and build muscle.
              </p>
              <p className="card-lao-text">
                ແອັບສຸຂະພາບ AI: ນັບແຄລໍຣີ່ດ້ວຍການສະແກນອາຫານ, ບັນທຶກການອອກກຳລັງກາຍ ແລະ ແຜນໂພຊະນາການສ່ວນຕົວ
                ເພື່ອຫຼຸດໄຂມັນ ແລະ ສ້າງກ້າມເນື້ອ.
              </p>
            </div>
            <div>
              <ul>
                <li>AI food scan · ສະແກນອາຫານດ້ວຍ AI</li>
                <li>Workout log · ບັນທຶກການອອກກຳລັງກາຍ</li>
                <li>Personal plan · ແຜນສ່ວນຕົວ</li>
              </ul>
              <div className="buttons">
                <a href={APP_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark">App Store</a>
                <a href={PLAY_STORE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Google Play</a>
                <a href={SLIMFIT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-outline">ເປີດ SlimFit</a>
              </div>
            </div>
          </article>

          {products.map(({ label, lao, text, laoText, icon: Icon }, i) => (
            <article key={label} id={i === 0 ? 'services' : undefined} className="card">
              <div className="card-top">
                <span className="card-num">{String(i + 1).padStart(2, '0')}</span>
                <span className="circle"><Icon size={16} strokeWidth={1.75} /></span>
              </div>
              <h3>{label}</h3>
              <p className="card-lao">{lao}</p>
              <p className="card-text">{text}</p>
              <p className="card-lao-text">{laoText}</p>
            </article>
          ))}
        </div>

        <footer id="about" className="site-footer">
          <div>
            <strong>AIPADIT · ເອໄອປະດິດ</strong>
            <span className="slogan">Building what&rsquo;s next</span>
            <br />
            AIPADIT Technology Co., Ltd · ບໍລິສັດ ເອໄອປະດິດ ເຕັກໂນໂລຊີ ຈຳກັດ
            <br />
            Vientiane Capital, Laos · ນະຄອນຫຼວງວຽງຈັນ, ສປປ ລາວ
          </div>
          <span>
            <a href="https://aipadit.com">aipadit.com</a> · <a href="mailto:team@aipadit.com">team@aipadit.com</a>
            <br />
            © 2026 AIPADIT Technology Co., Ltd · ສະຫງວນລິຂະສິດ
          </span>
        </footer>
      </section>
    </div>
  );
}
