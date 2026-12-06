import { TimelineItem } from './TimelineItem';

const PathData = [
    {
        title: "Ingeniería en Sistemas Computacionales",
        date: "2023 - Presente",
        entity: "Instituto Tecnológico de Morelia",
        description: "Formación superior con enfoque en desarrollo de software, estructuras de datos y lógica algorítmica."
    },
    {
        title: "Instructor Técnico de Python",
        date: "2025",
        entity: "Instituto Tecnológico de Morelia",
        description: "Co-autor e instructor de un curso intensivo orientado a estudiantes de Ingeniería. Diseño del plan de estudios enfocado en sintaxis y resolución algorítmica de problemas."
    },
    {
        title: "Programador Competitivo",
        date: "2024 - Presente",
        entity: "Capítulo de Algoritmia y Programación Competitiva ITM",
        description: "Participación activa en competiciones, especializándome en C++ para la resolución de problemas de lógica bajo alta presión."
    },
    {
        title: "Representante en Prototipos Tecnológicos",
        date: "2022 - 2023",
        entity: "CETIS N° 120",
        description: "Seleccionado como representante a nivel nacional en la categoría de Desarrollo de Software de Aprendizaje. Logré la exención de prácticas por excelencia técnica."
    }
];

export const Experience = () => {
    return (
        <section id='experience' className='min-h-dvh w-full max-w-7xl mx-auto px-6 md:px-12 py-24'>
            <div className='flex flex-col gap-4 mb-16'>
                <div className='flex items-center gap-4'>
                    <div className='h-px w-10 bg-indigo-500'></div>
                    <span className='uppercase text-indigo-400 font-mono text-sm tracking-widest'>
                        Trayectoria
                    </span>
                </div>
                <h2 className='text-4xl md:text-5xl font-display font-bold text-slate-50'>
                    Experiencia & Educación
                </h2>
            </div>

            <div className='ml-4 md:ml-8'>
                {
                    PathData.map((item, index) => (
                        <TimelineItem
                            key={index}
                            title={item.title}
                            date={item.date}
                            entity={item.entity}
                            description={item.description}
                            isFirst={index === 0}
                            isLast={index === PathData.length - 1}
                        />
                    ))
                }
            </div>
        </section>
    );
};