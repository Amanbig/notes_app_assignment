import SharedNote from '@/components/SharedNote';

interface PageProps {
  params: Promise<{ token: string }>;
}

export default async function SharedNotePage({ params }: PageProps) {
  const { token } = await params;
  
  return <SharedNote shareToken={token} />;
}

export async function generateMetadata({ params }: PageProps) {
  await params; // Use params to avoid unused variable warning
  
  return {
    title: 'Shared Note - Notes App',
    description: 'View a shared note',
  };
}