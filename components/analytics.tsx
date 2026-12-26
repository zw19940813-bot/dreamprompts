import Script from 'next/script'

export function Analytics() {
  const id = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || process.env.NEXT_PUBLIC_GA_ID || 'G-2EF22MPE7L'

  return <>
    <Script src={'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id)} strategy="afterInteractive" />
    <Script id="google-analytics" strategy="afterInteractive">{'window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag("js",new Date());window.gtag("config",' + JSON.stringify(id).replace(/</g, '\\u003c') + ');'}</Script>
  </>
}
