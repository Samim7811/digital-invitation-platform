import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"EverInvite — Digital Invitations",description:"Beautiful digital invitations with simple RSVP management."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}