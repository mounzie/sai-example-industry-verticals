import Document, { Html, Head, Main, NextScript, DocumentContext } from 'next/document';
import { JSX } from 'react';

// Languages written right-to-left. Matched on the primary subtag (e.g. "ar" in "ar-SA").
const RTL_LANGUAGES = ['ar', 'he', 'fa', 'ur'];

const isRtlLocale = (locale?: string): boolean =>
  !!locale && RTL_LANGUAGES.includes(locale.split('-')[0].toLowerCase());

type Props = { locale: string };

class AppDocument extends Document<Props> {
  static async getInitialProps(ctx: DocumentContext) {
    const initialProps = await Document.getInitialProps(ctx);
    return { ...initialProps, locale: ctx.locale || 'en' };
  }

  render(): JSX.Element {
    // Prefer the Sitecore page language: in preview/editing the Next.js locale stays
    // the default, while the page itself is rendered in the requested language.
    const pageProps = this.props.__NEXT_DATA__?.props?.pageProps as
      | { page?: { locale?: string } }
      | undefined;
    const locale = pageProps?.page?.locale || this.props.locale || 'en';
    const dir = isRtlLocale(locale) ? 'rtl' : 'ltr';

    return (
      <Html lang={locale} dir={dir}>
        <Head />
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default AppDocument;
