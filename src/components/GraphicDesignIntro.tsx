"use client";

import { motion } from "framer-motion";

const list = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
};

export default function GraphicDesignIntro() {
  return (
    <section className="px-6 sm:px-10 lg:px-20 py-16 sm:py-24 border-t border-white/10">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          variants={list}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="space-y-6"
        >
          <motion.p
            variants={item}
            className="text-xl sm:text-2xl text-white/90 leading-relaxed"
          >
            أنا لا أصمم مجرد صور، أنا أبني الهوية البصرية التي تحكي قصة مشروعك.
          </motion.p>
          <motion.p variants={item} className="text-white/75 leading-relaxed">
            من خلال دمج الفن مع الاستراتيجية، أقدم حلولاً بصرية تشمل:
          </motion.p>
          <ul className="text-right space-y-3 text-white/80 list-none">
            <motion.li variants={item} className="flex items-center justify-center gap-2">
              <span className="text-purple">—</span>
              تصميم شعارات فريدة (Logos) تعبر عن قيمك.
            </motion.li>
            <motion.li variants={item} className="flex items-center justify-center gap-2">
              <span className="text-purple">—</span>
              بناء أدلة الهوية البصرية المتكاملة (Brand Guidelines).
            </motion.li>
            <motion.li variants={item} className="flex items-center justify-center gap-2">
              <span className="text-purple">—</span>
              صناعة محتوى بصري للسوشل ميديا يجذب الانتباه ويزيد التفاعل.
            </motion.li>
            <motion.li variants={item} className="flex items-center justify-center gap-2">
              <span className="text-purple">—</span>
              تصميم مطبوعات إبداعية تترك انطباعاً دائماً لدى عملائك.
            </motion.li>
          </ul>
          <motion.p variants={item} className="text-lg text-purple/90 pt-2">
            هدفي هو تحويل رؤيتك إلى واقع بصري يبهر الجمهور ويحقق الأثر المطلوب.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
