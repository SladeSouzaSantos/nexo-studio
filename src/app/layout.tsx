import '../styles.css';
export const metadata = { title: 'Meu Projeto' };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
