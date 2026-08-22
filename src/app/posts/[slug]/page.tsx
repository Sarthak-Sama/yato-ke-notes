type PostPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  await params;
  return <main>Yato&apos;s Notes</main>;
}
