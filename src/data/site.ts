import logo from '../assets/images/brand/salt-and-sand-logo.png';
import brandMark from '../assets/images/brand/salt-and-sand-mark.png';
import footerWatermark from '../assets/images/brand/footer-watermark.png';

import homeHero from '../assets/images/home/hero.png';
import homeWordmarkDesktop from '../assets/images/home/home-wordmark-desktop.png';
import homeWordmarkMobile from '../assets/images/home/home-wordmark-mobile.png';
import propertyCare from '../assets/images/home/property-care.png';
import premiumCare from '../assets/images/home/premium-care.png';
import propertyManagement from '../assets/images/home/property-management.png';
import galleryOne from '../assets/images/home/gallery-01.png';
import galleryTwo from '../assets/images/home/gallery-02.png';
import galleryThree from '../assets/images/home/gallery-03.png';

import aboutHero from '../assets/images/about/hero.png';
import noosaResidences from '../assets/images/about/noosa-residences.png';
import coastalHome from '../assets/images/about/coastal-home.png';
import beachTerrace from '../assets/images/about/beach-terrace.png';
import propertyView from '../assets/images/shared/property-view.png';

import servicesHero from '../assets/images/services/hero.png';
import consideredCare from '../assets/images/services/considered-care.png';

import testimonialsHero from '../assets/images/testimonials/hero.png';
import oliviaReviewMobile from '../assets/images/testimonials/olivia-review-mobile.png';

export const media = {
	logo,
	brandMark,
	footerWatermark,
	home: {
		hero: homeHero,
		wordmarkDesktop: homeWordmarkDesktop,
		wordmarkMobile: homeWordmarkMobile,
		propertyCare,
		premiumCare,
		propertyManagement,
		gallery: [galleryOne, galleryTwo, galleryThree],
	},
	about: {
		hero: aboutHero,
		noosaResidences,
		coastalHome,
		beachTerrace,
		propertyView,
	},
	services: {
		hero: servicesHero,
		consideredCare,
	},
	testimonials: {
		hero: testimonialsHero,
		oliviaReviewMobile,
	},
};

export const sitePages = [
	{ label: 'Home', href: '/' },
	{ label: 'Who We Are', href: '/who-we-are' },
	{ label: 'What We Do', href: '/what-we-do' },
	{ label: 'What They Say', href: '/what-they-say' },
	{ label: 'Contact Us', href: '/contact-us' },
] as const;

export const contactInfo = {
	email: 'lorem.ipsum@example.com',
	phone: '0491 570 006',
	phoneHref: '+61491570006',
	hours: 'Mon–Fri · 9:00 AM – 4:00 PM',
};

export const testimonials = [
	{
		heading: ['Lorem Ipsum Dolor.', 'Consectetur Adipiscing.'],
		quote: '“Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Maecenas porttitor nisl at nibh cursus.”',
		author: 'Lorem I.',
	},
	{
		heading: ['Aliquam Erat Volutpat.', 'Donec Vitae Ligula.'],
		quote: '“Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Phasellus laoreet massa in sem interdum luctus.”',
		author: 'Dolor S.',
	},
] as const;

export const services = [
	{
		title: 'Lorem Ipsum Dolor',
		description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam aliquam orci vel neque ullamcorper, at blandit arcu placerat.',
		icon: '/icons/property-caretaking.svg',
	},
	{
		title: 'Consectetur Adipiscing Elit',
		description: 'Fusce porttitor nibh at nibh sollicitudin ultricies. Sed quis quam ipsum. Morbi vitae turpis nec erat facilisis egestas ut vel nisi.',
		icon: 'housekeeping',
	},
	{
		title: 'Vivamus Ornare Malesuada',
		description: 'Nam volutpat lacus vel ligula efficitur, vitae bibendum augue varius. Etiam rhoncus nulla auctor purus iaculis, a mattis nunc interdum.',
		icon: '/icons/garden-maintenance.svg',
	},
	{
		title: 'Pellentesque Habitant Morbi',
		description: 'Suspendisse vulputate lacus at lorem laoreet, sit amet scelerisque ipsum posuere. Mauris bibendum mollis urna quis semper.',
		icon: '/icons/arrival-preparation.svg',
	},
] as const;
