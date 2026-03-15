"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useTilt } from "@/hooks/useTilt";

const brandingProjects = [
  {
    id: "1",
    logo: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=200&h=120&fit=crop",
    mockup: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=600&h=400&fit=crop",
    title: "شعار لشركة عقارات",
    description: "هوية بصرية لعقار فاخر تجمع بين الأناقة والثقة.",
  },
  {
    id: "2",
    logo: "https://images.unsplash.com/photo-1634942537034-2531766767d1?w=200&h=120&fit=crop",
    mockup: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop",
    title: "هوية مركز طبي",
    description: "شعار وأدلة هوية تعكس الاحترافية والرعاية.",
  },
  {
    id: "3",
    logo: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead?w=200&h=120&fit=crop",
    mockup: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=600&h=400&fit=crop",
    title: "علامة تجارية لمقهى",
    description: "هوية دافئة تعكس تجربة المكان والقهوة.",
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.18, delayChildren: 0.1 },
  },
};

const cardItem = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0 },
};

function BrandingCard({
  project,
}: {
  project: (typeof brandingProjects)[0];
}) {
  const { ref, transform, handleMouseMove, handleMouseLeave } = useTilt();

  return (
    <motion.article
      variants={cardItem}
      className="group relative"
    >
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform,
          transformStyle: "preserve-3d",
          transition: "transform 0.15s ease-out",
        }}
        className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/60 shadow-xl"
      >
        <div className="aspect-[4/3] relative">
          <Image
            src={project.mockup}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute top-4 left-4 w-20 h-12 sm:w-24 sm:h-14 rounded-lg overflow-hidden border border-white/20 shadow-lg bg-white/10 backdrop-blur-sm relative">
            <Image
              src={project.logo}
              alt="Logo"
              fill
              sizes="96px"
              className="object-contain p-1"
            />
          </div>
          {/* Purple overlay on hover */}
          <div className="absolute inset-0 bg-purple/0 group-hover:bg-purple/80 transition-colors duration-300 flex items-end">
            <div className="w-full p-5 sm:p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
              <h3 className="font-semibold text-white text-lg mb-1">
                {project.title}
              </h3>
              <p className="text-white/90 text-sm leading-relaxed">
                {project.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function BrandingDesign() {
  return (
    <section
      id="branding"
      className="px-6 sm:px-10 lg:px-20 py-20 sm:py-28 border-t border-white/10"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
        >
          تصميم الهويات البصرية
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
          className="text-white/70 text-lg mb-12 max-w-2xl"
        >
          شعارات وتطبيقات هوية بصرية تحكي قصة العلامة.
        </motion.p>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {brandingProjects.map((project) => (
            <BrandingCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
