"use client";

import SectionMarquee, { type WorkItem } from "@/components/SectionMarquee";

const socialMediaWork: WorkItem[] = [
  { id: "sm1", image: "/social/1.png", title: "يوم المرأة العالمي - Diva Center" },
  { id: "sm2", image: "/social/2.png", title: "ليش نستخدم الفلر - Diva Center" },
  { id: "sm3", image: "/social/3.png", title: "قص الجفن - Diva Center" },
  { id: "sm4", image: "/social/4.png", title: "رمضان كريم - مجموعة العبد" },
  { id: "sm5", image: "/social/5.png", title: "مشروعك يحتاج إدارة - Al-Abed Agency" },
  { id: "sm6", image: "/social/6.png", title: "عيد مبارك" },
  { id: "sm7", image: "/social/7.png", title: "موقع سريع - Al-Abed Agency" },
  { id: "sm8", image: "/social/8.png", title: "بيت حديث للبيع - مجموعة العبد" },
];

const brandingWork: WorkItem[] = [
  { id: "br1", image: "/branding/1.png", title: "Logo Spacing & Typography - Al-Abed Agency" },
  { id: "br2", image: "/branding/2.png", title: "هوية بصرية - MOOD Center" },
  { id: "br3", image: "/branding/3.png", title: "ألوان الشعار وتكوينه - ANZU" },
  { id: "br4", image: "/branding/4.png", title: "حزمة هوية - Diva Beauty Center" },
  { id: "br5", image: "/branding/5.png", title: "الطباعة والألوان - MOOD Center" },
  { id: "br6", image: "/branding/6.png", title: "تصميم موقع - ANZU" },
  { id: "br7", image: "/branding/7.png", title: "كروت وعبوة - Diva Beauty Center" },
  { id: "br8", image: "/branding/8.png", title: "قرطاسية شركات - Al-Abed Agency" },
];

const printWork: WorkItem[] = [
  { id: "pr1", image: "/print/1.png", title: "قرطاسية وتقارير - Al-Abed Agency" },
  { id: "pr2", image: "/print/2.png", title: "كروت وأكياس - Al-Abed Agency" },
  { id: "pr3", image: "/print/3.png", title: "هوية مطبوعة - ANZU" },
  { id: "pr4", image: "/print/4.png", title: "قرطاسية ومستلزمات - Diva Beauty Center" },
  { id: "pr5", image: "/print/5.png", title: "مجلد وورق رسمي - MOOD Center" },
  { id: "pr6", image: "/print/6.png", title: "أكياس تسوق - MOOD Center" },
  { id: "pr7", image: "/print/7.png", title: "كروت وأكياس - ANZU للتصميم الداخلي" },
  { id: "pr8", image: "/print/8.png", title: "تيشيرتات وأكياس - MOOD Center" },
  { id: "pr9", image: "/print/9.png", title: "زي عمل - Diva Beauty Center" },
];

export default function WorkSections() {
  return (
    <div className="py-8 sm:py-12">
      <SectionMarquee
        title="تصاميم السوشال ميديا"
        items={socialMediaWork}
        ariaLabel="معرض تصاميم السوشال ميديا"
      />
      <SectionMarquee
        title="تصاميم الهويات البصرية"
        items={brandingWork}
        ariaLabel="معرض تصاميم الهويات البصرية"
        direction="ltr"
      />
      <SectionMarquee
        title="تصاميم المطبوعات"
        items={printWork}
        ariaLabel="معرض تصاميم المطبوعات"
      />
    </div>
  );
}
