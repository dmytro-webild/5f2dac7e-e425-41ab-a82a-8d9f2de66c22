"use client";

import HeroBillboardDashboard from "@/components/sections/hero/HeroBillboardDashboard";
import NavbarStyleFullscreen from "@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen";
import FeatureBento, { type FeatureCard } from "@/components/sections/feature/FeatureBento";
import FeatureHoverPattern from "@/components/sections/feature/featureHoverPattern/FeatureHoverPattern";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import TestimonialCardSix from "@/components/sections/testimonial/TestimonialCardSix";
import PricingCardThree from "@/components/sections/pricing/PricingCardThree";
import FaqDouble from "@/components/sections/faq/FaqDouble";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterBaseCard from "@/components/sections/footer/FooterBaseCard";
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { Bot, Brain, Sparkles, User, Code, Database, Workflow, Settings, Search, FileText, Send, CheckCircle, Zap, MessageSquare, CreditCard, Star, HelpCircle, Mail, Activity, Shield, Clock, BarChart3, Layers, GitBranch, Lock, Eye, Globe, PenTool, Megaphone, Package, Gem, Headphones, Instagram, Tiktok } from "lucide-react";

export default function AIAgentsTemplatePage() {
    const navItems = [
        { name: "Accueil", id: "accueil" },
        { name: "À Propos", id: "about" },
        { name: "Services", id: "services" },
        { name: "Produits Digitaux", id: "products" },
        { name: "Contact", id: "contact" },
    ];

    const features: FeatureCard[] = [
        {
            bentoComponent: "3d-task-list",            title: "Sites Web Cyberpunk",            items: [
                { icon: Code, label: "Design avant-gardiste", time: "" },
                { icon: Globe, label: "Optimisation SEO", time: "" },
                { icon: Zap, label: "Performance ultra-rapide", time: "" },
                { icon: Shield, label: "Sécurité renforcée", time: "" }
            ],
            description: "Création de sites web modernes, rapides et sécurisés avec une esthétique futuriste qui captive vos visiteurs."},
        {
            bentoComponent: "chat",            aiIcon: Brain,
            userIcon: User,
            exchanges: [
                { userMessage: "Comment puis-je améliorer ma marque?", aiResponse: "Nous concevons une identité visuelle percutante et mémorable." },
                { userMessage: "Quels sont vos tarifs pour un logo?", aiResponse: "Nos packs branding sont adaptés à vos besoins. Contactez-nous pour un devis." },
            ],
            placeholder: "Demandez-nous n'importe quoi sur le branding...",            title: "Branding Impactant",            description: "Développez une identité de marque forte et cohérente qui résonne avec votre public cible et se démarque."},
        {
            bentoComponent: "3d-card-grid",            items: [
                { name: "Automatisation", icon: Workflow },
                { name: "Analyse", icon: BarChart3 },
                { name: "Chatbots", icon: Bot },
                { name: "Stratégie", icon: Brain },
            ],
            centerIcon: Sparkles,
            title: "Solutions IA Innovantes",            description: "Intégrez l'intelligence artificielle pour automatiser vos tâches, analyser vos données et offrir des expériences personnalisées."},
    ];

    const testimonials = [
        {
            id: "1",            name: "Sarah K., CEO",            handle: "Start-up Tech, Kinshasa",            testimonial: "Mervanto Digital a transformé notre vision en un site web éblouissant. Le design futuriste est exactement ce que nous voulions!",            imageSrc: "http://img.b2bpic.net/free-photo/military-girl-camouflage-uniform-against-army-background-shooting-range_627829-8532.jpg",            imageAlt: "Sarah K."},
        {
            id: "2",            name: "Jean M., Dir. Marketing",            handle: "Entreprise de Service, Goma",            testimonial: "Leur expertise en marketing digital a considérablement augmenté notre visibilité et nos conversions. Un partenariat précieux.",            imageSrc: "http://img.b2bpic.net/free-photo/disappointed-africanamerican-man-hipster-beanie-staring-camera-displeased-cross-arms-chest_1258-173785.jpg",            imageAlt: "Jean M."},
        {
            id: "3",            name: "Fatima L., Fondatrice",            handle: "Agence Créative, Lubumbashi",            testimonial: "Le branding créé par Mervanto Digital est audacieux et mémorable. Notre marque n'a jamais été aussi forte.",            imageSrc: "http://img.b2bpic.net/free-photo/studio-portrait-young-female-with-colorful-make-up-painted-art-neck_613910-8318.jpg",            imageAlt: "Fatima L."},
        {
            id: "4",            name: "David T., Développeur",            handle: "Tech Innovator, Kinshasa",            testimonial: "Les solutions IA proposées sont à la pointe de la technologie. Nous avons automatisé des processus clés avec une facilité déconcertante.",            imageSrc: "http://img.b2bpic.net/free-photo/person-indian-origin-having-fun_23-2150285308.jpg",            imageAlt: "David T."},
        {
            id: "5",            name: "Élise V., E-commerçante",            handle: "Boutique en ligne, Kolwezi",            testimonial: "Leur pack de produits digitaux a été un coup de pouce énorme pour mon business. Facile à utiliser et très efficace.",            imageSrc: "http://img.b2bpic.net/free-photo/portrait-technologically-advanced-female-humanoid_23-2151666363.jpg",            imageAlt: "Élise V."},
        {
            id: "6",            name: "Paul R., Entrepreneur",            handle: "PME Locale, Kisangani",            testimonial: "Mervanto Digital offre un support client exceptionnel. Toujours disponibles et réactifs à nos besoins.",            imageSrc: "http://img.b2bpic.net/free-photo/business-person-futuristic-business-environment_23-2150970223.jpg",            imageAlt: "Paul R."},
    ];

    const pricingPlans = [
        {
            id: "ebooks",            price: "Dès 9.99$",            name: "Ebooks & Guides",            buttons: [{ text: "Acheter sur Chariow", href: "https://rgmumhmv.mychariow.shop", target: "_blank" }],
            features: [
                "Stratégies Marketing",                "Design Futuriste",                "Automatisation IA",                "Croissance Digitale"],
        },
        {
            id: "templates",            price: "Dès 19.99$",            name: "Templates Design",            buttons: [{ text: "Acheter sur Chariow", href: "https://rgmumhmv.mychariow.shop", target: "_blank" }],
            features: [
                "Sites Web Modernes",                "Réseaux Sociaux Pro",                "Présentations Dynamiques",                "Facilement Personnalisable"],
        },
        {
            id: "packs_services",            badge: "Populaire",            badgeIcon: Star,
            price: "Sur Mesure",            name: "Packs Services",            buttons: [{ text: "Contacter pour devis", href: "https://rgmumhmv.mychariow.shop", target: "_blank" }],
            features: [
                "Branding Complet",                "Marketing Cible",                "Développement Web Avancé",                "Consultation Stratégique"],
        },
        {
            id: "automatisation_ia",            price: "Dès 49.99$",            name: "Outils IA & Automation",            buttons: [{ text: "Acheter sur Chariow", href: "https://rgmumhmv.mychariow.shop", target: "_blank" }],
            features: [
                "Génération de Contenu",                "Analyse Prédictive",                "Chatbots Intelligents",                "Optimisation des Processus"],
        },
    ];

    const faqs = [
        {
            id: "1",            title: "Quels types de services digitaux proposez-vous ?",            content: "Mervanto Digital propose la création de sites web modernes, des solutions de branding complètes, l'intégration de solutions IA et des stratégies de marketing digital innovantes. Nous couvrons tout le spectre de vos besoins numériques."},
        {
            id: "2",            title: "Quel est le processus de démarrage d'un projet avec Mervanto Digital ?",            content: "Nous commençons par une consultation gratuite pour comprendre vos besoins et objectifs. Ensuite, nous élaborons une proposition personnalisée, puis nous passons à la phase de conception, de développement et de déploiement, en collaboration étroite avec vous à chaque étape."},
        {
            id: "3",            title: "Vos services sont-ils adaptés aux petites entreprises et aux startups ?",            content: "Absolument ! Nous travaillons avec des entreprises de toutes tailles, des startups aux grandes entreprises. Nos solutions sont modulables et peuvent être adaptées à votre budget et à vos objectifs spécifiques, afin de vous aider à croître."},
        {
            id: "4",            title: "Acceptez-vous les paiements via mobile money à Kinshasa ?",            content: "Oui, nous acceptons les paiements via mobile money (Orange Money et Airtel Money) pour faciliter vos transactions. Vous trouverez les numéros dédiés dans notre section contact ou en nous contactant directement."},
        {
            id: "5",            title: "Comment puis-je obtenir un devis personnalisé ?",            content: "Pour obtenir un devis détaillé et personnalisé, veuillez nous contacter via WhatsApp, email ou le formulaire de contact sur notre site. Nous serons ravis de discuter de votre projet et de vous proposer la meilleure solution."},
        {
            id: "6",            title: "Quelle est votre approche en matière de design ?",            content: "Notre style est résolument moderne, futuriste et cyberpunk. Nous visons à créer des designs percutants qui non seulement sont esthétiques mais aussi fonctionnels, offrant une expérience utilisateur exceptionnelle et mémorable."},
    ];

    const footerColumns = [
        {
            title: "Services",            items: [
                { label: "Sites Web", href: "#services" },
                { label: "Branding", href: "#services" },
                { label: "Solutions IA", href: "#services" },
                { label: "Marketing Digital", href: "#services" },
            ],
        },
        {
            title: "Produits Digitaux",            items: [
                { label: "Ebooks & Guides", href: "https://rgmumhmv.mychariow.shop" },
                { label: "Templates Design", href: "https://rgmumhmv.mychariow.shop" },
                { label: "Packs Services", href: "https://rgmumhmv.mychariow.shop" },
                { label: "Outils IA", href: "https://rgmumhmv.mychariow.shop" },
            ],
        },
        {
            title: "Contact & Réseaux",            items: [
                { label: "WhatsApp: +243970453156", href: "https://wa.me/+243970453156" },
                { label: "Email: merveilmukoko868@gmail.com", href: "mailto:merveilmukoko868@gmail.com" },
                { label: "TikTok: @merveilmukoko782", href: "https://tiktok.com/@merveilmukoko782" },
                { label: "Instagram: @mervantodigital20", href: "https://www.instagram.com/mervantodigital20?igsh=dWVudjBsNW1hbzRw" },
                { label: "Orange Money: +243851626766", href: "#contact" },
                { label: "Airtel Money: +243970453156", href: "#contact" }
            ],
        },
    ];

    return (
        <ThemeProvider
            defaultButtonVariant="icon-arrow"
            defaultTextAnimation="background-highlight"
            borderRadius="rounded"
            contentWidth="medium"
            sizing="medium"
            background="none"
            cardStyle="gradient-bordered"
            primaryButtonStyle="gradient"
            secondaryButtonStyle="layered"
            headingFontWeight="semibold"
        >
            <NavbarStyleFullscreen
                navItems={navItems}
                brandName="Mervanto Digital ⚡"
                bottomLeftText="Websites • AI • Branding • Digital Marketing."
                bottomRightText="merveilmukoko868@gmail.com"
            />
            <div id="accueil">
                <HeroBillboardDashboard
                    background={{ variant: "canvas-reveal" }}
                    tag="AGENCE DIGITALE FUTURISTE"
                    tagIcon={Zap}
                    title="Mervanto Digital ⚡ - Votre Futur Commence Ici."
                    description="Nous créons des sites web modernes, branding percutant, solutions IA innovantes et marketing digital stratégique pour propulser votre entreprise à Kinshasa."
                    buttons={[
                        { text: "Découvrir Nos Services", href: "#services" },
                        { text: "Contactez-Nous", href: "#contact" },
                    ]}
                    dashboard={{
                        title: "Tableau de Bord Digital",                        logoIcon: Sparkles,
                        imageSrc: "http://img.b2bpic.net/free-photo/young-handsome-man-car-showroom_1303-17442.jpg",                        imageAlt: "Opérateur Mervanto Digital",                        buttons: [
                            { text: "Lancer un Projet", href: "#contact" },
                            { text: "Voir Nos Réalisations", href: "https://www.instagram.com/mervantodigital20?igsh=dWVudjBsNW1hbzRw" },
                        ],
                        sidebarItems: [
                            { icon: Activity, active: true },
                            { icon: Brain },
                            { icon: Database },
                            { icon: Workflow },
                            { icon: Settings },
                        ],
                        stats: [
                            {
                                title: "Projets Terminés",                                values: [95, 102, 98],
                                description: "Solutions numériques livrées avec succès pour nos clients."},
                            {
                                title: "Clients Satisfaits",                                values: [80, 85, 82],
                                description: "Partenaires ayant transformé leur présence digitale avec nous."},
                            {
                                title: "Taux de Croissance Annuel",                                values: [25, 30, 28],
                                valueSuffix: "%",                                description: "Croissance moyenne de la visibilité de nos clients."},
                        ],
                        chartTitle: "Performance Mensuelle",                        chartData: [
                            { value: 150 },
                            { value: 120 },
                            { value: 180 },
                            { value: 130 },
                            { value: 200 },
                            { value: 160 },
                            { value: 190 },
                            { value: 140 },
                        ],
                        listTitle: "Activités Récentes",                        listItems: [
                            { icon: CheckCircle, title: "Site e-commerce livré: Mode RDC", status: "Terminé" },
                            { icon: PenTool, title: "Design branding: Start-up Futur", status: "En cours" },
                            { icon: Megaphone, title: "Campagne Adwords: Restaurant XYZ", status: "Lancée" },
                            { icon: Brain, title: "Intégration IA: Solution Logistique", status: "En cours" },
                            { icon: Code, title: "Mise à jour: Application Mobile V2", status: "Terminé" },
                            { icon: FileText, title: "Contrat signé: Nouveau Partenaire", status: "Terminé" },
                            { icon: Search, title: "Analyse SEO: Marché Automobile", status: "En cours" },
                            { icon: Database, title: "Migration de données: PME Industriel", status: "Terminé" },
                            { icon: Clock, title: "Briefing client: Projet Immobilier", status: "Planifié" },
                            { icon: Zap, title: "Optimisation de performance: Site Média", status: "En cours" },
                        ],
                    }}
                />
            </div>
            <div id="services">
                <FeatureBento
                    features={features}
                    animationType="slide-up"
                    tag="NOS SERVICES CLÉS"
                    tagIcon={Layers}
                    title="Solutions Digitales Innovantes pour Votre Succès"
                    description="Mervanto Digital fusionne créativité et technologie pour des résultats exceptionnels. Découvrez notre expertise unique."
                    textboxLayout="default"
                    useInvertedBackground={false}
                />
            </div>
            <FeatureHoverPattern
                animationType="slide-up"
                tag="NOTRE APPROCHE"
                tagIcon={Sparkles}
                title="L'Excellence au Cœur de Chaque Projet"
                description="Nous combinons innovation, expertise technique et design cyberpunk pour des solutions qui captivent et convertissent."
                textboxLayout="default"
                useInvertedBackground={false}
                features={[
                    {
                        icon: Gem,
                        title: "Design Futuriste",                        description: "Des interfaces modernes, épurées et audacieuses qui reflètent l'identité unique de votre marque."},
                    {
                        icon: Zap,
                        title: "Performance Optimale",                        description: "Des solutions rapides, fluides et réactives, conçues pour une expérience utilisateur sans compromis."},
                    {
                        icon: Shield,
                        title: "Sécurité Robuste",                        description: "Protection avancée de vos données et systèmes, avec des protocoles de sécurité à la pointe."},
                    {
                        icon: Headphones,
                        title: "Support Dédié",                        description: "Une équipe à votre écoute, prête à vous accompagner et à répondre à toutes vos questions."},
                ]}
            />
            <div id="about">
                <MetricSplitMediaAbout
                    tag="À PROPOS DE MERVANTO DIGITAL"
                    tagIcon={Bot}
                    title="L'Agence Digitale Futuriste de Kinshasa"
                    description="Basée à Kinshasa, Mervanto Digital est une agence pionnière dans la création de solutions numériques avant-gardistes. Nous transformons vos idées en réalités digitales performantes, avec une esthétique résolument moderne et cyberpunk. Notre mission est d'apporter l'innovation au cœur de votre stratégie digitale."
                    metrics={[
                        { value: "5+", title: "Années d'Expérience" },
                        { value: "100+", title: "Projets Réussis" },
                    ]}
                    imageSrc="http://img.b2bpic.net/free-photo/space-travel-collage-design_23-2150163774.jpg"
                    imageAlt="Équipe Mervanto Digital travaillant dans un environnement futuriste à Kinshasa"
                    mediaAnimation="slide-up"
                    metricsAnimation="slide-up"
                    useInvertedBackground={false}
                />
            </div>
            <TestimonialCardSix
                testimonials={testimonials}
                animationType="slide-up"
                tag="NOS CLIENTS EN PARLENT"
                tagIcon={MessageSquare}
                title="Des Partenaires Satisfaits, une Réputation Solide"
                description="Découvrez ce que nos clients disent de notre engagement et de la qualité exceptionnelle de nos réalisations à travers toute la RDC."
                textboxLayout="default"
                useInvertedBackground={false}
            />
            <div id="products">
                <PricingCardThree
                    plans={pricingPlans}
                    animationType="slide-up"
                    tag="PRODUITS DIGITAUX"
                    tagIcon={CreditCard}
                    title="Découvrez nos Solutions Prêtes à l'Emploi"
                    description="Optimisez votre présence digitale avec nos ebooks, templates, services packs et outils d'automatisation IA, tous disponibles sur Chariow. Achetez maintenant et propulsez votre business !"
                    textboxLayout="default"
                    useInvertedBackground={false}
                />
            </div>
            <FaqDouble
                faqs={faqs}
                tag="FAQ"
                tagIcon={HelpCircle}
                title="Vos Questions, Nos Réponses"
                description="Des questions sur nos services, notre approche ou nos produits digitaux ? Trouvez toutes les informations ici ou contactez-nous pour plus de détails."
                textboxLayout="default"
                faqsAnimation="slide-up"
                useInvertedBackground={false}
            />
            <div id="contact">
                <ContactCTA
                    tag="CONTACTEZ-NOUS"
                    tagIcon={Mail}
                    title="Prêt à Transformer Votre Présence Digitale ?"
                    description="Discutons de votre projet. Contactez Mervanto Digital pour une consultation gratuite et un devis personnalisé. Nous acceptons les paiements via Orange Money (+243851626766) et Airtel Money (+243970453156)."
                    buttons={[
                        { text: "WhatsApp: +243970453156", href: "https://wa.me/+243970453156", target: "_blank" },
                        { text: "Email: merveilmukoko868@gmail.com", href: "mailto:merveilmukoko868@gmail.com", target: "_blank" },
                    ]}
                    background={{ variant: "canvas-reveal" }}
                    useInvertedBackground={false}
                />
            </div>
            <FooterBaseCard
                logoText="Mervanto Digital ⚡"
                columns={footerColumns}
                copyrightText="© 2024 Mervanto Digital. Tous droits réservés."
            />
        </ThemeProvider>
    );
}
