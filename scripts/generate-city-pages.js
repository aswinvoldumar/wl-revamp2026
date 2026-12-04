/**
 * Generates city landscaping service pages for the revamp site.
 * Run: node scripts/generate-city-pages.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const REVAMP_CSS = 'assets/css/revamp.css?v=49';

const CITIES = [
  {
    slug: 'lewisville-landscaping-service',
    city: 'Lewisville',
    title: 'Landscaping Lewisville TX | Lewisville Landscape Design & Maintenance',
    description:
      'Wilson Landscape is your local Lewisville landscaping company since 1987. Landscape design, lawn care, Pavestone patios, sprinkler repair, and French drains.',
    keywords:
      'Lewisville landscaping, Lewisville landscape design, Lewisville lawn care, Lewisville sprinkler repair, Lewisville French drain, Wilson Landscape',
    h1: 'Lewisville Landscaping Service, Landscape Design & Landscape Maintenance',
    introTitle: 'Your Local Lewisville Landscaping Company',
    intro:
      'Wilson Landscape is based in Lewisville, Texas, and has been designing, building and maintaining yards since 1987. From a new landscape design to weekly lawn care, sprinkler repair or a drainage fix, one local team handles it all.',
    sections: [
      {
        heading: 'Lewisville Landscape Design',
        body:
          'Our Lewisville landscape design service starts with a visit to your property. We plan beds, plants, trees, lighting and hardscape around how you use your yard, then install the whole design with our own crews.'
      },
      {
        heading: 'Lewisville Lawn Care & Landscape Maintenance',
        body:
          'Our Lewisville lawn care keeps your yard looking its best all year: weekly mowing, edging, trimming, weeding, fertilizing, shrub trimming and seasonal color. Commercial and HOA properties can get a scheduled Lewisville landscape maintenance plan.'
      },
      {
        heading: 'Lewisville Pavestone Patio Installation & Flagstone Walkways',
        body:
          'We handle Lewisville Pavestone installation from layout and base preparation to finished patio, and build flagstone walkways and stone retaining walls that match your landscape.'
      },
      {
        heading: 'Lewisville Sprinkler Installation, Repair & Irrigation',
        body:
          "Wilson Landscape designs and installs new Lewisville sprinkler systems, repairs broken heads, valves and lines, and sets up drip irrigation for beds. Lewisville irrigation work is done under Texas Irrigator's License #7547."
      },
      {
        heading: 'French Drains & Sump Pumps in Lewisville',
        body:
          'Standing water and soggy yards are common after North Texas storms. We install French drains in Lewisville, Lewisville sump pump systems, and correct grading so water moves away from your home.'
      }
    ],
    servicesExtra: [
      'Lewisville Pavestone patio installation and paver installation.',
      'Lewisville sprinkler system installation and irrigation.',
      'French drain installation in Lewisville.',
      'Outdoor kitchens in Lewisville.'
    ],
    faqs: [
      {
        q: 'Is Wilson Landscape based in Lewisville?',
        a: 'Yes. Our office address is P.O. Box 292698, Lewisville, TX 75029, and Lewisville is the center of our service area.'
      },
      {
        q: 'Do you offer weekly lawn care in Lewisville?',
        a: 'Yes. Weekly mowing, edging, trimming and blowing are available, with seasonal services such as fertilizing and shrub trimming.'
      },
      {
        q: 'Can you fix a broken sprinkler system in Lewisville?',
        a: 'Yes. We repair sprinkler heads, valves, controllers and lines, and our licensed irrigator can redesign zones that water poorly.'
      }
    ],
    nearby: [
      { label: 'Highland Village', href: '/highland-village-landscaping-service' },
      { label: 'Coppell', href: '/coppell-landscaping-service' },
      { label: 'Carrollton', href: '/carrollton-landscaping-service' },
      { label: 'Corinth', href: '/corinth-landscaping-service' },
      { label: 'Flower Mound', href: '/flower-mound-lawn-mowing' }
    ],
    testimonials: [],
    heroImage: 'assets/img/service/landscaping0b.webp'
  },
  {
    slug: 'highland-village-landscaping-service',
    city: 'Highland Village',
    title: 'Highland Village Landscaping Service, Lawn Care & Irrigation | Wilson Landscape',
    description:
      'Highland Village landscaping, weekly lawn care, sprinkler installation and repair from Wilson Landscape. Serving Highland Village from nearby Lewisville since 1987.',
    keywords:
      'Highland Village landscaping, Highland Village lawn care, Highland Village irrigation, Highland Village sprinkler repair, Wilson Landscape',
    h1: 'Highland Village Landscaping Service, Lawn Care & Irrigation',
    introTitle: 'Landscaping, Lawn Care & Irrigation in Highland Village',
    intro:
      'Wilson Landscape provides Highland Village landscaping service from our nearby Lewisville base. We design and install new landscapes, maintain lawns every week and keep Highland Village irrigation systems working.',
    sections: [
      {
        heading: 'Highland Village Landscaping Service',
        body:
          'Our Highland Village landscaping service covers landscape design and redesign, flowerbeds and seasonal color, tree planting and pruning, landscape lighting and water features.'
      },
      {
        heading: 'Highland Village Lawn Care',
        body:
          'Highland Village lawn care from Wilson Landscape includes weekly mowing, edging, trimming, weeding, fertilizing and shrub trimming, so your yard stays neat without the weekend work.'
      },
      {
        heading: 'Highland Village Irrigation & Sprinkler Installation',
        body:
          "We design and install Highland Village irrigation systems, including new sprinkler systems and drip irrigation for beds, under Texas Irrigator's License #7547."
      },
      {
        heading: 'Highland Village Sprinkler Repair',
        body:
          "Broken heads, leaking valves, dead zones or a controller that won't run: our Highland Village sprinkler repair service finds the problem and fixes it."
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you install new sprinkler systems in Highland Village?',
        a: 'Yes. We design the zones, install the system and set the controller, and we also add drip irrigation to beds.'
      },
      {
        q: 'Do you offer weekly lawn care in Highland Village?',
        a: 'Yes. Weekly mowing, edging and trimming are available, along with fertilizing and shrub trimming.'
      },
      {
        q: 'Do you serve Double Oak and Lantana too?',
        a: 'Yes. We serve Double Oak, and Lantana has its own page: see our <a href="/lantana-landscaping-service">Lantana landscaping service</a>.'
      }
    ],
    nearby: [
      { label: 'Lantana', href: '/lantana-landscaping-service' },
      { label: 'Lewisville', href: '/lewisville-landscaping-service' },
      { label: 'Corinth', href: '/corinth-landscaping-service' },
      { label: 'Flower Mound', href: '/flower-mound-lawn-mowing' }
    ],
    testimonials: [
      {
        quote: 'Hard working crew and quality work! The yard looks great! We are very satisfied.',
        author: 'Phil Jacobsen, Double Oak'
      }
    ],
    heroImage: 'assets/img/service/lawn_care1.webp'
  },
  {
    slug: 'lantana-landscaping-service',
    city: 'Lantana',
    title: 'Lantana Landscaping Service & Lantana Lawn Mowing | Wilson Landscape',
    description:
      'Lantana landscaping service and weekly lawn mowing from Wilson Landscape. Design, sprinklers, drainage and yard care for Lantana, TX homes.',
    keywords:
      'Lantana landscaping, Lantana lawn mowing, Lantana landscape design, Lantana sprinkler repair, Wilson Landscape',
    h1: 'Lantana Landscaping Service & Lawn Mowing',
    introTitle: 'Landscaping and Lawn Mowing in Lantana, TX',
    intro:
      'Wilson Landscape brings full landscaping service to Lantana, Texas. Our crews already work throughout nearby Highland Village, Double Oak and Flower Mound, so Lantana homes get the same reliable schedule.',
    sections: [
      {
        heading: 'Lantana Landscaping Service',
        body:
          'Our Lantana landscaping service includes landscape design and redesign, flowerbed installation, seasonal color, tree planting and pruning, landscape lighting and stone work such as flagstone walkways and retaining walls.'
      },
      {
        heading: 'Lantana Lawn Mowing',
        body:
          'Our Lantana lawn mowing service runs on a weekly schedule: mowing, edging, trimming and blowing off walks and drives. Fertilizing, weeding and shrub trimming can be added.'
      },
      {
        heading: 'Sprinklers and Drainage in Lantana',
        body:
          "We repair and install sprinkler systems under Texas Irrigator's License #7547, and fix drainage problems with French drains, sump pumps and grading."
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you offer weekly lawn mowing in Lantana?',
        a: 'Yes. Weekly mowing, edging and trimming are available, with seasonal services added as needed.'
      },
      {
        q: 'Can you redesign an existing Lantana landscape?',
        a: 'Yes. We can refresh beds and plants, add lighting or stone work, or redesign the whole yard.'
      },
      {
        q: 'How do I get a quote?',
        a: 'Call <a href="tel:9723555440">972-355-5440</a> or send a request through our <a href="/contact">contact page</a> for a free estimate.'
      }
    ],
    nearby: [
      { label: 'Highland Village', href: '/highland-village-landscaping-service' },
      { label: 'Corinth', href: '/corinth-landscaping-service' },
      { label: 'Denton', href: '/denton-landscaping-service' },
      { label: 'Flower Mound', href: '/flower-mound-lawn-mowing' }
    ],
    testimonials: [
      {
        quote: 'Hard working crew and quality work! The yard looks great! We are very satisfied.',
        author: 'Phil Jacobsen, Double Oak'
      }
    ],
    heroImage: 'assets/img/FeaturedScroller/irrigation2.webp'
  },
  {
    slug: 'corinth-landscaping-service',
    city: 'Corinth',
    title: 'Landscaping Service Corinth TX | Residential Landscaper & Lawn Mowing | Wilson Landscape',
    description:
      'Residential landscaper in Corinth, TX. Landscape design, weekly lawn mowing, sprinklers and drainage from Wilson Landscape since 1987.',
    keywords:
      'Corinth landscaping, Corinth residential landscaper, Corinth lawn mowing, Corinth landscape design, Wilson Landscape',
    h1: 'Residential Landscaper, Landscaping & Lawn Mowing Service in Corinth, TX',
    introTitle: 'Residential Landscaper Serving Corinth',
    intro:
      'Wilson Landscape is a residential landscaper serving Corinth, Texas. We design new landscapes, keep lawns mowed every week and take care of sprinklers and drainage, all with our own crews.',
    sections: [
      {
        heading: 'Residential Landscaper in Corinth',
        body:
          'As a residential landscaper in Corinth, we work with homeowners on everything from a new front yard design to tree planting, flowerbeds, seasonal color and landscape lighting.'
      },
      {
        heading: 'Landscaping Service in Corinth',
        body:
          'Our landscaping service also covers stone and hardscape work, including flagstone walkways, Pavestone patios and retaining walls, plus sprinkler installation and repair.'
      },
      {
        heading: 'Corinth Lawn Mowing Service',
        body:
          'Our Corinth lawn mowing service runs weekly: mowing, edging, trimming and blowing. Fertilizing, weeding and shrub trimming can be added to keep the whole yard in shape.'
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you offer weekly lawn mowing in Corinth?',
        a: 'Yes. Our Corinth lawn mowing service runs on a weekly schedule, with seasonal extras available.'
      },
      {
        q: 'Do you design new landscapes in Corinth?',
        a: 'Yes. John Wilson and our design staff plan the landscape with you, and our crews install it.'
      },
      {
        q: 'Do you also serve Denton?',
        a: 'Yes. See our <a href="/denton-landscaping-service">Denton landscaping service</a> page.'
      }
    ],
    nearby: [
      { label: 'Denton', href: '/denton-landscaping-service' },
      { label: 'Lantana', href: '/lantana-landscaping-service' },
      { label: 'Highland Village', href: '/highland-village-landscaping-service' },
      { label: 'Lewisville', href: '/lewisville-landscaping-service' }
    ],
    testimonials: [
      {
        quote:
          'Do not select a landscaper until you have met with Wilson Landscape! John not only was creative in his design but he LISTENED to what would make me happy and created our unique front yard with beautiful rocks, and boulders, and trees, and grasses and flowers...My beautiful, amazing yard speaks for itself.',
        author: 'Lynn Molina, Corinth'
      }
    ],
    heroImage: 'assets/img/StoneworkScroller/stonework14.webp'
  },
  {
    slug: 'denton-landscaping-service',
    city: 'Denton',
    title: 'Denton Landscaping Service, Landscape Design & Residential Landscaper | Wilson Landscape',
    description:
      'Denton landscaping service, residential landscape design, patios, lawn care and commercial maintenance from Wilson Landscape across Denton County.',
    keywords:
      'Denton landscaping, Denton landscape design, Denton residential landscaper, Denton lawn care, Wilson Landscape',
    h1: 'Denton Landscaping Service, Landscape Design & Residential Landscaper',
    introTitle: 'Denton Residential Landscaper',
    intro:
      'Wilson Landscape provides Denton landscaping service for homes and businesses. We have residential landscape design clients and commercial contracts in Denton and across Denton County.',
    sections: [
      {
        heading: 'Denton Landscape Design',
        body:
          'Our Denton landscape design service plans your beds, plants, trees, lighting and stone work around how you use your yard, then our own crews install it.'
      },
      {
        heading: 'Denton Landscaping Service',
        body:
          'Denton landscaping service from Wilson Landscape includes flowerbeds and seasonal color, tree planting and pruning, sod, flagstone patios, retaining walls, sprinklers and drainage.'
      },
      {
        heading: 'Denton Residential Landscaper',
        body:
          'As a Denton residential landscaper, we also keep yards maintained after the install with weekly mowing, edging, trimming, fertilizing and shrub trimming.'
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you work in all of Denton County?',
        a: 'Yes. We serve Denton and the surrounding Denton County cities, including Corinth, Lake Dallas, Lantana, Highland Village, Flower Mound and Lewisville.'
      },
      {
        q: 'Can you install a new patio and sod in Denton?',
        a: 'Yes. We install flagstone and Pavestone patios and new sod as part of a landscape project.'
      },
      {
        q: 'Do you handle commercial properties in Denton?',
        a: 'Yes. We have commercial contracts for regular landscape maintenance.'
      }
    ],
    nearby: [
      { label: 'Corinth', href: '/corinth-landscaping-service' },
      { label: 'Lantana', href: '/lantana-landscaping-service' },
      { label: 'Lewisville', href: '/lewisville-landscaping-service' },
      { label: 'Highland Village', href: '/highland-village-landscaping-service' }
    ],
    testimonials: [
      {
        quote: 'Thank you! We are thrilled with the new flagstone patio work and our new sod.',
        author: 'Dave & Wendy, Denton'
      },
      {
        quote:
          "They seem very knowledgeable and professional. They are there when they say they are going to be there. They cleaned up and even mowed the backyard; I didn't even ask them to do that.",
        author: 'Lorene Murray, Denton'
      }
    ],
    heroImage: 'assets/img/StoneworkScroller/Stonework_7.webp'
  },
  {
    slug: 'coppell-landscaping-service',
    city: 'Coppell',
    title: 'Coppell Landscaping Service & Residential Landscaper | Coppell Landscape Design',
    description:
      'Coppell residential landscaper for landscape design, weekly yard maintenance, sprinklers, drainage and patios. Wilson Landscape serving Coppell since 1987.',
    keywords:
      'Coppell landscaping, Coppell residential landscaper, Coppell landscape design, Coppell lawn care, Wilson Landscape',
    h1: 'Coppell Residential Landscaper, Landscaping Service & Landscape Design',
    introTitle: 'Residential Landscaper in Coppell',
    intro:
      'Wilson Landscape provides landscaping service in Coppell for homeowners and commercial properties. From a new Coppell landscape design to weekly yard maintenance, our own crews do the work.',
    sections: [
      {
        heading: 'Coppell Landscape Design',
        body:
          'Our Coppell landscape design service covers new landscapes and redesigns: beds and plants, trees, landscape lighting, water features and stone work.'
      },
      {
        heading: 'Residential Landscaper in Coppell',
        body:
          'As a residential landscaper in Coppell, we install and then maintain your yard with weekly mowing, edging, trimming, fertilizing, shrub trimming and seasonal color.'
      },
      {
        heading: 'Sprinklers, Drainage and Patios in Coppell',
        body:
          'We also install and repair sprinkler systems, build flagstone walkways and Pavestone patios, and fix drainage with French drains and sump pumps.'
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you offer landscape design in Coppell?',
        a: 'Yes. We design and install new landscapes and redesign existing ones.'
      },
      {
        q: 'Do you maintain Coppell yards every week?',
        a: 'Yes. Weekly mowing, edging and trimming are available, with seasonal services added as needed.'
      },
      {
        q: 'Do you also serve Carrollton?',
        a: 'Yes. See our <a href="/carrollton-landscaping-service">Carrollton landscaping service</a> page.'
      }
    ],
    nearby: [
      { label: 'Carrollton', href: '/carrollton-landscaping-service' },
      { label: 'Lewisville', href: '/lewisville-landscaping-service' },
      { label: 'Flower Mound', href: '/flower-mound-lawn-mowing' }
    ],
    testimonials: [
      {
        quote:
          'Added soil to level beds, mulch for all beds and installed underground drainage. Asked for quote, agreed to service and all was delivered as quoted. Great service.',
        author: 'Vanessa Walls, Carrollton'
      }
    ],
    heroImage: 'assets/img/FeaturedScroller/wall.webp'
  },
  {
    slug: 'carrollton-landscaping-service',
    city: 'Carrollton',
    title: 'Carrollton Landscaping Service & Commercial Landscaper | Wilson Landscape',
    description:
      'Carrollton landscaping for homes and commercial properties. Weekly lawn care, landscape design, sprinklers and drainage from Wilson Landscape.',
    keywords:
      'Carrollton landscaping, Carrollton commercial landscaper, Carrollton lawn care, Carrollton landscape design, Wilson Landscape',
    h1: 'Carrollton Landscaping Service & Commercial Landscaper',
    introTitle: 'Landscaping for Carrollton Homes and Businesses',
    intro:
      'Wilson Landscape provides Carrollton landscaping service for homeowners and works as a Carrollton commercial landscaper for town homes, apartment complexes, offices and retail properties.',
    sections: [
      {
        heading: 'Carrollton Commercial Landscaper',
        body:
          'Our commercial crews keep properties maintained on a set schedule: mowing, edging, shrub trimming, seasonal color, irrigation maintenance and drainage. We currently run more than 340 ongoing contracts across North Texas.'
      },
      {
        heading: 'Carrollton Landscaping Service for Homes',
        body:
          'For Carrollton homeowners we design and install landscapes, plant trees and flowerbeds, build patios and walkways, and provide weekly lawn care and spring clean-ups.'
      },
      {
        heading: 'Sprinklers and Drainage in Carrollton',
        body:
          "We install and repair sprinkler systems under Texas Irrigator's License #7547 and fix standing water with French drains, sump pumps and grading."
      }
    ],
    servicesExtra: [],
    faqs: [
      {
        q: 'Do you take commercial landscaping contracts in Carrollton?',
        a: 'Yes. We maintain HOA common areas, apartment complexes, offices and retail centers.'
      },
      {
        q: 'Do you do one-time spring clean-ups in Carrollton?',
        a: 'Yes. We trim shrubs, clean and weed beds, blow out patios, and edge and mow the yard.'
      },
      {
        q: 'Do you also serve Coppell?',
        a: 'Yes. See our <a href="/coppell-landscaping-service">Coppell landscaping service</a> page.'
      }
    ],
    nearby: [
      { label: 'Coppell', href: '/coppell-landscaping-service' },
      { label: 'Lewisville', href: '/lewisville-landscaping-service' },
      { label: 'Flower Mound', href: '/flower-mound-lawn-mowing' }
    ],
    testimonials: [
      {
        quote:
          'Added soil to level beds, mulch for all beds and installed underground drainage. Found Wilson Landscaping on Angie\'s list coupon. Asked for quote, agreed to service and all was delivered as quoted. Great service.',
        author: 'Vanessa Walls, Carrollton'
      },
      {
        quote:
          'This was a Big Deal, 6 man hours of landscaping service. A crew of 3 were here two hours and did a wonderful job. All shrubs were trimmed, beds cleaned and weeded, leaves blown out of patio, yard edged and mowed. I was very impressed with the work and will call them again in the future.',
        author: 'Nancy Yank, Carrollton'
      }
    ],
    heroImage: 'assets/img/service/carterafterandmccrary.webp'
  }
];

const SHARED_SERVICES = [
  'Landscape design and redesign, flowerbeds, seasonal color, tree planting and pruning.',
  'Weekly lawn mowing, edging, trimming, weeding, fertilizing and shrub trimming.',
  'Sprinkler installation and repair, irrigation and drip systems, and backflow testing.',
  'Drainage solutions: French drains, sump pumps, grading and erosion control.',
  'Flagstone walkways, Pavestone patios and stone retaining walls.',
  'Commercial landscaping for HOAs, town homes, apartment complexes, offices and retail properties.'
];

const AREA_NAV = `
                  <li class="menu-item-has-children">
                    <a href="javascript:void(0);">Areas</a>
                    <ul>
                      <li><a href="/lewisville-landscaping-service">Lewisville</a></li>
                      <li><a href="/highland-village-landscaping-service">Highland Village</a></li>
                      <li><a href="/lantana-landscaping-service">Lantana</a></li>
                      <li><a href="/corinth-landscaping-service">Corinth</a></li>
                      <li><a href="/denton-landscaping-service">Denton</a></li>
                      <li><a href="/coppell-landscaping-service">Coppell</a></li>
                      <li><a href="/carrollton-landscaping-service">Carrollton</a></li>
                    </ul>
                  </li>`;

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPage(city) {
  const services = [...(city.servicesExtra || []), ...SHARED_SERVICES];
  const sectionsHtml = city.sections
    .map(
      (s) => `
          <div class="cs_city_block">
            <h3>${escapeHtml(s.heading)}</h3>
            <p>${escapeHtml(s.body)}</p>
          </div>`
    )
    .join('');

  const servicesHtml = services.map((item) => `<li>${escapeHtml(item)}</li>`).join('\n              ');

  const faqsHtml = city.faqs
    .map(
      (f) => `
            <details class="cs_city_faq_item">
              <summary>${escapeHtml(f.q)}</summary>
              <p>${f.a}</p>
            </details>`
    )
    .join('');

  const nearbyHtml = city.nearby
    .map((n) => `<a class="cs_city_chip" href="${n.href}">${escapeHtml(n.label)}</a>`)
    .join('\n            ');

  const testimonialsHtml =
    city.testimonials && city.testimonials.length
      ? `
        <div class="cs_city_block">
          <h3>From Our Customers</h3>
          ${city.testimonials
            .map(
              (t) => `
          <blockquote class="cs_city_quote">
            <p>“${escapeHtml(t.quote)}”</p>
            <cite>— ${escapeHtml(t.author)}</cite>
          </blockquote>`
            )
            .join('')}
        </div>`
      : '';

  return `<!DOCTYPE html>
<html class="no-js" lang="en">

<head>
  <!-- Google Tag Manager -->
  <script>(function (w, d, s, l, i) {
      w[l] = w[l] || []; w[l].push({
        'gtm.start':
          new Date().getTime(), event: 'gtm.js'
      }); var f = d.getElementsByTagName(s)[0],
        j = d.createElement(s), dl = l != 'dataLayer' ? '&l=' + l : ''; j.async = true; j.src =
          'https://www.googletagmanager.com/gtm.js?id=' + i + dl; f.parentNode.insertBefore(j, f);
    })(window, document, 'script', 'dataLayer', 'GTM-M2DFS7SJ');</script>
  <!-- End Google Tag Manager -->

  <meta charset="utf-8">
  <meta http-equiv="x-ua-compatible" content="ie=edge">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="author" content="Wilson Landscape">
  <title>${escapeHtml(city.title)}</title>
  <meta name="description" content="${escapeHtml(city.description)}">
  <meta name="keywords" content="${escapeHtml(city.keywords)}">
  <link rel="canonical" href="https://wilsonlandscapedesign.com/${city.slug}">
  <link rel="icon" href="assets/img/favicon.ico">
  <link rel="stylesheet" href="assets/css/bootstrap.min.css">
  <link rel="stylesheet" href="assets/css/fontawesome.min.css">
  <link rel="stylesheet" href="assets/css/slick.min.css">
  <link rel="stylesheet" href="assets/css/animate.css">
  <link rel="stylesheet" href="assets/css/lightgallery.min.css">
  <link rel="stylesheet" href="assets/css/style.css?v=2">
  <link rel="stylesheet" href="${REVAMP_CSS}">
</head>

<body>
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-M2DFS7SJ" height="0" width="0"
      style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->

  <header class="cs_site_header cs_style_1 cs_sticky_header">
    <div class="cs_main_header">
      <div class="container">
        <div class="cs_main_header_in">
          <div class="cs_main_header_left">
            <a class="cs_site_branding" href="/">
              <img src="assets/img/logo.png" alt="Wilson Landscape Logo" width="180">
            </a>
          </div>
          <div class="cs_main_header_center">
            <div class="cs_nav cs_heading_color">
              <nav class="cs_nav_list_wrap text-uppercase">
                <ul class="cs_nav_list">
                  <li class="menu-item-has-children">
                    <a href="javascript:void(0);">Services</a>
                    <ul>
                      <li><a href="/landscape-service">Landscaping</a></li>
                      <li><a href="/irrigationsystems">Irrigation</a></li>
                      <li><a href="/hardscaping">Hardscaping</a></li>
                      <li><a href="/outdoor-kitchens">Outdoor Kitchens</a></li>
                    </ul>
                  </li>
                  <li class="menu-item-has-children">
                    <a href="javascript:void(0);">Features</a>
                    <ul>
                      <li><a href="/landscape-feature-design">Landscape Feature Design</a></li>
                      <li><a href="/landscape-before-after">Before & After</a></li>
                      <li><a href="/patioswalkways">Patio & Stone Work</a></li>
                      <li><a href="/drainagesolutions">Drainage Solutions</a></li>
                      <li><a href="/turf-installation">Turf Installation</a></li>
                      <li><a href="/flower-mound-lawn-mowing">Lawn Care</a></li>
                    </ul>
                  </li>
${AREA_NAV}
                  <li><a href="/portfolio">Portfolio</a></li>
                  <li><a href="/commercial">Commercial</a></li>
                  <li><a href="/blog">Blog</a></li>
                  <li><a href="/contact">Contact us</a></li>
                  <li class="cs_nav_cta"><a href="/contact">Start a Project</a></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>

  <section class="cs_page_heading cs_style_1 cs_bg_filed cs_heading_bg cs_overlayed_bg" data-src="${city.heroImage}">
    <div class="container">
      <ol class="breadcrumb">
        <li class="breadcrumb-item"><a href="/">Home</a></li>
        <li class="breadcrumb-item"><a href="/landscape-service">Landscaping</a></li>
        <li class="breadcrumb-item active">${escapeHtml(city.city)}</li>
      </ol>
      <h1 class="cs_page_title mb-0 cs_fs_80 wow fadeInUp">${escapeHtml(city.h1)}</h1>
    </div>
  </section>

  <section class="cs_city_page">
    <div class="container">
      <div class="cs_height_90 cs_height_lg_60"></div>
      <div class="row cs_gap_y_40">
        <div class="col-lg-8">
          <div class="cs_city_intro">
            <h2>${escapeHtml(city.introTitle)}</h2>
            <p>${escapeHtml(city.intro)}</p>
            <a class="cs_btn cs_style_1 cs_bold cs_heading_bg cs_white_color" href="/contact">Request a Free Estimate</a>
          </div>
${sectionsHtml}

          <div class="cs_city_block">
            <h3>Our ${escapeHtml(city.city)} Landscaping Services</h3>
            <ul class="cs_city_list">
              ${servicesHtml}
            </ul>
          </div>

          <div class="cs_city_block">
            <h3>Why ${escapeHtml(city.city)} Homeowners Choose Wilson Landscape</h3>
            <p>Wilson Landscape has served North Texas since 1987 and runs six crews every day. Our irrigation work is done under Texas Irrigator's License #7547 (TCEQ RN103743670), we have a certified backflow prevention assembly technician on staff, and we are fully insured.</p>
          </div>

          <div class="cs_city_block">
            <h3>Frequently Asked Questions</h3>
            <div class="cs_city_faq">
${faqsHtml}
            </div>
          </div>
${testimonialsHtml}

          <div class="cs_city_block">
            <h3>Nearby Areas We Also Serve</h3>
            <div class="cs_city_chips">
            ${nearbyHtml}
            </div>
          </div>

          <div class="cs_city_cta">
            <h3>Ready to improve your ${escapeHtml(city.city)} yard?</h3>
            <p>Call <a href="tel:9723555440">972-355-5440</a> or request a free estimate for landscaping service.</p>
            <a class="cs_btn cs_style_1 cs_bold cs_heading_bg cs_white_color" href="/contact">Contact Wilson Landscape</a>
          </div>
        </div>

        <div class="col-lg-4">
          <aside class="cs_city_sidebar">
            <div class="cs_city_side_card">
              <h4>Get a Free Estimate</h4>
              <p>Tell us about your ${escapeHtml(city.city)} project — design, lawn care, irrigation, drainage, or hardscape.</p>
              <a class="cs_btn cs_style_1 cs_bold cs_heading_bg cs_white_color w-100" href="/contact">Start a Project</a>
              <a class="cs_city_phone" href="tel:9723555440">972-355-5440</a>
            </div>
            <div class="cs_city_side_card">
              <h4>Related Services</h4>
              <ul class="cs_city_side_links">
                <li><a href="/landscape-service">Landscape Services</a></li>
                <li><a href="/irrigationsystems">Irrigation Systems</a></li>
                <li><a href="/drainagesolutions">Drainage Solutions</a></li>
                <li><a href="/patioswalkways">Patios &amp; Walkways</a></li>
                <li><a href="/flower-mound-lawn-mowing">Lawn Care</a></li>
                <li><a href="/commercial">Commercial Landscaping</a></li>
              </ul>
            </div>
            <div class="cs_city_side_card">
              <h4>Service Areas</h4>
              <ul class="cs_city_side_links">
                <li><a href="/lewisville-landscaping-service">Lewisville</a></li>
                <li><a href="/highland-village-landscaping-service">Highland Village</a></li>
                <li><a href="/lantana-landscaping-service">Lantana</a></li>
                <li><a href="/corinth-landscaping-service">Corinth</a></li>
                <li><a href="/denton-landscaping-service">Denton</a></li>
                <li><a href="/coppell-landscaping-service">Coppell</a></li>
                <li><a href="/carrollton-landscaping-service">Carrollton</a></li>
              </ul>
            </div>
            <div class="cs_city_side_card cs_city_side_trust">
              <p><strong>Fully licensed and insured</strong></p>
              <p class="mb-0">Texas Irrigator's License #7547 · Serving DFW since 1987</p>
            </div>
          </aside>
        </div>
      </div>
      <div class="cs_height_90 cs_height_lg_60"></div>
    </div>
  </section>

  <footer class="cs_footer cs_style_1 cs_color_1">
    <div class="container">
      <div class="cs_footer_row">
        <div class="cs_footer_col">
          <div class="cs_footer_widget">
            <div class="cs_text_widget">
              <img src="assets/img/logo.png" alt="" class="wow zoomIn" width="150">
              <p>Stay updated with our latest <br>
                projects and Residential Landscaping..</p>
            </div>
          </div>
        </div>
        <div class="cs_footer_col">
          <div class="cs_footer_widget">
            <h4 class="cs_footer_widget_title">SERVICES</h4>
            <ul class="cs_footer_widget_menu cs_mp_0">
              <li><a href="/landscape-service">Landscape Services</a></li>
              <li><a href="/irrigationsystems">Irrigation Systems</a></li>
              <li><a href="/hardscaping">Hardscaping</a></li>
              <li><a href="/outdoor-kitchens">Outdoor Kitchens</a></li>
              <li><a href="/flower-mound-lawn-mowing">Lawn Care</a></li>
              <li><a href="/commercial">Commercial</a></li>
            </ul>
          </div>
        </div>
        <div class="cs_footer_col">
          <div class="cs_footer_widget">
            <h4 class="cs_footer_widget_title">SERVICE AREAS</h4>
            <ul class="cs_footer_widget_menu cs_mp_0">
              <li><a href="/lewisville-landscaping-service">Lewisville</a></li>
              <li><a href="/highland-village-landscaping-service">Highland Village</a></li>
              <li><a href="/lantana-landscaping-service">Lantana</a></li>
              <li><a href="/corinth-landscaping-service">Corinth</a></li>
              <li><a href="/denton-landscaping-service">Denton</a></li>
              <li><a href="/coppell-landscaping-service">Coppell</a></li>
              <li><a href="/carrollton-landscaping-service">Carrollton</a></li>
            </ul>
          </div>
        </div>
        <div class="cs_footer_col">
          <div class="cs_footer_widget">
            <h4 class="cs_footer_widget_title">QUICK LINKS</h4>
            <ul class="cs_footer_widget_menu cs_mp_0">
              <li><a href="/contact">Contact Us</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/blog">Blog</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="cs_bottom_footer">
        <div class="cs_bottom_footer_left">
          <div class="cs_copyright">WILSON LANDSCAPE LEWISVILLE © 2025. ALL RIGHTS RESERVED.</div>
        </div>
        <div class="cs_bottom_footer_right">
          <ul class="cs_footer_links cs_mp_0">
            <li>
              <a href="https://www.bizintellis.com/" target="_blank">WEBSITE DESIGN BY BIZINTELLIS</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </footer>

  <script src="assets/js/jquery-3.7.1.min.js"></script>
  <script src="assets/js/jquery.slick.min.js"></script>
  <script src="assets/js/wow.min.js"></script>
  <script src="assets/js/isotope.pkg.min.js"></script>
  <script src="assets/js/lightgallery.min.js"></script>
  <script src="assets/js/main.js?v=22"></script>
</body>

</html>
`;
}

for (const city of CITIES) {
  const out = path.join(ROOT, `${city.slug}.html`);
  fs.writeFileSync(out, renderPage(city), 'utf8');
  console.log('Wrote', city.slug + '.html');
}

console.log('Done:', CITIES.length, 'city pages');
