/* AHK Personal Portfolio — ملف المحتوى
   عدّل هذا الملف للنصوص والمشاريع والمقالات والروابط.
   اترك الرابط فارغاً "" إذا لم يوجد رابط حقيقي.
   المقالات: أضف عنصراً داخل articles.
   title و summary و topic للعرض. النص إما sections
   (heading و paragraphs و points) أو body كمصفوفة فقرات.
*/
"use strict";

window.AHK_CONTENT = {
  profile: {
    mark: "AHK",
    name: { ar: "عبدالناصر حسين حميد الخراشي", en: "Abdulnaser Hussein Hameed Alkhorashi" },
    identity: { ar: "عبدالناصر الخراشي", en: "Abdulnaser Al Kharashi" },
    shortName: { ar: "الخراشي", en: "Alkhorashi" },
    signature: "Abdulnaser Al Kharashi",
    title: { ar: "مدير الشؤون الإدارية", en: "Administrative Affairs Manager" },
    headline: {
      ar: "خبرة إدارية ومالية وتقنية برؤية تجمع القيادة والابتكار والتحول الرقمي.",
      en: "Executive experience across administration, finance, enterprise systems and digital transformation."
    },
    employer: {
      ar: "شركة ناتكو الاستهلاكية، إحدى شركات مجموعة هائل سعيد أنعم",
      en: "NATCO Consumables Company — A Member of HSA Group"
    },
    since: {
      ar: "المسيرة المهنية منذ أبريل 2008 · أكثر من 18 عاماً حتى ديسمبر 2026",
      en: "Professional path since April 2008 · More than 18 years through December 2026"
    },
    summary: {
      ar: "أجمع بين الخبرة المؤسسية والإدارة الحديثة والابتكار التقني، وأسعى إلى تحويل الأفكار والتقنيات إلى حلول عملية تدعم تطوير الأعمال والكفاءة التشغيلية.",
      en: "I bring together institutional experience, modern management and technical innovation, and I work to turn ideas and technologies into practical solutions that support business development and operational efficiency."
    },
    photo: "assets/images/opt/profile.jpg",
    photoAlt: {
      ar: "الصورة الشخصية لعبدالناصر حسين حميد الخراشي",
      en: "Portrait of Abdulnaser Hussein Hameed Alkhorashi"
    },
    logo: "assets/images/opt/ahk-logo.jpg",
    email: "",
    phone: "",
    whatsapp: "",
    location: { ar: "", en: "" },
    contactNote: { ar: "", en: "" },
    social: [
      { id: "facebook", label: "Facebook", url: "https://www.facebook.com/alkhorashi" },
      { id: "x", label: "X", url: "https://x.com/AbdulnaserHu" },
      { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/in/abdualnaser-alkhorashi-31780b206/" },
      { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@abdulnaser.hussein" },
      { id: "threads", label: "Threads", url: "https://www.threads.net/@abdulnaser_hussein" },
      { id: "techline", label: "TECHLINE YEMEN", url: "https://www.facebook.com/TechlineYemen/" }
    ]
  },

  about: {
    paragraphs: {
      ar: [
        "مدير الشؤون الإدارية لدى شركة ناتكو الاستهلاكية، إحدى شركات مجموعة هائل سعيد أنعم، أمتلك مسيرة مهنية تمتد لأكثر من 18 عاماً منذ عام 2008، تنوعت بين الإدارة والمالية والمحاسبة والمبيعات وتقنية المعلومات وإدارة المشاريع وأنظمة تخطيط موارد المؤسسات.",
        "تدرجت في عدد من المناصب المالية والإدارية والتقنية داخل شركة ناتكو الاستهلاكية والإدارة الإقليمية لمجموعة هائل سعيد أنعم، وتوليت قيادة وإدارة مشاريع التحول الرقمي وتنفيذ أنظمة SAP S/4HANA وOracle ERP وSAP DSD.",
        "تجمع خبرتي بين إدارة الأعمال والأنظمة المؤسسية والتخطيط وتحسين الإجراءات والكفاءة التشغيلية، مع الاهتمام بتوظيف الذكاء الاصطناعي والأتمتة وتحليل البيانات في تطوير الأعمال ودعم اتخاذ القرار.",
        "كما أهتم بريادة الأعمال والتجارة والاستيراد والتجارة الإلكترونية وتطوير التطبيقات والمواقع والحلول الرقمية بمساعدة الذكاء الاصطناعي، وتحويل الأفكار إلى مشاريع عملية قابلة للتطوير."
      ],
      en: [
        "Administrative Affairs Manager at NATCO Consumables Company, a member of Hayel Saeed Anam Group, I have a professional path of more than 18 years since 2008, spanning administration, finance, accounting, sales, information technology, project management, and enterprise resource planning systems.",
        "I progressed through financial, administrative and technical roles within NATCO Consumables Company and the Regional Management of Hayel Saeed Anam Group, and I led and managed digital-transformation projects and the implementation of SAP S/4HANA, Oracle ERP and SAP DSD.",
        "My experience combines business management, enterprise systems, planning, and the improvement of procedures and operational efficiency, with an interest in using artificial intelligence, automation and data analysis to develop the business and support decision-making.",
        "I am also interested in entrepreneurship, trade and import, e-commerce, and the development of applications, websites and digital solutions with the help of artificial intelligence, turning ideas into practical projects that can grow."
      ]
    }
  },

  focus: [
    {
      label: { ar: "الإدارة والقيادة", en: "Leadership and administration" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "تشمل المنصب الحالي ومجالات قيادة مرتبطة بالمسيرة. ليست نسب إتقان.",
        en: "Includes the current role and leadership areas connected to the career. These are not proficiency scores."
      },
      items: [
        { title: { ar: "إدارة الشؤون الإدارية", en: "Administrative affairs management" } },
        { title: { ar: "التخطيط الاستراتيجي والتنفيذي", en: "Strategic and executive planning" } },
        { title: { ar: "تطوير السياسات والإجراءات", en: "Policy and procedure development" } },
        { title: { ar: "إدارة الموارد والفرق", en: "Resource and team management" } },
        { title: { ar: "تحسين الأداء والكفاءة التشغيلية", en: "Performance and operational efficiency" } },
        { title: { ar: "دعم اتخاذ القرار", en: "Decision support" } }
      ]
    },
    {
      label: { ar: "المالية والمحاسبة", en: "Finance and accounting" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "خبرة سابقة ضمن المسيرة، وليست وظيفة حالية.",
        en: "Earlier professional experience in the career, not a current role."
      },
      items: [
        { title: { ar: "المحاسبة المالية", en: "Financial accounting" } },
        { title: { ar: "إدارة الأنظمة المالية والمحاسبية", en: "Management of financial and accounting systems" } },
        { title: { ar: "إدارة الأصول الثابتة", en: "Fixed asset management" } },
        { title: { ar: "الميزانيات والرقابة على التكاليف", en: "Budgets and cost control" } },
        { title: { ar: "الإغلاقات الشهرية والسنوية", en: "Monthly and annual closings" } },
        { title: { ar: "التنسيق مع أعمال التدقيق والمراجعة", en: "Coordination with audit and review work" } }
      ]
    },
    {
      label: { ar: "أنظمة المؤسسات ERP", en: "Enterprise systems (ERP)" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "خبرة سابقة في التنفيذ والترحيل. لا تُعرض روابط الأنظمة أو أكوادها أو بياناتها.",
        en: "Earlier experience in implementation and migration. System links, code, and data are not published."
      },
      items: [
        { title: { ar: "SAP S/4HANA", en: "SAP S/4HANA" } },
        { title: { ar: "Oracle ERP", en: "Oracle ERP" } },
        { title: { ar: "SAP MM", en: "SAP MM" } },
        { title: { ar: "SAP DSD", en: "SAP DSD" } },
        { title: { ar: "MobiZ وHandheld", en: "MobiZ and Handheld" } },
        { title: { ar: "تنفيذ وترحيل الأنظمة", en: "System implementation and migration" } },
        { title: { ar: "تكامل الأنظمة المالية والتشغيلية", en: "Integration of financial and operational systems" } }
      ]
    },
    {
      label: { ar: "إدارة المشاريع والتحول المؤسسي", en: "Project management and institutional change" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "خبرة سابقة في إدارة المشاريع. دون نتائج أو ميزانيات غير موثقة.",
        en: "Earlier project-management experience, without undocumented results or budgets."
      },
      items: [
        { title: { ar: "إدارة مشاريع الأنظمة المؤسسية", en: "Enterprise-system project management" } },
        { title: { ar: "إدارة دورة حياة المشاريع", en: "Project life-cycle management" } },
        { title: { ar: "تحليل المتطلبات", en: "Requirements analysis" } },
        { title: { ar: "إدارة التغيير", en: "Change management" } },
        { title: { ar: "التنسيق بين فرق الأعمال والتقنية", en: "Coordination between business and technical teams" } },
        { title: { ar: "الاختبارات والتدريب والتشغيل الفعلي", en: "Testing, training, and go-live" } }
      ]
    },
    {
      label: { ar: "تقنية المعلومات", en: "Information technology" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "خبرة سابقة في تقنية المعلومات والشراكة مع الأعمال.",
        en: "Earlier experience in information technology and business partnership."
      },
      items: [
        { title: { ar: "الشراكة بين الأعمال وتقنية المعلومات", en: "IT Business Partnership" } },
        { title: { ar: "إدارة النظم وتقنية المعلومات", en: "IT systems management" } },
        { title: { ar: "الإشراف على البنية التحتية", en: "Infrastructure oversight" } },
        { title: { ar: "الشبكات وأنظمة المراقبة", en: "Networks and monitoring systems" } },
        { title: { ar: "معالجة مشكلات الأنظمة", en: "System issue handling" } },
        { title: { ar: "استمرارية الأعمال", en: "Business continuity" } }
      ]
    },
    {
      label: { ar: "العمليات والخدمات الإدارية", en: "Operations and administrative services" },
      kind: { ar: "خبرة مهنية", en: "Professional experience" },
      note: {
        ar: "مجالات ظهرت في المسيرة. لا يُعرض كل بند كوظيفة حالية مستقلة.",
        en: "Areas that appear in the career. Each item is not presented as a separate current job."
      },
      items: [
        { title: { ar: "إدارة الأساطيل", en: "Fleet management" } },
        { title: { ar: "متابعة الصيانة والوقود", en: "Maintenance and fuel follow-up" } },
        { title: { ar: "المشتريات والموردون والعقود", en: "Procurement, suppliers, and contracts" } },
        { title: { ar: "المبيعات والتوزيع", en: "Sales and distribution" } },
        { title: { ar: "إدارة الخدمات والموارد", en: "Services and resource management" } },
        { title: { ar: "تطوير الإجراءات التشغيلية", en: "Development of operating procedures" } }
      ]
    },
    {
      label: { ar: "الذكاء الاصطناعي والابتكار", en: "Artificial intelligence and innovation" },
      kind: { ar: "اهتمام وتطوير", en: "Interest and development" },
      note: {
        ar: "مجالات أعمل على تطويرها. ليست وظائف أو أنشطة تجارية قائمة بذاتها.",
        en: "Areas I am developing. They are not established jobs or standalone commercial activities."
      },
      items: [
        { title: { ar: "تطبيقات الذكاء الاصطناعي", en: "AI applications" } },
        { title: { ar: "أتمتة الأعمال", en: "Business automation" } },
        { title: { ar: "الوكلاء الأذكياء", en: "Intelligent agents" } },
        { title: { ar: "تحليل البيانات ولوحات المعلومات", en: "Data analysis and dashboards" } },
        { title: { ar: "تطوير التطبيقات والمواقع بمساعدة الذكاء الاصطناعي", en: "AI-assisted application and website development" } },
        { title: { ar: "التحول الرقمي والحلول المبتكرة", en: "Digital transformation and innovative solutions" } }
      ]
    },
    {
      label: { ar: "التجارة وريادة الأعمال", en: "Trade and entrepreneurship" },
      kind: { ar: "قيد الاستكشاف", en: "Under exploration" },
      note: {
        ar: "اهتمام قيد الاستكشاف. لا يُعرض نشاط قائم، ولا تُقدَّم هذه المجالات كعروض تجارية.",
        en: "An interest under exploration. No operating activity is presented, and these areas are not offered as commercial services."
      },
      items: [
        { title: { ar: "التجارة والاستيراد", en: "Trade and import" } },
        { title: { ar: "التجارة الإلكترونية", en: "E-commerce" } },
        { title: { ar: "دراسة المنتجات والأسواق", en: "Product and market study" } },
        { title: { ar: "صياغة الأفكار ودراستها", en: "Shaping and studying ideas" } },
        { title: { ar: "استكشاف الفرص الرقمية", en: "Exploring digital opportunities" } },
        { title: { ar: "TECHLINE YEMEN", en: "TECHLINE YEMEN" } }
      ]
    }
  ],

  experience: [],

  career: [
    {
      current: true,
      role: { ar: "مدير الشؤون الإدارية", en: "Administrative Affairs Manager" },
      organization: {
        ar: "شركة ناتكو الاستهلاكية — إحدى شركات مجموعة هائل سعيد أنعم",
        en: "NATCO Consumables Company — A Member of HSA Group"
      },
      period: { ar: "01 فبراير 2026 – حتى الآن", en: "01 February 2026 – Present" },
      status: { ar: "المنصب الحالي", en: "Current role" },
      summary: {
        ar: "إدارة الشؤون الإدارية، وتطوير الإجراءات، وإدارة الموارد والخدمات الإدارية، وتحسين الكفاءة التشغيلية، ودعم القرارات الإدارية والتحول الرقمي للأعمال.",
        en: "Administrative affairs, procedure development, management of resources and administrative services, operational efficiency, and support for administrative decisions and the digital transformation of the business."
      }
    },
    {
      current: false,
      role: { ar: "شريك أعمال أول لتقنية المعلومات", en: "Senior IT Business Partner" },
      organization: {
        ar: "الإدارة الإقليمية — مجموعة هائل سعيد أنعم",
        en: "Regional Management — Hayel Saeed Anam Group"
      },
      period: { ar: "من أغسطس 2023", en: "From August 2023" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "منصب سابق. تاريخ الانتهاء غير مؤكد ولم يُفترض. الشراكة بين الأعمال وتقنية المعلومات، ومواءمة الحلول التقنية مع أهداف الأعمال، وإدارة الأنظمة والمشاريع التقنية، والتنسيق مع الفرق والمستشارين.",
        en: "A previous role. The end date is unconfirmed and is not assumed. Partnership between the business and information technology, aligning technical solutions with business goals, management of systems and technical projects, and coordination with teams and consultants."
      }
    },
    {
      current: false,
      role: { ar: "شريك أعمال تقنية المعلومات (منتدب) ومدير مشروع SAP", en: "IT Business Partner (Seconded) & SAP Project Manager" },
      organization: {
        ar: "مجموعة هائل سعيد أنعم — الإدارة الإقليمية، انتداب إلى شركة ناتكو الاستهلاكية",
        en: "Hayel Saeed Anam Group — Regional Management, Seconded to NATCO Consumables Company"
      },
      period: { ar: "أكتوبر 2022 – يوليو 2023", en: "October 2022 – July 2023" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "الإشراف على عمليات تقنية المعلومات، ومتابعة أنظمة SAP وDSD، وإدارة المشكلات التقنية، والتنسيق بين وحدات الأعمال والفرق الفنية.",
        en: "Oversight of IT operations, follow-up of SAP and DSD systems, handling of technical issues, and coordination between business units and technical teams."
      }
    },
    {
      current: false,
      role: { ar: "مدير مشروع نظام التوزيع المباشر SAP DSD", en: "SAP DSD Project Manager" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "سبتمبر 2021 – سبتمبر 2022", en: "September 2021 – September 2022" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "قيادة تنفيذ نظام التوزيع المباشر، وإدارة المشروع والتنسيق والاختبارات والتدريب حتى التشغيل الفعلي.",
        en: "Leading the direct-distribution implementation, and managing the project, coordination, testing and training through to go-live."
      }
    },
    {
      current: false,
      role: { ar: "مدير مشروع SAP S/4HANA", en: "SAP S/4HANA Project Manager" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "سبتمبر 2018 – أكتوبر 2021", en: "September 2018 – October 2021" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "إدارة مشروع الانتقال من Oracle ERP إلى SAP S/4HANA، وتحليل المتطلبات والتنسيق وتنفيذ الأنظمة والاختبارات والتدريب والتشغيل الفعلي.",
        en: "Managing the transition project from Oracle ERP to SAP S/4HANA, including requirements analysis, coordination, system implementation, testing, training and go-live."
      }
    },
    {
      current: false,
      role: { ar: "رئيس قسم النظم وتقنية المعلومات", en: "Head of Systems & Information Technology" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "أكتوبر 2015 – أغسطس 2018", en: "October 2015 – August 2018" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "إدارة الأنظمة المالية وتقنية المعلومات، والإشراف على دعم الأنظمة والبنية التحتية ومعالجة المشكلات والإغلاقات المالية.",
        en: "Management of financial systems and information technology, and oversight of systems support, infrastructure, issue handling and financial closings."
      }
    },
    {
      current: false,
      role: { ar: "مسؤول الأنظمة المالية والمحاسبية والأصول الثابتة", en: "Financial & Accounting Systems Officer" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "سبتمبر 2011 – سبتمبر 2015", en: "September 2011 – September 2015" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "إدارة الأنظمة المالية والمحاسبية، ومتابعة الإغلاقات المالية والأصول الثابتة ومعالجة مشكلات الأنظمة، وإدارة مشروع نظام MobiZ للتوزيع المباشر.",
        en: "Management of financial and accounting systems, follow-up of financial closings and fixed assets, handling of system issues, and management of the MobiZ direct-distribution project."
      }
    },
    {
      current: false,
      role: { ar: "محاسب مالي للفروع والأصول الثابتة", en: "Financial Accountant — Branches & Fixed Assets" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "مايو 2010 – أغسطس 2011", en: "May 2010 – August 2011" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "المحاسبة المالية للفروع والأصول الثابتة.",
        en: "Financial accounting for branches and fixed assets."
      }
    },
    {
      current: false,
      role: { ar: "مندوب مبيعات ومشرف", en: "Sales Representative & Supervisor" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "يونيو 2009 – أبريل 2010", en: "June 2009 – April 2010" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "المبيعات والإشراف.",
        en: "Sales and supervision."
      }
    },
    {
      current: false,
      role: { ar: "محاسب مالي للنقدية والبنوك", en: "Financial Accountant — Cash & Banks" },
      organization: { ar: "شركة ناتكو الاستهلاكية", en: "NATCO Consumables Company" },
      period: { ar: "أبريل 2008 – مايو 2009", en: "April 2008 – May 2009" },
      status: { ar: "منصب سابق", en: "Previous role" },
      summary: {
        ar: "المحاسبة المالية للنقدية والبنوك. بداية المسيرة المهنية في أبريل 2008.",
        en: "Financial accounting for cash and banks. The professional path began in April 2008."
      }
    }
  ],

  highlights: [
    {
      title: { ar: "الانتقال من Oracle ERP إلى SAP S/4HANA", en: "Transition from Oracle ERP to SAP S/4HANA" },
      summary: {
        ar: "خبرة مهنية في إدارة مشروع الانتقال من Oracle ERP إلى SAP S/4HANA. ليست منتجاً شخصياً.",
        en: "Professional experience managing the transition project from Oracle ERP to SAP S/4HANA. Not a personal product."
      }
    },
    {
      title: { ar: "تنفيذ SAP DSD", en: "SAP DSD implementation" },
      summary: {
        ar: "خبرة مهنية في إدارة تنفيذ نظام SAP DSD حتى التشغيل الفعلي.",
        en: "Professional experience managing the SAP DSD implementation through to go-live."
      }
    },
    {
      title: { ar: "نظام MobiZ للتوزيع المباشر", en: "MobiZ direct distribution system" },
      summary: {
        ar: "خبرة مهنية في إدارة مشروع نظام MobiZ للتوزيع المباشر.",
        en: "Professional experience managing the MobiZ direct-distribution project."
      }
    },
    {
      title: { ar: "الأنظمة المالية والمحاسبية والأصول الثابتة", en: "Financial and accounting systems and fixed assets" },
      summary: {
        ar: "خبرة مهنية في إدارة الأنظمة المالية والمحاسبية والأصول الثابتة.",
        en: "Professional experience managing financial and accounting systems and fixed assets."
      }
    },
    {
      title: { ar: "الإجراءات الإدارية والتحول الرقمي", en: "Administrative procedures and digital transformation" },
      summary: {
        ar: "خبرة مهنية في تطوير الإجراءات الإدارية والتحول الرقمي.",
        en: "Professional experience developing administrative procedures and digital transformation."
      }
    },
    {
      title: { ar: "الأساطيل والصيانة والأتمتة الإدارية", en: "Fleets, maintenance and administrative automation" },
      summary: {
        ar: "خبرة مهنية في تطوير الحلول المتعلقة بالأساطيل والصيانة والأتمتة الإدارية بصورة عامة، دون عرض بيانات أو ملفات داخلية.",
        en: "Professional experience developing solutions related to fleets, maintenance and administrative automation in general terms, without internal data or files."
      }
    }
  ],

  education: [
    { title: { ar: "المشاركة والتدريب في SAP MM", en: "Participation and training in SAP MM" } },
    { title: { ar: "إدارة استمرارية الأعمال في الأزمات", en: "Business continuity management during crises" } },
    { title: { ar: "تدريب أنظمة التوزيع المباشر DSD", en: "Training in DSD direct distribution systems" } }
  ],

  // Text-only credential cards. Original documents, photos, grades, serial numbers,
  // QR codes and signatures are never published. Employer-internal courses are excluded.
  credentials: [
    {
      id: "bachelor-accounting",
      type: "academic",
      field: "finance",
      date: "2007-06",
      featured: 1,
      title: { ar: "بكالوريوس التجارة، تخصص المحاسبة", en: "Bachelor of Commerce, Accounting" },
      issuer: { ar: "جامعة صنعاء، كلية التجارة والاقتصاد", en: "Sana'a University, Faculty of Commerce and Economics" }
    },
    {
      id: "eada-program",
      type: "program",
      field: "career",
      date: "2007-03",
      period: { ar: "2006–2007", en: "2006–2007" },
      title: { ar: "برنامج إيدا لتأهيل الشباب قبل التوجه لسوق العمل", en: "EADA Youth Program Before Going to the Labor Market" },
      issuer: { ar: "Electronic Academic Development Association", en: "Electronic Academic Development Association" }
    },
    {
      id: "effective-leadership",
      type: "course",
      field: "leadership",
      date: "2023-06",
      featured: 2,
      corporate: true,
      title: { ar: "مهارات القيادة الفعالة", en: "Effective Leadership Skills" }
    },
    {
      id: "code-of-conduct",
      type: "course",
      field: "workplace",
      date: "2024-02",
      corporate: true,
      title: { ar: "قواعد السلوك المهني وأخلاقيات العمل", en: "Professional Code of Conduct and Work Ethics" }
    },
    {
      id: "network-fundamentals",
      type: "course",
      field: "tech",
      date: "2024-08",
      corporate: true,
      title: { ar: "أساسيات إدارة الشبكات", en: "Network Administration Fundamentals" }
    },
    {
      id: "innovation-program",
      type: "course",
      field: "projects",
      date: "2025-02",
      corporate: true,
      title: { ar: "برنامج الابتكار", en: "Innovation Program" }
    },
    {
      id: "project-management",
      type: "course",
      field: "projects",
      date: "2025-03",
      featured: 3,
      corporate: true,
      title: { ar: "أساسيات إدارة المشروعات", en: "Project Management Fundamentals" }
    },
    {
      id: "ai-business",
      type: "course",
      field: "tech",
      date: "2025-05",
      featured: 4,
      corporate: true,
      title: { ar: "الذكاء الاصطناعي في الأعمال", en: "AI in Business" }
    },
    {
      id: "public-health",
      type: "course",
      field: "workplace",
      date: "2025-05",
      corporate: true,
      title: { ar: "الصحة العامة", en: "Public Health" }
    },
    {
      id: "powerpoint",
      type: "course",
      field: "office",
      date: "2025-07",
      featured: 6,
      title: { ar: "Work Smarter with Microsoft PowerPoint", en: "Work Smarter with Microsoft PowerPoint" },
      issuer: { ar: "Microsoft عبر Coursera", en: "Microsoft via Coursera" },
      verify: "https://coursera.org/verify/9JS8H6GHZMFV"
    },
    {
      id: "digital-safety",
      type: "course",
      field: "tech",
      date: "2025-07",
      title: { ar: "Digital Safety and Security", en: "Digital Safety and Security" },
      issuer: { ar: "Arizona State University عبر Coursera", en: "Arizona State University via Coursera" },
      verify: "https://coursera.org/verify/XEKK8BK9U1O6"
    },
    {
      id: "effective-goals",
      type: "course",
      field: "leadership",
      date: "2026-05",
      corporate: true,
      title: { ar: "تحديد أهداف فعالة", en: "Setting Effective Goals" }
    },
    {
      id: "supervisory-skills",
      type: "course",
      field: "leadership",
      date: "2026-05",
      corporate: true,
      title: { ar: "المهارات الإشرافية", en: "Supervisory Skills" }
    },
    {
      id: "employee-motivation",
      type: "course",
      field: "leadership",
      date: "2026-05",
      corporate: true,
      title: { ar: "مهارات تحفيز العاملين", en: "Employee Motivation Skills" }
    },
    {
      id: "problem-solving",
      type: "course",
      field: "leadership",
      date: "2026-11",
      featured: 5,
      corporate: true,
      title: { ar: "حل المشكلات واتخاذ القرارات", en: "Problem Solving and Decision Making" }
    },
    {
      id: "delegation",
      type: "course",
      field: "leadership",
      date: "2026-11",
      corporate: true,
      title: { ar: "فن التفويض", en: "The Art of Delegation" }
    },
    {
      id: "performance-reviews",
      type: "course",
      field: "leadership",
      date: "2026-11",
      corporate: true,
      title: { ar: "إجراء مراجعات أداء فعالة", en: "Conducting Effective Performance Reviews" }
    },
    {
      id: "effective-teams",
      type: "course",
      field: "leadership",
      date: "2026-11",
      corporate: true,
      title: { ar: "بناء فرق عمل فعالة", en: "Building Effective Teams" }
    },
    {
      id: "team-development",
      type: "course",
      field: "leadership",
      date: "2026-11",
      corporate: true,
      title: { ar: "مهارات تطوير فريق العمل", en: "Team Development Skills" }
    },
    {
      id: "english-levels",
      type: "course",
      field: "languages",
      date: "2013-01",
      count: 5,
      period: { ar: "آخر مستوى: 2012–2013", en: "Latest level: 2012–2013" },
      title: { ar: "برنامج اللغة الإنجليزية", en: "English Language Program" },
      issuer: { ar: "Advance Institute، صنعاء", en: "Advance Institute, Sana'a" },
      note: {
        ar: "خمسة مستويات: Basic A وBasic B وWeaving It Together 1 وLevel 1A وLevel 1B.",
        en: "Five levels: Basic A, Basic B, Weaving It Together 1, Level 1A and Level 1B."
      }
    },
    {
      id: "access-course",
      type: "course",
      field: "office",
      date: "2004-08",
      title: { ar: "دورة Microsoft Access", en: "Microsoft Access course" },
      issuer: { ar: "معهد الرسالة للكمبيوتر واللغات، صنعاء", en: "Al-Risalah Institute for Computer and Languages, Sana'a" }
    },
    {
      id: "financial-analysis",
      type: "participation",
      field: "finance",
      date: "2014-09",
      title: { ar: "الاتجاهات الحديثة في التحليل المالي", en: "Modern Trends in Financial Analysis" },
      issuer: { ar: "مركز طيبة للتنمية البشرية", en: "Taiba Center for Human Development" }
    },
    {
      id: "census-fieldwork",
      type: "participation",
      field: "statistics",
      date: "2004-12",
      title: {
        ar: "العمل الميداني للتعداد العام للسكان والمساكن والمنشآت 2004",
        en: "Field work for the 2004 General Census of Population, Housing and Establishments"
      },
      issuer: { ar: "الجهاز المركزي للإحصاء", en: "Central Statistical Organization" }
    },
    {
      id: "census-data-entry",
      type: "participation",
      field: "statistics",
      date: "2005-12",
      title: {
        ar: "الإدخال الآلي لبيانات التعداد العام 2004",
        en: "Computerized data entry for the 2004 General Census"
      },
      issuer: { ar: "الجهاز المركزي للإحصاء", en: "Central Statistical Organization" }
    }
  ],

  languages: [
    { name: { ar: "العربية", en: "Arabic" }, level: { ar: "اللغة الأم", en: "Native language" } },
    { name: { ar: "الإنجليزية", en: "English" }, level: { ar: "مستوى جيد للاستخدام المهني", en: "A good level for professional use" } }
  ],

  documents: [
    {
      file: "assets/documents/AHK_CV_AR_Updated.pdf",
      filename: "AHK_CV_AR_Updated.pdf",
      view: { ar: "عرض السيرة العربية", en: "View the Arabic CV" },
      download: { ar: "تنزيل السيرة العربية", en: "Download the Arabic CV" }
    },
    {
      file: "assets/documents/AHK_CV_EN_Updated.pdf",
      filename: "AHK_CV_EN_Updated.pdf",
      view: { ar: "عرض السيرة الإنجليزية", en: "View the English CV" },
      download: { ar: "تنزيل السيرة الإنجليزية", en: "Download the English CV" }
    }
  ],

  ecosystem: {
    headline: {
      ar: "ثلاثة مسارات، ورؤية واحدة.",
      en: "Three tracks. One vision."
    },
    vision: {
      ar: "تحويل المعرفة والتقنية إلى قيمة عملية.",
      en: "Turning knowledge and technology into practical value."
    },
    marketingNote: {
      ar: "AHK Digital Marketing Center مبادرة داخلية لتطوير المحتوى والحضور المعرفي للمسارات الثلاثة، وليست عرضاً تجارياً.",
      en: "AHK Digital Marketing Center is an internal initiative for the content and knowledge presence of the three tracks. It is not a commercial offer."
    },
    tracks: [
      {
        id: "techline",
        icon: "store",
        title: { ar: "TECHLINE YEMEN", en: "TECHLINE YEMEN" },
        summary: {
          ar: "استكشاف المنتجات التقنية. لا توجد منتجات معروضة للبيع.",
          en: "An exploration of technology products. Nothing is offered for sale."
        },
        status: { ar: "قيد التأسيس", en: "Under establishment" },
        href: "#techline"
      },
      {
        id: "services",
        icon: "services",
        title: { ar: "AHK Digital Services", en: "AHK Digital Services" },
        summary: {
          ar: "اهتمام بالأتمتة والتقارير والحلول الرقمية. قيد التجهيز، من دون عرض خدمات مدفوعة.",
          en: "An interest in automation, reports, and digital solutions. In preparation, with no paid services offered."
        },
        status: { ar: "قيد التجهيز", en: "In preparation" },
        href: "#digital-services"
      },
      {
        id: "products",
        icon: "products",
        title: { ar: "AHK Digital Products", en: "AHK Digital Products" },
        summary: {
          ar: "تطبيقات وأنظمة برمجية قيد التطوير والتحسين.",
          en: "Applications and software systems under development and refinement."
        },
        status: { ar: "محفظة قيد التطوير", en: "Portfolio in development" },
        href: "#digital-products"
      }
    ]
  },

  services: {
    areas: [
      { ar: "تقارير Excel ودعم القرار", en: "Excel reports and decision support" },
      { ar: "قراءة البيانات ومؤشراتها", en: "Reading data and its indicators" },
      { ar: "القوالب وأتمتة الإجراءات", en: "Templates and procedure automation" },
      { ar: "استخدام الذكاء الاصطناعي بمراجعة بشرية", en: "AI use with human review" }
    ]
  },

  /* معرض Excel: عطّل العرض مؤقتاً عبر galleryEnabled. أعد تفعيله بعد اعتماد المواد المرئية ونسخها إلى assets/images/portfolio/. */
  galleryEnabled: false,

  gallery: [
    {
      title: { ar: "Sales & Profitability — المبيعات والربحية", en: "Sales & Profitability" },
      summary: {
        ar: "لوحة مؤشرات تجريبية للمبيعات والتكلفة وإجمالي الربح والهامش والوحدات ببيانات اصطناعية.",
        en: "An experimental dashboard for sales, cost, gross profit, margin and units using synthetic data."
      },
      status: { ar: "نموذج تجريبي", en: "Experimental model" },
      image: "assets/images/portfolio/sales-profitability.png",
      imageAlt: {
        ar: "معاينة نموذج المبيعات والربحية ببيانات اصطناعية",
        en: "Preview of the sales and profitability model with synthetic data"
      },
      width: 1584,
      height: 824,
      url: ""
    },
    {
      title: { ar: "Inventory & Purchasing — المخزون والمشتريات", en: "Inventory & Purchasing" },
      summary: {
        ar: "لوحة مؤشرات تجريبية للمخزون وحدود إعادة الطلب وقيم المشتريات ببيانات اصطناعية.",
        en: "An experimental dashboard for inventory, reorder points and purchasing values using synthetic data."
      },
      status: { ar: "نموذج تجريبي", en: "Experimental model" },
      image: "assets/images/portfolio/inventory-purchasing.png",
      imageAlt: {
        ar: "معاينة نموذج المخزون والمشتريات ببيانات اصطناعية",
        en: "Preview of the inventory and purchasing model with synthetic data"
      },
      width: 1584,
      height: 811,
      url: ""
    },
    {
      title: { ar: "Cashflow & Expenses — التدفقات النقدية والمصروفات", en: "Cashflow & Expenses" },
      summary: {
        ar: "لوحة مؤشرات تجريبية للمقبوضات والمدفوعات وصافي التدفق والرصيد الختامي ببيانات اصطناعية.",
        en: "An experimental dashboard for receipts, payments, net flow and closing balance using synthetic data."
      },
      status: { ar: "نموذج تجريبي", en: "Experimental model" },
      image: "assets/images/portfolio/cashflow-expenses.png",
      imageAlt: {
        ar: "معاينة نموذج التدفقات النقدية والمصروفات ببيانات اصطناعية",
        en: "Preview of the cashflow and expenses model with synthetic data"
      },
      width: 1584,
      height: 848,
      url: ""
    }
  ],

  products: [
    {
      title: { ar: "AHK Personal Portfolio", en: "AHK Personal Portfolio" },
      summary: {
        ar: "الموقع المهني الذي يعرض الهوية والخبرات والمسيرة والملاحظات المعرفية.",
        en: "The professional site presenting identity, experience, the career path, and knowledge notes."
      },
      status: { ar: "منشور", en: "Published" },
      url: "https://ahk-yemen.github.io/"
    },
    {
      title: { ar: "AHK AI Subscription Manager", en: "AHK AI Subscription Manager" },
      summary: {
        ar: "تطبيق لمتابعة اشتراكات الذكاء الاصطناعي والتكاليف والتجديدات. قيد التطوير والتحسين، وغير متاح للاستخدام العام.",
        en: "An application for following AI subscriptions, costs, and renewals. Under development and refinement, and not available for public use."
      },
      status: { ar: "قيد التطوير والتحسين", en: "Under development and refinement" },
      url: ""
    },
    {
      title: { ar: "AHK AI Command Center", en: "AHK AI Command Center" },
      summary: {
        ar: "مسار برمجي قيد التطوير والتحسين. لم تُعتمد حالته التفصيلية بعد.",
        en: "A software track under development and refinement. Its detailed status has not yet been confirmed."
      },
      status: { ar: "قيد التطوير والتحسين", en: "Under development and refinement" },
      url: ""
    },
    {
      title: { ar: "AHK LaunchBench", en: "AHK LaunchBench" },
      summary: {
        ar: "مسار برمجي قيد التطوير والتحسين. لم تُعتمد حالته التفصيلية بعد.",
        en: "A software track under development and refinement. Its detailed status has not yet been confirmed."
      },
      status: { ar: "قيد التطوير والتحسين", en: "Under development and refinement" },
      url: ""
    }
  ],

  venture: {
    name: "TECHLINE YEMEN",
    status: { ar: "قيد التأسيس", en: "Under establishment" },
    slogan: {
      ar: "منتجات ذكية لحياة أكثر سهولة.",
      en: "Smart Products • Smart Living"
    },
    summary: {
        ar: "مسار قيد التأسيس لاستكشاف المنتجات التقنية والإكسسوارات والمنتجات المنزلية العملية. لا تُعرض منتجات للبيع من هذا الموقع.",
        en: "A track under establishment for exploring technology products, accessories, and practical household products. Nothing is offered for sale from this site."
    },
    notes: {
      ar: [
        "أُعدت دراسة أولية، وأُنشئت الهوية البصرية وصفحة التعريف على Facebook، ونُشر المنشور الافتتاحي.",
        "لا تُعرض منتجات للبيع عبر هذا الموقع، ولا تُذكر أسعار أو بيانات مبيعات.",
        "الهوية البصرية لهذا المسار مستقلة عن الهوية المهنية في هذا الموقع."
      ],
      en: [
        "A preliminary study has been prepared, the visual identity and the Facebook page have been created, and the opening post has been published.",
        "Nothing is offered for sale through this website, and no prices or sales figures are stated.",
        "The visual identity of this track is separate from the professional identity on this site."
      ]
    },
    logo: "assets/images/opt/techline-logo.png",
    cover: "assets/images/opt/techline-cover.jpg",
    coverAlt: {
      ar: "الغلاف التعريفي لـ TECHLINE YEMEN",
      en: "Introductory cover for TECHLINE YEMEN"
    },
    url: "https://www.facebook.com/TechlineYemen/"
  },

  articles: [
    {
      id: "excel-decision-reports",
      topic: { ar: "التقارير ودعم القرار", en: "Reports and decisions" },
      title: {
        ar: "تصميم تقارير Excel حول القرار وليس البيانات",
        en: "Design Excel reports around the decision, not the data"
      },
      reading: { ar: "قراءة في حدود 7 دقائق", en: "About 7 minutes" },
      summary: {
        ar: "التقرير المفيد يجيب عن قرار محدد. البيانات تبقى مادة العمل، والصفحة الأولى تُبنى حول السؤال والحد والاستثناء.",
        en: "A useful report answers a defined decision. Data remains the working material, and the first page is built around the question, the limit, and the exception."
      },
      date: "",
      sections: {
        ar: [
          {
            heading: "التقرير أداة قرار",
            paragraphs: [
              "كثير من ملفات Excel تكبر لأن كل حقل متاح وُضع في الصفحة نفسها. القارئ عندها يبحث عن السؤال الذي كان يفترض أن يجيب عنه التقرير.",
              "البيانات مادة لازمة، لكنها ليست المنتج. المنتج صفحة تساعد شخصاً مسؤولاً على أن يواصل، أو يتوقف، أو يراجع، أو يعيد التوزيع."
            ]
          },
          {
            heading: "ابدأ من القرار لا من الأعمدة",
            paragraphs: [
              "قبل إنشاء جدول محوري أو رسم، تُكتب جملة واحدة: ما القرار الذي ستُراجع به هذه الصفحة، وفي أي مدة.",
              "إذا احتاج الأمر إلى قرارين مختلفين، فالأوضح صفحتان أو عرضان، لا ورقة واحدة مزدحمة تحاول أن تخدم كل الأسئلة معاً."
            ],
            points: [
              "قرار متابعة: هل البند ضمن الحد المتوقع؟",
              "قرار استثناء: أي البنود خرجت عن القاعدة وتحتاج مراجعة بشرية؟",
              "قرار تجهيز: ما الذي ينقص قبل الإغلاق أو قبل الطلب التالي؟"
            ]
          },
          {
            heading: "ماذا يبقى في الصفحة الأولى",
            paragraphs: [
              "الصفحة الأولى تُقرأ في وقت قصير. يُبقى فيها ما يغيّر الاختيار، لا قائمة الحركات كاملة."
            ],
            points: [
              "جملة القرار، والفترة، ووحدة القياس",
              "مقارنة ظاهرة: الفعلي مقابل الحد، أو الفترة الحالية مقابل الفترة السابقة",
              "عدد قليل من الاستثناءات، مع سبب ظهور كل منها",
              "سطر يوضح ما الذي لا يقوله الرقم"
            ]
          },
          {
            heading: "ما يُنقل إلى الخلف",
            paragraphs: [
              "الجداول التفصيلية والقوائم الخام وقواعد البحث تبقى في أوراق لاحقة لمن يحتاج التتبع. الصفحة الأولى تحيل إليها ولا تتسع لها.",
              "يُعرَّف صف البيانات بجملة واضحة: الصف يمثل فاتورة، أو أصلاً، أو طلباً، أو يوماً. اختلاط هذه المستويات في جدول واحد يصنع مجموعاً يبدو دقيقاً وهو غير صالح للقرار.",
              "الأمثلة هنا توضيح لطريقة البناء. ليست أرقاماً تشغيلية، ولا تُنسخ من بيئة عمل."
            ]
          },
          {
            heading: "شكل يساعد على القراءة",
            points: [
              "عنوان يصف القرار، لا اسم ملف داخلي",
              "فترات ووحدات ثابتة، وتسمية ظاهرة بجانب كل رقم",
              "تمييز الاستثناء بقاعدة مكتوبة، لا بلون غير مفسّر",
              "رسم واحد فقط إذا أظهر المقارنة أسرع من الجدول",
              "هوامش وتباعد يكفيان لقراءة الصفحة الأولى على شاشة الهاتف"
            ]
          },
          {
            heading: "اختبار قبل المشاركة",
            paragraphs: [
              "يُراجع التقرير بأسئلة عملية، من دون افتراض أن القارئ يعرف مصدر كل عمود."
            ],
            points: [
              "هل يستطيع القارئ أن يذكر موضع الانتباه من دون شرح شفهي؟",
              "هل حذف الرسم يغيّر القرار؟ إن لم يغيّره فالرسم اختياري",
              "هل الفترة والوحدة وتعريف الاستثناء ظاهرة في الصفحة نفسها؟",
              "هل يمكن تتبع الرقم إلى مستوى معروف من دون وضع بيانات تشغيلية خاصة داخل ملف العرض؟"
            ]
          },
          {
            heading: "خلاصة",
            paragraphs: [
              "تقرير Excel المفيد قصير عند موضع القرار، ومرتب عند الحاجة إلى المراجعة. تُصمَّم الصفحة الأولى للاختيار، وتبقى البيانات خلفها بمستوى واحد واضح."
            ]
          }
        ],
        en: [
          {
            heading: "A report is a decision tool",
            paragraphs: [
              "Many Excel files grow because every available field is placed on the same page. The reader then has to search for the question the report was meant to answer.",
              "Data is necessary material. It is not the product. The product is a page that helps a responsible person continue, stop, review, or reallocate."
            ]
          },
          {
            heading: "Start from the decision, not the columns",
            paragraphs: [
              "Before a pivot table or a chart, write one sentence: which decision this page will be used to review, and over which period.",
              "If two different decisions are required, two pages or two views are clearer than one crowded sheet trying to serve every question."
            ],
            points: [
              "A monitoring decision: is the item within the expected limit?",
              "An exception decision: which items broke the rule and need a person to review them?",
              "A preparation decision: what is missing before closing, or before the next order?"
            ]
          },
          {
            heading: "What stays on the first page",
            paragraphs: [
              "The first page is read in a short time. Keep what changes the choice, not the full list of transactions."
            ],
            points: [
              "The decision sentence, the period, and the unit of measure",
              "A visible comparison: actual against the limit, or the current period against the previous one",
              "A small number of exceptions, each with the reason it appears",
              "One line on what the figure does not say"
            ]
          },
          {
            heading: "What moves behind the first page",
            paragraphs: [
              "Detail tables, raw lists, and lookup rules stay on later sheets for anyone who needs to trace a figure. The first page points to them. It does not try to hold them.",
              "Define the row in one plain sentence: a row is an invoice, an asset, a request, or a day. Mixing those levels in one table creates a total that looks precise and is unfit for the decision.",
              "The examples here illustrate a way of building a page. They are not operating figures, and they are not copied from a workplace."
            ]
          },
          {
            heading: "A form that is easier to read",
            points: [
              "A title that names the decision, not an internal file name",
              "Stable periods and units, with a label next to every figure",
              "Exceptions marked by a written rule, not by an unexplained color",
              "One chart only when it shows the comparison faster than the table",
              "Margins and spacing that still let the first page be read on a phone"
            ]
          },
          {
            heading: "A check before sharing",
            paragraphs: [
              "Review the report with practical questions. Do not assume the reader knows the source of every column."
            ],
            points: [
              "Can the reader name the point of attention without a spoken explanation?",
              "Does removing the chart change the decision? If it does not, the chart is optional",
              "Are the period, the unit, and the definition of an exception visible on the same page?",
              "Can the figure be traced to a known level without placing private operating data in the presentation file?"
            ]
          },
          {
            heading: "In short",
            paragraphs: [
              "A useful Excel report is short at the point of decision and orderly when someone needs to review it. Design the first page for the choice, and keep the data behind it at one clear level."
            ]
          }
        ]
      }
    },
    {
      id: "templates-and-automation",
      topic: { ar: "الإجراءات والأتمتة", en: "Procedures and automation" },
      title: {
        ar: "تحويل المهام المتكررة إلى قوالب وأتمتة",
        en: "Turn repeated tasks into templates and automation"
      },
      reading: { ar: "قراءة في حدود 7 دقائق", en: "About 7 minutes" },
      summary: {
        ar: "الأتمتة تثبّت إجراءً واضحاً. القالب يسبق الأداة، والحكم البشري يبقى حيث لا تكفي القاعدة المكتوبة.",
        en: "Automation fixes a clear procedure. The template comes before the tool, and human judgment stays where a written rule is not enough."
      },
      date: "",
      sections: {
        ar: [
          {
            heading: "التكرار إشارة إلى إجراء غير مثبّت",
            paragraphs: [
              "إعادة تسمية الملف كل شهر، ونسخ الفحص نفسه، وإعادة كتابة الرسالة نفسها، علامات على أن الخطوات تعيش في الذاكرة لا في إجراء.",
              "قبل اختيار أي أداة، تُسمّى المهمة: ما الذي يطلقها، وما المدخل، وما المخرج، وأي حالة تبقى بيد شخص."
            ]
          },
          {
            heading: "القالب قبل الأتمتة",
            paragraphs: [
              "القالب يثبت الشكل: العنوان، والوحدة، وقائمة الفحص، وموضع القرار، واسم الملف. الأتمتة بعد ذلك تعيد إجراءً استقر، ولا تخترع معنى المهمة.",
              "أتمتة مهمة غامضة تكرر الالتباس بسرعة أكبر. الأداة لا تعوّض جملة لم تُكتب بعد."
            ]
          },
          {
            heading: "ماذا يُثبَّت داخل القالب",
            points: [
              "غرض الملف في سطر واحد",
              "المدخلات المطلوبة ومستوى الصف: فاتورة، أو أصل، أو طلب، أو يوم",
              "موضع للاستثناء حين لا تنطبق القاعدة",
              "مخرج يستطيع الشخص التالي استخدامه من دون إعادة بناء الملف",
              "خانة لملاحظة التغيير، من دون حفظ سجلات تشغيلية خاصة داخل القالب الفارغ"
            ]
          },
          {
            heading: "أين تبدأ الأتمتة بأمان",
            paragraphs: [
              "البداية المناسبة خطوة متكررة، قاعدتها ظاهرة، ويمكن التراجع عن نتيجتها."
            ],
            points: [
              "تسمية الملفات بتاريخ ونوع واضحين",
              "نسخ ورقة نظيفة من القالب المعتمد",
              "تنسيق جدول قياسي والتحقق من الحقول الإلزامية",
              "تذكير بموعد مراجعة، لا اتخاذ القرار نيابة عن المراجع"
            ],
            closing: [
              "خطوات التقدير تبقى يدوية: الاعتماد، والمبلغ غير المعتاد، والدليل الناقص، والحالة التي لا تغطيها القاعدة المكتوبة.",
              "إذا احتاج الفريق أن يثق بالنتيجة، فالقاعدة الظاهرة أولى من إجراء مخفي لا يستطيع أحد شرحه."
            ]
          },
          {
            heading: "حوكمة خفيفة",
            points: [
              "قالب حالي واحد، والنسخ الأقدم تُحفظ باسم يتضمن التاريخ",
              "لا تُوضع مستخرجات تشغيلية حية داخل قالب فارغ مشترك",
              "الاختبار على نسخة وعلى عينة صغيرة قبل تعميم القاعدة",
              "إذا لم تُشرح القاعدة بجملة واحدة، فهي ليست جاهزة للتكرار"
            ]
          },
          {
            heading: "مقياس الفائدة",
            paragraphs: [
              "الفائدة تُرى في نقص إعادة العمل، ونقص الحقول الناقصة، وقصر المسافة بين المدخل وصفحة القرار.",
              "عدد الأدوات أو وحدات الماكرو ليس مقياساً. الأتمتة المفيدة تُبقي الحكم حيث يلزم، وتزيل النسخ اليدوي حيث القاعدة ثابتة."
            ]
          }
        ],
        en: [
          {
            heading: "Repetition is a sign of an unfixed procedure",
            paragraphs: [
              "Renaming the file every month, copying the same check, and rewriting the same message are signs that the steps live in memory rather than in a procedure.",
              "Before choosing a tool, name the task: what triggers it, what the input is, what the output is, and which case still belongs to a person."
            ]
          },
          {
            heading: "The template comes before automation",
            paragraphs: [
              "A template fixes the form: the title, the unit, the checklist, the place of the decision, and the file name. Automation then repeats a procedure that has settled. It does not invent the meaning of the task.",
              "Automating a vague task repeats the confusion faster. A tool does not replace a sentence that has not been written."
            ]
          },
          {
            heading: "What the template should fix",
            points: [
              "The purpose of the file in one line",
              "The required inputs and the level of a row: an invoice, an asset, a request, or a day",
              "A place for the exception when the rule does not apply",
              "An output the next person can use without rebuilding the file",
              "A place for a change note, without storing private operating records inside the blank template"
            ]
          },
          {
            heading: "Where automation can start safely",
            paragraphs: [
              "A sound starting step is repeated, its rule is visible, and its result can be undone."
            ],
            points: [
              "File names with a clear date and type",
              "A clean sheet copied from the current template",
              "A standard table layout and a check for required fields",
              "A reminder of a review date, not a decision made in place of the reviewer"
            ],
            closing: [
              "Judgment stays manual: approval, an unusual amount, incomplete evidence, and any case the written rule does not cover.",
              "When people need to trust the result, a visible rule comes before a hidden procedure that nobody can explain."
            ]
          },
          {
            heading: "Light control",
            points: [
              "One current template, with older copies kept under a name that includes the date",
              "No live operating extracts inside a shared blank template",
              "A test on a copy and on a small sample before the rule is reused widely",
              "If the rule cannot be explained in one sentence, it is not ready to be repeated"
            ]
          },
          {
            heading: "How to judge the benefit",
            paragraphs: [
              "The benefit shows up as less rework, fewer missing fields, and a shorter path from the input to the decision page.",
              "The number of tools or macros is not the measure. Useful automation keeps judgment where it is needed and removes manual copying where the rule is stable."
            ]
          }
        ]
      }
    },
    {
      id: "ai-tools-and-value",
      topic: { ar: "المعرفة التقنية", en: "Technical knowledge" },
      title: {
        ar: "من استخدام أدوات الذكاء الاصطناعي إلى نتيجة يمكن مراجعتها",
        en: "From using AI tools to a result that can be reviewed"
      },
      reading: { ar: "قراءة في حدود 4 دقائق", en: "About 4 minutes" },
      summary: {
        ar: "قيمة الأداة تظهر في مسألة محددة وناتج يمكن فحصه، لا في عدد الأدوات ولا في سرعة الكتابة وحدها.",
        en: "The value of a tool shows up in a defined question and a result that can be checked, not in the number of tools or in speed of writing alone."
      },
      date: "",
      sections: {
        ar: [
          {
            heading: "الأداة ليست النتيجة",
            paragraphs: [
              "كثرة الأدوات لا تعني أن العمل أصبح أوضح. القيمة تظهر حين تُعرَّف المسألة، وتُختار وسيلة مناسبة، ثم يُراجع الناتج قبل استخدامه."
            ]
          },
          {
            heading: "مسار قصير للمراجعة",
            points: [
              "صياغة المسألة في جملة، مع تحديد ما الذي يُعدّ ناتجاً مقبولاً",
              "حصر المدخلات المسموح باستخدامها، وإبعاد البيانات الخاصة والحساسة عن التجارب العامة",
              "مراجعة الناتج: هل أجاب عن المسألة، وهل فيه ادعاء بلا سند",
              "الإبقاء على الخطوة البشرية في التحرير والاعتماد والحكم"
            ]
          },
          {
            heading: "أين يفيد وأين يتوقف",
            paragraphs: [
              "الصياغة، وتلخيص مادة معدة للقراءة، واقتراح هيكل قائمة فحص، ومراجعة اتساق نص، مجالات مناسبة للتجربة.",
              "القرار المهني، والرقم الذي لا يملك مصدراً، والإجراء الذي لا يمكن شرحه، تبقى خارج التشغيل التلقائي."
            ]
          },
          {
            heading: "خلاصة",
            paragraphs: [
              "الاستخدام الرصين يبدأ من المسألة لا من الأداة، وينتهي بأثر يمكن شرحه. ما لا يمكن مراجعته لا يُعتمد لمجرد أنه كُتب بسرعة."
            ]
          }
        ],
        en: [
          {
            heading: "The tool is not the result",
            paragraphs: [
              "A larger set of tools does not mean the work has become clearer. Value appears when the question is defined, a suitable means is chosen, and the output is reviewed before it is used."
            ]
          },
          {
            heading: "A short path of review",
            points: [
              "State the question in one sentence, including what counts as an acceptable result",
              "Limit the inputs that may be used, and keep private or sensitive data out of general trials",
              "Review the output: did it answer the question, and does it contain a claim without support",
              "Keep a human step for editing, acceptance, and judgment"
            ]
          },
          {
            heading: "Where it helps and where it stops",
            paragraphs: [
              "Drafting, summarizing material already prepared for reading, suggesting the structure of a checklist, and checking whether a text is consistent are suitable places to experiment.",
              "A professional decision, a figure with no source, and a procedure that cannot be explained stay outside automatic execution."
            ]
          },
          {
            heading: "In short",
            paragraphs: [
              "Careful use starts from the question, not from the tool, and ends with an effect that can be explained. What cannot be reviewed is not adopted merely because it was written quickly."
            ]
          }
        ]
      }
    }
  ],

  ui: {
    ar: {
      meta: {
        title: "عبدالناصر حسين حميد الخراشي | مدير الشؤون الإدارية",
        description: "الموقع الشخصي لعبدالناصر حسين حميد الخراشي، مدير الشؤون الإدارية لدى شركة ناتكو الاستهلاكية، إحدى شركات مجموعة هائل سعيد أنعم. مسيرة مهنية منذ أبريل 2008، أكثر من 18 عاماً. الموقع لا يمثل الشركة أو المجموعة رسمياً."
      },
      skip: "تخطي إلى المحتوى",
      nav: {
        label: "أقسام الموقع",
        home: "الرئيسية",
        about: "نبذة",
        ecosystem: "المنظومة",
        services: "الخدمات",
        products: "المنتجات",
        store: "TECHLINE",
        writing: "المعرفة",
        career: "المسيرة",
        contact: "التواصل"
      },
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
      langGroup: "اختيار اللغة",
      themeToDark: "تفعيل الوضع الداكن",
      themeToLight: "تفعيل الوضع الفاتح",
      external: "يفتح في تبويب جديد",
      hero: { kicker: "AHK" },
      cta: { career: "المسيرة المهنية", ecosystem: "المنظومة", contact: "التواصل", cv: "السيرة الذاتية" },
      about: { kicker: "نبذة", title: "النبذة المهنية" },
      experience: {
        kicker: "الخبرات",
        title: "مجالات الخبرة والكفاءات",
        lead: "الخبرات المهنية مفصولة عن الاهتمامات قيد التطوير وعن مجالات الاستكشاف."
      },
      career: {
        kicker: "المسيرة",
        title: "المسيرة المهنية",
        lead: "المناصب بالترتيب من الحالي إلى الأقدم. المناصب السابقة ليست وظائف حالية، ولا تُعرض تواريخ غير مؤكدة."
      },
      highlights: {
        kicker: "خبرات سابقة",
        title: "أبرز المشاريع والخبرات المهنية السابقة",
        lead: "خبرات مهنية سابقة موصوفة بصورة عامة. دون بيانات مؤسسية أو صور داخلية أو روابط أنظمة."
      },
      education: {
        kicker: "التعليم",
        title: "التعليم والشهادات",
        lead: "مؤهل أكاديمي ودورات تدريبية وشهادات مشاركة في بطاقات نصية، دون نشر الوثائق الأصلية. الدورات التدريبية لا تُعرض كاعتمادات مهنية دولية.",
        languages: "اللغات"
      },
      credentials: {
        featured: "مؤهلات وشهادات مختارة",
        openAll: "عرض جميع المؤهلات والشهادات",
        summary: "عدد البطاقات: {cards} · عدد الشهادات: {certs}",
        dialogTitle: "جميع المؤهلات والشهادات",
        dialogNote: "بطاقات نصية فقط، دون الوثائق الأصلية أو البيانات الشخصية أو أرقام الشهادات. الدورات التدريبية ليست اعتمادات مهنية دولية.",
        close: "إغلاق",
        filterType: "النوع",
        filterField: "المجال",
        filterYear: "السنة",
        all: "الكل",
        reset: "إعادة الضبط",
        showing: "المعروض: {shown} من {total}",
        empty: "لا توجد نتائج مطابقة للمرشحات المختارة.",
        verify: "رابط تحقق عام",
        corporate: "برنامج تدريب مؤسسي",
        levels: "{n} مستويات مجمّعة",
        priorTitle: "خبرات تدريبية سابقة",
        priorNote: "تُذكر كخبرات تدريبية سابقة، ولا تُعرض ضمن الشهادات الموثقة.",
        groups: {
          qualifications: "المؤهلات",
          development: "التطوير المهني",
          participation: "المشاركات السابقة"
        },
        types: {
          academic: "مؤهل أكاديمي",
          program: "برنامج تأهيلي",
          course: "دورة تدريبية",
          participation: "شهادة مشاركة"
        },
        fields: {
          finance: "المحاسبة والمالية",
          leadership: "القيادة والإدارة",
          projects: "المشاريع والابتكار",
          tech: "التقنية والأمن الرقمي",
          office: "التطبيقات المكتبية",
          languages: "اللغات",
          workplace: "بيئة العمل والسلوك المهني",
          statistics: "الإحصاء والبيانات",
          career: "التأهيل لسوق العمل"
        }
      },
      cv: { title: "السيرة الذاتية" },
      ecosystem: {
        kicker: "المنظومة",
        headline: "ثلاثة مسارات، ورؤية واحدة.",
        vision: "تحويل المعرفة والتقنية إلى قيمة عملية.",
        open: "عرض المسار"
      },
      services: {
        kicker: "المسار الثاني",
        lead: "مجالات اهتمام مهني قيد التجهيز: التقارير، والأتمتة، والحلول الرقمية. لا تُقدَّم كخدمات مدفوعة، ولا تُذكر تراخيص غير مؤكدة."
      },
      products: {
        kicker: "المسار الثالث",
        lead: "تطبيقات وأنظمة برمجية قيد التطوير والتحسين.",
        visit: "عرض الصفحة"
      },
      gallery: {
        title: "نماذج Excel تجريبية",
        lead: "اضغط على الصورة لتكبير المعاينة. لا تتوفر مصنفات Excel للتنزيل من هذا الموقع.",
        notice: "نموذج تجريبي باستخدام بيانات اصطناعية لأغراض عرض القدرات الفنية، وليس بيانات عميل أو جهة عمل.",
        zoom: "تكبير المعاينة",
        close: "إغلاق"
      },
      venture: {
        kicker: "قيد التأسيس",
        visit: "زيارة الصفحة"
      },
      writing: {
        kicker: "المعرفة",
        title: "مقالات وملاحظات معرفية",
        lead: "قراءة مهنية بالعربية والإنجليزية حول القرار والتقارير والأتمتة. الملاحظات للمعرفة، وليست عروضاً تجارية.",
        read: "اقرأ المقال",
        hide: "إخفاء النص"
      },
      contact: {
        kicker: "التواصل",
        title: "التواصل والحسابات",
        lead: "الحسابات الرسمية المعتمدة.",
        email: "البريد الإلكتروني",
        phone: "الهاتف",
        whatsapp: "واتساب",
        location: "الموقع"
      },
      footer: {
        note: "موقع شخصي مستقل بالهوية AHK، ولا يمثل شركة ناتكو الاستهلاكية أو مجموعة هائل سعيد أنعم تمثيلاً رسمياً. TECHLINE YEMEN مسار قيد التأسيس وهويته البصرية مستقلة. AHK Digital Marketing Center مبادرة داخلية للمحتوى، وليست عرضاً تجارياً.",
        rights: "جميع الحقوق محفوظة.",
        top: "العودة إلى الأعلى",
        social: "الحسابات الاجتماعية"
      }
    },
    en: {
      meta: {
        title: "Abdulnaser Hussein Hameed Alkhorashi | Administrative Affairs Manager",
        description: "Personal site of Abdulnaser Hussein Hameed Alkhorashi, Administrative Affairs Manager at NATCO Consumables Company, a member of Hayel Saeed Anam Group. A professional path since April 2008, more than 18 years. The site does not officially represent the company or the group."
      },
      skip: "Skip to content",
      nav: {
        label: "Site sections",
        home: "Home",
        about: "About",
        ecosystem: "Ecosystem",
        services: "Services",
        products: "Products",
        store: "TECHLINE",
        writing: "Knowledge",
        career: "Career",
        contact: "Contact"
      },
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langGroup: "Choose language",
      themeToDark: "Switch to dark mode",
      themeToLight: "Switch to light mode",
      external: "Opens in a new tab",
      hero: { kicker: "AHK" },
      cta: { career: "Professional path", ecosystem: "Ecosystem", contact: "Contact", cv: "Curriculum vitae" },
      about: { kicker: "Profile", title: "Professional profile" },
      experience: {
        kicker: "Expertise",
        title: "Areas of experience and capability",
        lead: "Professional experience is kept apart from interests under development and from areas still being explored."
      },
      career: {
        kicker: "Career",
        title: "Professional path",
        lead: "Roles are listed from the current one to the earliest. Previous roles are not current jobs, and unconfirmed dates are not shown."
      },
      highlights: {
        kicker: "Earlier work",
        title: "Selected earlier projects and professional experience",
        lead: "Earlier professional experience, described in general terms. No institutional data, internal images, or system links."
      },
      education: {
        kicker: "Education",
        title: "Education and certificates",
        lead: "An academic qualification, training courses and participation certificates, shown as text cards without the original documents. Training courses are not presented as international professional accreditations.",
        languages: "Languages"
      },
      credentials: {
        featured: "Selected qualifications and certificates",
        openAll: "View all qualifications and certificates",
        summary: "Cards: {cards} · Certificates: {certs}",
        dialogTitle: "All qualifications and certificates",
        dialogNote: "Text cards only, without original documents, personal data or certificate numbers. Training courses are not international professional accreditations.",
        close: "Close",
        filterType: "Type",
        filterField: "Field",
        filterYear: "Year",
        all: "All",
        reset: "Reset",
        showing: "Showing {shown} of {total}",
        empty: "No results match the selected filters.",
        verify: "Public verification link",
        corporate: "Corporate training program",
        levels: "{n} levels grouped",
        priorTitle: "Earlier training experience",
        priorNote: "Listed as earlier training experience, not among the documented certificates.",
        groups: {
          qualifications: "Qualifications",
          development: "Professional development",
          participation: "Earlier participation"
        },
        types: {
          academic: "Academic qualification",
          program: "Qualifying program",
          course: "Training course",
          participation: "Participation certificate"
        },
        fields: {
          finance: "Accounting and finance",
          leadership: "Leadership and management",
          projects: "Projects and innovation",
          tech: "Technology and digital security",
          office: "Office applications",
          languages: "Languages",
          workplace: "Workplace and professional conduct",
          statistics: "Statistics and data",
          career: "Labor-market readiness"
        }
      },
      cv: { title: "Curriculum vitae" },
      ecosystem: {
        kicker: "Ecosystem",
        headline: "Three tracks. One vision.",
        vision: "Turning knowledge and technology into practical value.",
        open: "View track"
      },
      services: {
        kicker: "Second track",
        lead: "Professional interests in preparation: reports, automation, and digital solutions. They are not offered as paid services, and unconfirmed licenses are not stated."
      },
      products: {
        kicker: "Third track",
        lead: "Applications and software systems under development and refinement.",
        visit: "Open the page"
      },
      gallery: {
        title: "Experimental Excel models",
        lead: "Select an image to enlarge the preview. Excel workbooks are not available for download from this site.",
        notice: "An experimental model using synthetic data to demonstrate technical capabilities. It is not client or employer data.",
        zoom: "Enlarge preview",
        close: "Close"
      },
      venture: {
        kicker: "Under establishment",
        visit: "Visit the page"
      },
      writing: {
        kicker: "Knowledge",
        title: "Knowledge articles and notes",
        lead: "Professional reading in Arabic and English on decisions, reports, and automation. The notes are for knowledge. They are not commercial offers.",
        read: "Read the article",
        hide: "Hide the text"
      },
      contact: {
        kicker: "Contact",
        title: "Contact and accounts",
        lead: "Confirmed official accounts.",
        email: "Email",
        phone: "Phone",
        whatsapp: "WhatsApp",
        location: "Location"
      },
      footer: {
        note: "An independent personal site under the AHK identity. It does not officially represent NATCO Consumables Company or Hayel Saeed Anam Group. TECHLINE YEMEN is a track under establishment, with its own visual identity. AHK Digital Marketing Center is an internal content initiative, not a commercial offer.",
        rights: "All rights reserved.",
        top: "Back to top",
        social: "Social accounts"
      }
    }
  }
};
