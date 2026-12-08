/**
 * Personal Link Hub — Konfiguratsiya fayli
 * Barcha profil ma'lumotlari, ranglar va havolalarni shu yerdan osongina o'zgartirishingiz mumkin.
 */
const LINK_HUB_CONFIG = {
  // Asosiy tema: "dark" yoki "light"
  defaultTheme: "dark",

  // Profil ma'lumotlari
  profile: {
    name: "Ravshan Baxritdinov",
    // Rasm manzili (agar rasm topilmasa yoki bo'sh bo'lsa, avtomatik monogramma chiqadi)
    avatarUrl: "avatar.jpg",
    // Monogramma uchun inisial (ixtiyoriy, bo'sh qoldirilsa ismdan avtomatik olinadi)
    initials: "AK",
    bio: "VibeCoder, Mobilograf, 3D artist. Zamonaviy veb-ilovalar va raqamli mahsulotlar yarataman.",
    status: {
      text: "Loyihalar uchun ochiq",
      active: true
    }
  },

  // Sahifa meta va ulashish sozlamalari
  share: {
    title: "Ravshan Baxritdinov — Shaxsiy havolalar",
    // Agar bo'sh qoldirilsa, joriy brauzer manzili (window.location.href) olinadi
    customUrl: ""
  },

  // Kategoriyalarga ajratilgan havolalar ro'yxati
  categories: [
    {
      id: "socials",
      title: "Ijtimoiy tarmoqlar",
      links: [
        {
          title: "Telegram",
          subtitle: "@Ravshan3D — Dasturlash va foydali resurslar",
          url: "https://t.me/Ravshan3D",
          icon: "send",
          accentColor: "#38bdf8"
        },
        {
          title: "YouTube",
          subtitle: "Veb-dasturlash darslari va loyiha tahlillari",
          url: "https://youtube.com/@oson3d?si=zmW6M3vvTBDjKCFb",
          icon: "youtube",
          accentColor: "#f87171"
        },
        {
          title: "Instagram",
          subtitle: "@ravshan3d — Dizayn jarayonlari va kundalik",
          url: "https://instagram.com/ravshan3d",
          icon: "instagram",
          accentColor: "#e879f9"
        }
      ]
    },
    {
      id: "projects",
      title: "Loyihalarim",
      links: [
        {
          title: "Shaxsiy portfolio",
          subtitle: "Bajarilgan ishlar, keyslar va texnologiyalar",
          url: "https://t.me/Ravshan3DDD",
          icon: "globe",
          accentColor: "#a78bfa"
        }
      ]
    },
    {
      id: "contact",
      title: "Aloqa",
      links: [
        {
          title: "Elektron pochta",
          subtitle: "baxritdinovravshan@gmail.com",
          value: "baxritdinovravshan@gmail.com",
          type: "copy",
          icon: "mail",
          accentColor: "#34d399"
        },
        {
          title: "Telefon raqami",
          subtitle: "+998 93 326 11 77",
          value: "+998 93 326 11 77",
          type: "copy",
          icon: "phone",
          accentColor: "#60a5fa"
        }
      ]
    }
  ],

  // Pastki qism (Footer)
  footerText: "© 2026 Ravshan3D. Barcha huquqlar himoyalangan."
};
