import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Barbearia Dom Ricardo | Corte e Barba Premium em Sorocaba",
  description: "A melhor experiência em barbearia de Sorocaba. Cortes clássicos e modernos, barba, hidratação e ambiente premium com cerveja artesanal.",
  keywords: "barbearia sorocaba, corte masculino, barba navalha, barbearia premium, dia do noivo",
  openGraph: {
    title: "Barbearia Dom Ricardo | Estilo e Tradição",
    description: "Estilo clássico, atendimento premium e um ambiente pensado para o homem moderno.",
    type: "website",
    url: "https://domricardo.com.br",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
      </head>
      <body>
        {children}
        <a href="https://wa.me/5515991234567?text=Olá, gostaria de agendar um horário na Barbearia Dom Ricardo!" 
           className="whatsapp-float" 
           target="_blank" 
           rel="noopener noreferrer"
           aria-label="Falar no WhatsApp">
          <i className="fab fa-whatsapp"></i>
        </a>
      </body>
    </html>
  );
}
