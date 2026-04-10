import "./globals.css"

export const metadata = {
  title: "Educate Tutorial – Small Batch Tuition Classes",
  description:
    "Educate Tutorial offers small batch tuition for Class 6–10 students with personal attention, regular tests, and experienced teaching.",
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800&family=Roboto:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body bg-white text-gray-800">{children}</body>
    </html>
  )
}
