import type { ReactNode } from 'react'
import { Outlet, HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import stylesCss from '../styles.css?url'
import { assets } from '~/data/assets'
import { sitio } from '~/data/site'
import { PROYECTOS } from '~/config/proyectos'
import { NavbarVictoria } from '~/components/victoria/NavbarVictoria'
import { FooterVictoria } from '~/components/victoria/FooterVictoria'
import { FloatingWhatsApp } from '~/components/FloatingWhatsApp'
import { VolverArriba } from '~/components/VolverArriba'

const proyecto = PROYECTOS.victoria!

const pixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined

const pixelScript = pixelId
  ? {
      children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${pixelId}');fbq('track','PageView');`,
    }
  : null

function urlAbsoluta(ruta: string): string {
  if (/^https?:\/\//i.test(ruta)) return ruta
  return `${sitio.dominio}${ruta.startsWith('/') ? '' : '/'}${ruta}`
}

/**
 * Villa Victoria está 100 % vendido: el JSON-LD describe una residencia de
 * archivo, sin ofertas ni disponibilidad. Las escrituras figuran en proceso.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Residence',
  name: sitio.nombre,
  description: sitio.descripcion,
  url: sitio.dominio,
  image: [urlAbsoluta(assets.hero), urlAbsoluta(proyecto.seo.imagen ?? assets.hero)],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Sector La Victoria',
    addressLocality: 'Pujilí',
    addressRegion: 'Cotopaxi',
    addressCountry: 'EC',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: sitio.geo.lat,
    longitude: sitio.geo.lng,
  },
  telephone: `+${sitio.telefonoLlamadas}`,
  email: sitio.email,
  amenityFeature: [
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Luz eléctrica',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Agua potable',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Alcantarillado',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Vías delimitadas',
      value: true,
    },
    {
      '@type': 'LocationFeatureSpecification',
      name: 'Urbanización privada',
      value: true,
    },
  ],
  additionalProperty: [
    {
      '@type': 'PropertyValue',
      name: 'Estado',
      value: 'Proyecto vendido · 100 %',
    },
    {
      '@type': 'PropertyValue',
      name: 'Lotes',
      value: '18 de 18 vendidos',
    },
    {
      '@type': 'PropertyValue',
      name: 'Superficie',
      value: 'Desde 500 m² por lote',
    },
    {
      '@type': 'PropertyValue',
      name: 'Precio histórico',
      value: '16000 USD',
    },
    {
      '@type': 'PropertyValue',
      name: 'Escrituras',
      value: 'En proceso (12 a 16 meses)',
    },
  ],
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0F8B8E' },
      { title: `${sitio.titulo}` },
      { name: 'description', content: sitio.descripcion },
      { name: 'keywords', content: proyecto.seo.keywords },
      { name: 'robots', content: 'index, follow' },
      { name: 'author', content: sitio.nombre },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'es_EC' },
      { property: 'og:site_name', content: sitio.nombre },
      { property: 'og:title', content: sitio.titulo },
      { property: 'og:description', content: sitio.descripcion },
      { property: 'og:url', content: `${sitio.dominio}/` },
      { property: 'og:image', content: urlAbsoluta(proyecto.seo.imagen ?? assets.hero) },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      {
        property: 'og:image:alt',
        content: 'Villa Victoria · Proyecto vendido en Pujilí, Cotopaxi',
      },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: sitio.titulo },
      { name: 'twitter:description', content: sitio.descripcion },
      { name: 'twitter:image', content: urlAbsoluta(proyecto.seo.imagen ?? assets.hero) },
    ],
    links: [
      { rel: 'stylesheet', href: stylesCss },
      { rel: 'icon', type: 'image/png', href: assets.favicon },
      { rel: 'apple-touch-icon', href: '/img/victoria/icon-192.png' },
      { rel: 'manifest', href: '/manifest.webmanifest' },
      { rel: 'preconnect', href: 'https://www.google.com' },
      {
        rel: 'preload',
        as: 'font',
        type: 'font/woff2',
        href: '/fonts/montserrat-latin.woff2',
        crossOrigin: 'anonymous',
      },
      {
        rel: 'preload',
        as: 'image',
        href: assets.hero,
        fetchPriority: 'high',
      },
    ],
    scripts: [
      { type: 'application/ld+json', children: JSON.stringify(jsonLd) },
      ...(pixelScript ? [pixelScript] : []),
    ],
  }),
  component: RootLayout,
  shellComponent: RootDocument,
})

function RootLayout() {
  return <Outlet />
}

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <HeadContent />
      </head>
      <body>
        <NavbarVictoria />
        {children}
        <FooterVictoria />
        <FloatingWhatsApp />
        <VolverArriba />
        <Scripts />
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if('serviceWorker' in navigator){window.addEventListener('load',function(){navigator.serviceWorker.register('/sw.js').catch(function(){})})}",
          }}
        />
      </body>
    </html>
  )
}
