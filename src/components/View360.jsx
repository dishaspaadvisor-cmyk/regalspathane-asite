import photo360 from '../Data/View360';
import { Helmet } from 'react-helmet';

const View360 = () => {
    return (
        <>
            <Helmet>
                <title>Regal Spa Thane - 360° View | Virtual Spa Tour</title>
                <meta name="description" content="Take a virtual 360° tour of Regal Spa Thane. Explore our luxurious spa environment from the comfort of your home." />
                <meta property="og:title" content="Regal Spa Thane - 360° View | Virtual Spa Tour" />
                <meta property="og:description" content="Take a virtual 360° tour of Regal Spa Thane. Explore our luxurious spa environment from the comfort of your home." />
                <meta property="og:image" content="/logo.webp" />
                <meta property="og:type" content="website" />
            </Helmet>
            <section
                id="View360"
                className="py-16 sm:py-20 w-full bg-white"
            >
                <div className="container mx-auto px-4 max-w-6xl text-center">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4">
                        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                            {photo360.title || '360° View'} 360 View
                        </span>
                    </h2>
                    <p className="text-base sm:text-lg md:text-xl text-text-secondary mb-8 max-w-3xl mx-auto">
                        {photo360.description || 'Explore our immersive 360-degree view experience.'}
                    </p>

                    <div className="w-full max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-2xl aspect-video border border-primary/10">
                        <iframe
                            src={photo360.link360}
                            className="w-full h-full"
                            allowFullScreen
                            loading="lazy"
                            style={{ border: 0 }}
                            referrerPolicy="no-referrer-when-downgrade"
                            title="360 View"
                        ></iframe>
                    </div>
                </div>
            </section>
        </>
    );
};

export default View360;
