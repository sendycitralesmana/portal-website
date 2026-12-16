'use client';

import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Autoplay from 'embla-carousel-autoplay';
import * as React from 'react';

interface Layanan {
    id: number;
    judul: string;
    deskripsi: string | null;
    link: string;
    gambar: string | null;
}

export default function LayananSection({
    layanans,
}: {
    layanans: Layanan[];
}) {
    const autoplay = React.useRef(
        Autoplay({
            delay: 6000,
            stopOnInteraction: false,
            stopOnMouseEnter: true,
        }),
    );

    const Card = ({ item }: { item: Layanan }) => (
        <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-background relative flex h-full flex-col overflow-hidden rounded-xl shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:ring-2 focus:ring-amber-400 focus:outline-none"
        >
            {/* Image */}
            <div className="bg-background relative flex aspect-[4/3] items-center justify-center overflow-hidden px-2 py-2">
                <img
                    src={item.gambar ?? '/images/logo-baru.png'}
                    alt={item.judul}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            {/* Content */}
            <div className="bg-muted/70 flex flex-1 flex-col px-2.5 py-2.5 text-center">
                <p className="text-foreground text-xs font-semibold sm:text-sm md:text-base">
                    {item.judul}
                </p>

                <p className="text-muted-foreground mt-1 line-clamp-2 text-[11px] leading-relaxed sm:text-xs lg:text-sm">
                    {item.deskripsi}
                </p>
            </div>

            {/* Hover Indicator */}
            <div className="absolute inset-0 rounded-xl border-2 border-transparent transition-all duration-300 group-hover:border-amber-400" />
        </a>
    );

    return (
        <section id="tautan" className="w-full px-4 py-10 md:py-12 xl:px-20">
            <div className="container mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <p className="text-lg font-bold md:text-xl lg:text-2xl">
                        Tautan Pintas Layanan
                    </p>

                    <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-amber-700 to-amber-400" />
                </div>

                {/* MOBILE CAROUSEL */}
                <div className="bg-background rounded-2xl p-3 shadow-md sm:hidden">
                    <Carousel
                        plugins={[autoplay.current]}
                        opts={{
                            loop: true,
                            align: 'start',
                        }}
                        className="relative w-full px-7"
                    >
                        <CarouselContent className="py-1">
                            {layanans.map((item) => (
                                <CarouselItem key={item.id} className="basis-[80%]">
                                    <Card item={item} />
                                </CarouselItem>
                            ))}
                        </CarouselContent>

                        <CarouselPrevious className="absolute top-1/2 left-0 -translate-y-1/2" />
                        <CarouselNext className="absolute top-1/2 right-0 -translate-y-1/2" />
                    </Carousel>
                </div>

                {/* DESKTOP GRID */}
                <div className="hidden grid-cols-[repeat(auto-fit,minmax(160px,1fr))] gap-4 sm:grid">
                    {layanans.map((item) => (
                        <Card key={item.id} item={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

// 'use client';

// import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
// import Autoplay from 'embla-carousel-autoplay';
// import * as React from 'react';

// interface Layanan {
//     id: number;
//     judul: string;
//     deskripsi: string | null;
//     link: string;
//     gambar: string | null;
// }

// export default function LayananSection({
//     layanans,
// }: {
//     layanans: Layanan[];
// }) {
//     const autoplay = React.useRef(
//         Autoplay({
//             delay: 6000,
//             stopOnInteraction: false,
//             stopOnMouseEnter: true,
//         }),
//     );

//     const Card = ({ item }: { item: Layanan  }) => (
//         <a
//             href={item.link}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus:ring-2 focus:ring-amber-400 focus:outline-none"
//         >
//             {/* Image */}
//             <div className="relative flex aspect-[4/3] items-center justify-center py-1">
//                 <img
//                     src={item.gambar ?? '/images/logo-baru.png'}
//                     alt={item.judul}
//                     className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
//                 />
//             </div>

//             {/* Content */}
//             <div className="border-t border-gray-100 bg-gray-50 px-3 py-3 text-center">
//                 <p className="text-sm font-semibold text-gray-800 md:text-base">{item.judul}</p>

//                 <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-gray-700 lg:text-sm">{item.deskripsi}</p>
//             </div>

//             {/* Hover Indicator */}
//             <div className="absolute inset-0 rounded-xl border-2 border-transparent transition-all duration-300 group-hover:border-amber-400" />
//         </a>
//     );

//     return (
//         <section id="tautan" className="w-full px-4 py-10 md:py-12 xl:px-20">
//             <div className="container mx-auto">
//                 {/* Header */}
//                 <div className="mb-6">
//                     <p className="text-lg font-bold md:text-xl lg:text-2xl">Tautan Pintas Layanan</p>
//                     <div className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-amber-700 to-amber-400" />
//                 </div>

//                 {/* MOBILE CAROUSEL */}
//                 <div className="rounded-2xl bg-white p-4 shadow-md sm:hidden">
//                     <Carousel
//                         plugins={[autoplay.current]}
//                         opts={{
//                             loop: true,
//                             align: 'start',
//                         }}
//                         className="relative w-full px-8"
//                     >
//                         <CarouselContent>
//                             {layanans.map((item, index) => (
//                                 <CarouselItem key={index} className="basis-[85%]">
//                                     <Card item={item} />
//                                 </CarouselItem>
//                             ))}
//                         </CarouselContent>

//                         <CarouselPrevious className="absolute top-1/2 left-0 -translate-y-1/2" />
//                         <CarouselNext className="absolute top-1/2 right-0 -translate-y-1/2" />
//                     </Carousel>
//                 </div>

//                 {/* DESKTOP GRID */}
//                 {/* <div className="hidden grid-cols-3 gap-4 sm:grid lg:grid-cols-6">
//                     {layanans.map((item, index) => (
//                         <Card key={index} item={item} />
//                     ))}
//                 </div> */}
//                 <div className="hidden sm:grid grid-cols-[repeat(auto-fit,minmax(170px,1fr))] gap-4">
//                     {layanans.map((item, index) => (
//                         <Card key={index} item={item} />
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }