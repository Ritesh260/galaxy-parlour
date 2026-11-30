
import "./globals.css";

export const metadata = {
  title: {
    default: "Galaxy Beauty Parlour | Bridal & Beauty Studio",
    template: "%s | Galaxy Beauty Parlour",
  },

  description:
    "Welcome to Galaxy Beauty Parlour. Explore premium bridal makeup, lehenga collections, party makeup, hair styling, skincare and personalized beauty services.",

  keywords: [
    "Galaxy Beauty Parlour",
    "Bridal Makeup",
    "Bridal Lehenga",
    "Beauty Parlour",
    "Party Makeup",
    "Hair Styling",
    "Pre Bridal Package",
  ],

  applicationName: "Galaxy Beauty Parlour",

  openGraph: {
    title: "Galaxy Beauty Parlour",
    description:
      "Every Bride Deserves A Galaxy Of Beauty.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/assets/css/index.css" />
      </head>
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
